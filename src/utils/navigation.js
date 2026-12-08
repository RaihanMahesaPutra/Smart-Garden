import {
  Activity,
  Droplets,
  History,
  Home,
  Settings,
} from 'lucide-react'

/**
 * Daftar menu navigasi utama Smart Plant Care.
 * Dijadikan satu sumber data agar navigasi desktop, mobile, dan App tetap konsisten.
 */
export const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Beranda',
    description: 'Ringkasan kondisi tanaman, grafik kelembapan, dan status sistem',
    icon: Home,
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    description: 'Pantauan nilai sensor kelembapan tanah dan status perangkat ESP32',
    icon: Activity,
  },
  {
    id: 'sensor-history',
    label: 'Riwayat Sensor',
    description: 'Catatan data pembacaan kelembapan tanah dari waktu ke waktu',
    icon: History,
  },
  {
    id: 'watering-history',
    label: 'Riwayat Penyiraman',
    description: 'Catatan aktivitas dan durasi penyiraman pompa otomatis',
    icon: Droplets,
  },
  {
    id: 'settings',
    label: 'Pengaturan',
    description: 'Konfigurasi batas kelembapan, interval sensor, dan durasi pompa',
    icon: Settings,
  },
]
