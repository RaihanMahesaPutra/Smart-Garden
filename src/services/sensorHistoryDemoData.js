import { DEMO_SETTINGS } from './dashboardDemoData'

/**
 * Data simulasi sementara untuk halaman Riwayat Sensor (Mode DEMO).
 * Struktur disiapkan agar mudah diganti dengan query tabel `sensor_history` Supabase.
 */

export const HISTORY_TIME_RANGES = [
  { id: 'today', label: 'Hari Ini' },
  { id: '7d', label: '7 Hari' },
  { id: '30d', label: '30 Hari' },
]

export const HISTORY_THRESHOLDS = {
  min: DEMO_SETTINGS.min_threshold,
  targetMin: DEMO_SETTINGS.target_min,
  targetMax: DEMO_SETTINGS.target_max,
  max: DEMO_SETTINGS.max_threshold,
}

export const CONDITION_FILTERS = [
  { id: 'all', label: 'Semua Kondisi' },
  { id: 'Kering', label: 'Kering' },
  { id: 'Cukup Lembap', label: 'Cukup Lembap' },
  { id: 'Basah', label: 'Basah' },
]

function toLocalDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function formatDayLabel(daysAgo) {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  const dateKey = toLocalDateKey(date)

  if (daysAgo === 0) {
    return { dateKey, shortDate: 'Hari ini' }
  }
  if (daysAgo === 1) {
    return { dateKey, shortDate: 'Kemarin' }
  }

  const shortDate = new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
  }).format(date)

  return { dateKey, shortDate }
}

export function classifySoilCondition(moisture) {
  if (moisture < HISTORY_THRESHOLDS.min) return 'Kering'
  if (moisture > HISTORY_THRESHOLDS.max) return 'Basah'
  return 'Cukup Lembap'
}

const RAW_DEMO_OFFSETS = [
  { daysAgo: 0, time: '14:00', moisture: 58, adc: 2150 },
  { daysAgo: 0, time: '12:00', moisture: 60, adc: 2112 },
  { daysAgo: 0, time: '10:00', moisture: 63, adc: 2045 },
  { daysAgo: 0, time: '08:00', moisture: 66, adc: 1960 },
  { daysAgo: 0, time: '07:00', moisture: 37, adc: 2710 },
  { daysAgo: 0, time: '04:00', moisture: 47, adc: 2410 },
  { daysAgo: 1, time: '20:00', moisture: 53, adc: 2265 },
  { daysAgo: 1, time: '14:00', moisture: 56, adc: 2190 },
  { daysAgo: 2, time: '16:00', moisture: 78, adc: 1680 },
  { daysAgo: 3, time: '11:00', moisture: 61, adc: 2090 },
  { daysAgo: 4, time: '09:00', moisture: 44, adc: 2490 },
  { daysAgo: 5, time: '18:00', moisture: 64, adc: 2020 },
  { daysAgo: 6, time: '07:30', moisture: 38, adc: 2680 },
  { daysAgo: 10, time: '15:00', moisture: 55, adc: 2220 },
  { daysAgo: 14, time: '08:15', moisture: 79, adc: 1650 },
  { daysAgo: 18, time: '13:45', moisture: 49, adc: 2360 },
  { daysAgo: 23, time: '10:20', moisture: 36, adc: 2740 },
  { daysAgo: 28, time: '16:30', moisture: 52, adc: 2290 },
]

/**
 * Menghasilkan daftar catatan riwayat sensor DEMO dengan tanggal lokal aktual.
 */
export function buildDemoSensorHistory() {
  return RAW_DEMO_OFFSETS.map((item, idx) => {
    const { dateKey, shortDate } = formatDayLabel(item.daysAgo)
    return {
      id: `demo-log-${idx + 1}`,
      daysAgo: item.daysAgo,
      dateKey,
      time: item.time,
      recordedAt: `${shortDate}, ${item.time} WIB`,
      chartTime: item.daysAgo === 0 ? item.time : `${shortDate} ${item.time}`,
      adc: item.adc,
      moisture: item.moisture,
      condition: classifySoilCondition(item.moisture),
      sensorStatus: 'Terputus (DEMO)',
      esp32Status: 'Terputus',
      sensorName: 'YL-69',
    }
  })
}

export function filterHistoryByRange(records, rangeId) {
  if (rangeId === 'today') {
    return records.filter((item) => item.daysAgo === 0)
  }
  if (rangeId === '7d') {
    return records.filter((item) => item.daysAgo <= 6)
  }
  return records
}

export function computeHistorySummary(records) {
  if (!Array.isArray(records) || records.length === 0) {
    return {
      total: '0 data',
      average: '--',
      max: '--',
      min: '--',
    }
  }

  const values = records.map((item) => item.moisture)
  const totalSum = values.reduce((sum, val) => sum + val, 0)
  const average = Math.round(totalSum / values.length)

  return {
    total: `${records.length} data`,
    average: `${average}%`,
    max: `${Math.max(...values)}%`,
    min: `${Math.min(...values)}%`,
  }
}
