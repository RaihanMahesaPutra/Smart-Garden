import { DEMO_SETTINGS } from './dashboardDemoData'

/**
 * Data simulasi sementara untuk halaman Riwayat Penyiraman (Mode DEMO).
 * Struktur disiapkan agar mudah dihubungkan dengan tabel `watering_logs` Supabase.
 */

export const WATERING_TIME_RANGES = [
  { id: 'today', label: 'Hari Ini' },
  { id: '7d', label: '7 Hari' },
  { id: '30d', label: '30 Hari' },
]

export const WATERING_MODE_FILTERS = [
  { id: 'all', label: 'Semua Mode' },
  { id: 'Otomatis', label: 'Otomatis' },
  { id: 'Manual', label: 'Manual' },
]

function formatDayPrefix(daysAgo) {
  if (daysAgo === 0) return 'Hari ini'
  if (daysAgo === 1) return 'Kemarin'

  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
  }).format(date)
}

function classifyCondition(moisture) {
  if (moisture < DEMO_SETTINGS.min_threshold) return 'Kering'
  if (moisture > DEMO_SETTINGS.max_threshold) return 'Basah'
  return 'Cukup Lembap'
}

const RAW_WATERING_LOGS = [
  {
    daysAgo: 0,
    startTime: '07:15',
    endTime: '07:15:12',
    mode: 'Otomatis',
    durationSeconds: 12,
    moistureBefore: 37,
    moistureAfter: 65,
    status: 'Selesai',
    triggerReason: 'Kelembapan di bawah batas minimum (40%)',
  },
  {
    daysAgo: 0,
    startTime: '05:30',
    endTime: '05:30:10',
    mode: 'Manual',
    durationSeconds: 10,
    moistureBefore: 43,
    moistureAfter: 61,
    status: 'Selesai',
    triggerReason: 'Aktivasi manual melalui dashboard (DEMO)',
  },
  {
    daysAgo: 1,
    startTime: '17:45',
    endTime: '17:45:15',
    mode: 'Otomatis',
    durationSeconds: 15,
    moistureBefore: 35,
    moistureAfter: 64,
    status: 'Selesai',
    triggerReason: 'Kelembapan di bawah batas minimum (40%)',
  },
  {
    daysAgo: 3,
    startTime: '08:10',
    endTime: '08:10:08',
    mode: 'Manual',
    durationSeconds: 8,
    moistureBefore: 46,
    moistureAfter: 59,
    status: 'Selesai',
    triggerReason: 'Aktivasi manual melalui dashboard (DEMO)',
  },
  {
    daysAgo: 5,
    startTime: '07:30',
    endTime: '07:30:14',
    mode: 'Otomatis',
    durationSeconds: 14,
    moistureBefore: 38,
    moistureAfter: 64,
    status: 'Selesai',
    triggerReason: 'Kelembapan di bawah batas minimum (40%)',
  },
  {
    daysAgo: 11,
    startTime: '16:20',
    endTime: '16:20:15',
    mode: 'Otomatis',
    durationSeconds: 15,
    moistureBefore: 34,
    moistureAfter: 62,
    status: 'Selesai (Batas Maks)',
    triggerReason: 'Mencapai batas durasi maksimal pompa (15 detik)',
  },
  {
    daysAgo: 19,
    startTime: '09:05',
    endTime: '09:05:11',
    mode: 'Manual',
    durationSeconds: 11,
    moistureBefore: 41,
    moistureAfter: 60,
    status: 'Selesai',
    triggerReason: 'Aktivasi manual melalui dashboard (DEMO)',
  },
  {
    daysAgo: 24,
    startTime: '10:20',
    endTime: '10:20:13',
    mode: 'Otomatis',
    durationSeconds: 13,
    moistureBefore: 36,
    moistureAfter: 63,
    status: 'Selesai',
    triggerReason: 'Kelembapan di bawah batas minimum (40%)',
  },
]

export function buildDemoWateringHistory() {
  return RAW_WATERING_LOGS.map((item, idx) => {
    const dayPrefix = formatDayPrefix(item.daysAgo)
    return {
      id: `watering-demo-${idx + 1}`,
      daysAgo: item.daysAgo,
      startedAt: `${dayPrefix}, ${item.startTime} WIB`,
      endedAt: `${dayPrefix}, ${item.endTime} WIB`,
      mode: item.mode,
      durationSeconds: item.durationSeconds,
      moistureBefore: item.moistureBefore,
      moistureAfter: item.moistureAfter,
      conditionBefore: classifyCondition(item.moistureBefore),
      status: item.status,
      triggerReason: item.triggerReason,
      esp32Status: 'Terputus',
    }
  })
}

export function filterWateringHistory(records, rangeId, modeFilter) {
  return records.filter((record) => {
    if (rangeId === 'today' && record.daysAgo !== 0) return false
    if (rangeId === '7d' && record.daysAgo > 6) return false
    if (modeFilter !== 'all' && record.mode !== modeFilter) return false
    return true
  })
}

export function computeWateringSummary(records) {
  if (!Array.isArray(records) || records.length === 0) {
    return {
      total: '0 kali',
      autoCount: '0 kali',
      manualCount: '0 kali',
      totalDuration: '0 detik',
    }
  }

  const autoCount = records.filter((r) => r.mode === 'Otomatis').length
  const manualCount = records.filter((r) => r.mode === 'Manual').length
  const totalSeconds = records.reduce((sum, r) => sum + r.durationSeconds, 0)

  return {
    total: `${records.length} kali`,
    autoCount: `${autoCount} kali`,
    manualCount: `${manualCount} kali`,
    totalDuration: `${totalSeconds} detik`,
  }
}
