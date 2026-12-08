/**
 * Data simulasi sementara untuk Dashboard (Mode DEMO).
 * Struktur objek disesuaikan dengan rancangan tabel Supabase
 * (devices, current_readings, sensor_history, watering_logs, settings)
 * agar mudah dihubungkan saat integrasi Supabase dan ESP32 dimulai.
 */

export const DEMO_DEVICE = {
  device_code: 'esp32-plant-01',
  name: 'ESP32 Smart Plant Care',
  esp32_status: 'disconnected', // 'connected' | 'disconnected' | 'unconfigured'
  sensor_model: 'YL-69',
  sensor_status: 'disconnected',
  relay_status: 'disconnected',
  pump_hardware_status: 'disconnected',
  supabase_status: 'unconfigured',
  last_seen_at: null,
}

export const DEMO_SETTINGS = {
  min_threshold: 40,
  target_min: 40,
  target_max: 75,
  max_threshold: 75,
  max_pump_duration_seconds: 15,
}

export const DEMO_CURRENT_READING = {
  moisture_percent: 58,
  adc_value: 2150,
  soil_condition: 'Cukup Lembap',
  condition_description:
    'Kadar air tanah berada pada tingkat cukup lembap dan sesuai kebutuhan tanaman.',
  pump_status: 'Standby',
  measured_at: 'Hari ini, 14:00 WIB (DEMO)',
  is_demo: true,
}

export const DEMO_CHART_RANGES = [
  { id: '24h', label: '24 Jam' },
  { id: '7d', label: '7 Hari' },
  { id: '30d', label: '30 Hari' },
]

export const DEMO_SENSOR_HISTORY = {
  '24h': [
    { time: '00:00', moisture: 52 },
    { time: '04:00', moisture: 47 },
    { time: '07:00', moisture: 38 },
    { time: '08:00', moisture: 66 },
    { time: '10:00', moisture: 63 },
    { time: '12:00', moisture: 60 },
    { time: '14:00', moisture: 58 },
  ],
  '7d': [
    { time: 'Sen', moisture: 54 },
    { time: 'Sel', moisture: 48 },
    { time: 'Rab', moisture: 63 },
    { time: 'Kam', moisture: 57 },
    { time: 'Jum', moisture: 44 },
    { time: 'Sab', moisture: 64 },
    { time: 'Min', moisture: 58 },
  ],
  '30d': [
    { time: 'H-28', moisture: 50 },
    { time: 'H-24', moisture: 43 },
    { time: 'H-20', moisture: 61 },
    { time: 'H-16', moisture: 55 },
    { time: 'H-12', moisture: 39 },
    { time: 'H-8', moisture: 65 },
    { time: 'H-4', moisture: 60 },
    { time: 'Hari ini', moisture: 58 },
  ],
}

export const DEMO_WATERING_SUMMARY = {
  pump_status: 'Standby',
  mode: 'Otomatis',
  last_watering_at: 'Hari ini, 07:15 WIB',
  today_count: 2,
  last_duration_seconds: 12,
  is_demo: true,
}

/**
 * Menghitung statistik pengukuran (rata-rata, tertinggi, terendah, jumlah data)
 * langsung dari array data grafik yang tersedia.
 */
export function computeMoistureStats(series = []) {
  if (!Array.isArray(series) || series.length === 0) {
    return {
      average: '--',
      max: '--',
      min: '--',
      count: '0 data',
    }
  }

  const values = series.map((item) => item.moisture)
  const total = values.reduce((acc, val) => acc + val, 0)
  const average = Math.round(total / values.length)
  const max = Math.max(...values)
  const min = Math.min(...values)

  return {
    average: `${average}%`,
    max: `${max}%`,
    min: `${min}%`,
    count: `${values.length} data`,
  }
}

/**
 * Menentukan kategori kondisi tanah (Kering, Cukup Lembap, atau Basah)
 * beserta indikator warna (oranye, hijau, biru) dan evaluasi target.
 */
export function getSoilConditionMeta(
  moisture,
  minThreshold = DEMO_SETTINGS.min_threshold,
  maxThreshold = DEMO_SETTINGS.max_threshold,
) {
  if (moisture < minThreshold) {
    return {
      label: 'Kering',
      colorKey: 'orange',
      isWithinTarget: false,
      targetNote:
        'Kelembapan di bawah batas minimum target dan memerlukan penyiraman.',
    }
  }

  if (moisture > maxThreshold) {
    return {
      label: 'Basah',
      colorKey: 'blue',
      isWithinTarget: false,
      targetNote:
        'Kelembapan melebihi batas target; penyiraman otomatis tetap standby.',
    }
  }

  return {
    label: 'Cukup Lembap',
    colorKey: 'green',
    isWithinTarget: true,
    targetNote: 'Tanah berada dalam rentang target kelembapan tanaman.',
  }
}
