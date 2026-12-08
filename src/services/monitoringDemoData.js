/**
 * Data simulasi sementara untuk halaman Monitoring (Mode DEMO).
 * Struktur disiapkan agar mudah diganti dengan query Supabase & data ESP32 (YL-69).
 */

export const MONITORING_DEVICE_INFO = {
  esp32_status: 'disconnected', // 'connected' | 'disconnected' | 'unconfigured'
  sensor_status: 'disconnected',
  wifi_status: 'disconnected',
  supabase_status: 'unconfigured',
  relay_status: 'disconnected',
}

export const MONITORING_SENSOR_SPECS = {
  sensor_name: 'YL-69',
  reading_type: 'Analog',
  device_source: 'ESP32',
  gpio_pin: 'Belum dikonfigurasi',
  calibration_adc_range: 'Belum dikonfigurasi',
  reading_interval: 'Belum dikonfigurasi (rencana 60 detik)',
}

export const MONITORING_THRESHOLDS = {
  min: 40,
  targetMin: 40,
  targetMax: 75,
  max: 75,
}

export const MONITORING_CHART_RANGES = [
  { id: '1h', label: '1 Jam' },
  { id: '6h', label: '6 Jam' },
  { id: '24h', label: '24 Jam' },
]

export const MONITORING_INITIAL_SERIES = {
  '1h': [
    { time: '13:10', moisture: 60, adc: 2110 },
    { time: '13:20', moisture: 59, adc: 2130 },
    { time: '13:30', moisture: 59, adc: 2135 },
    { time: '13:40', moisture: 58, adc: 2145 },
    { time: '13:50', moisture: 58, adc: 2148 },
    { time: '14:00', moisture: 58, adc: 2150 },
  ],
  '6h': [
    { time: '09:00', moisture: 64, adc: 2020 },
    { time: '10:00', moisture: 63, adc: 2045 },
    { time: '11:00', moisture: 61, adc: 2090 },
    { time: '12:00', moisture: 60, adc: 2112 },
    { time: '13:00', moisture: 59, adc: 2132 },
    { time: '14:00', moisture: 58, adc: 2150 },
  ],
  '24h': [
    { time: '00:00', moisture: 52, adc: 2290 },
    { time: '04:00', moisture: 47, adc: 2410 },
    { time: '07:00', moisture: 38, adc: 2680 },
    { time: '08:00', moisture: 66, adc: 1960 },
    { time: '10:00', moisture: 63, adc: 2045 },
    { time: '12:00', moisture: 60, adc: 2112 },
    { time: '14:00', moisture: 58, adc: 2150 },
  ],
}

export const MONITORING_WATERING_INFO = {
  pump_status: 'Standby',
  mode: 'Otomatis',
  relay_state: 'Terputus (Standby)',
  last_watering_at: 'Hari ini, 07:15 WIB (DEMO)',
}

/**
 * Menentukan kategori kondisi tanah (Kering, Cukup Lembap, Basah) dan indikator warna.
 */
export function getMonitoringSoilMeta(
  moisture,
  minThreshold = MONITORING_THRESHOLDS.min,
  maxThreshold = MONITORING_THRESHOLDS.max,
) {
  if (moisture < minThreshold) {
    return {
      label: 'Kering',
      colorKey: 'orange',
      isWithinTarget: false,
      description:
        'Kadar air tanah di bawah batas minimum. Sistem otomatis akan menyalakan pompa saat ESP32 aktif.',
    }
  }

  if (moisture > maxThreshold) {
    return {
      label: 'Basah',
      colorKey: 'blue',
      isWithinTarget: false,
      description:
        'Kadar air tanah melebihi batas maksimum target. Pompa tetap standby untuk mencegah kelebihan air.',
    }
  }

  return {
    label: 'Cukup Lembap',
    colorKey: 'green',
    isWithinTarget: true,
    description:
      'Kelembapan tanah berada di dalam rentang target ideal dan aman untuk pertumbuhan tanaman.',
  }
}
