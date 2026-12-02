/**
 * Daftar menu navigasi utama Smart Plant Care.
 * Dijadikan satu sumber data agar Sidebar, Navbar, dan App tetap konsisten.
 */
export const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    description: 'Ringkasan kondisi tanaman, status pompa, dan aktivitas sistem',
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    description: 'Pantauan nilai sensor kelembapan tanah dan status perangkat ESP32',
  },
  {
    id: 'sensor-history',
    label: 'Riwayat Sensor',
    description: 'Catatan data pembacaan kelembapan tanah dari waktu ke waktu',
  },
  {
    id: 'watering-history',
    label: 'Riwayat Penyiraman',
    description: 'Catatan aktivitas dan durasi penyiraman pompa otomatis',
  },
  {
    id: 'settings',
    label: 'Pengaturan',
    description: 'Konfigurasi batas kelembapan, interval sensor, dan durasi pompa',
  },
]
