import {
  Activity,
  Clock,
  Droplets,
  Info,
  Power,
  Sprout,
  Timer,
  WifiOff,
} from 'lucide-react'
import MoistureChart from '../components/MoistureChart'
import StatCard from '../components/StatCard'

const SUMMARY_CARDS = [
  {
    id: 'moisture',
    title: 'Kelembapan Tanah',
    value: '-- %',
    subtitle: 'Pembaruan terakhir: --',
    badgeText: 'Belum tersedia',
    tone: 'neutral',
    icon: Droplets,
  },
  {
    id: 'soil-condition',
    title: 'Kondisi Tanah',
    value: 'Belum tersedia',
    subtitle: 'Kategori: Kering, Normal, atau Basah',
    badgeText: 'Menunggu sensor',
    tone: 'neutral',
    icon: Sprout,
  },
  {
    id: 'esp32-status',
    title: 'Status Koneksi ESP32',
    value: 'Belum Terhubung',
    subtitle: 'Terakhir aktif: --',
    badgeText: 'Menunggu koneksi',
    tone: 'neutral',
    icon: WifiOff,
  },
  {
    id: 'auto-watering',
    title: 'Penyiraman Otomatis',
    value: 'Belum tersedia',
    subtitle: 'Dikendalikan otomatis oleh ESP32',
    badgeText: 'Pompa: --',
    tone: 'neutral',
    icon: Power,
  },
]

const LAST_WATERING_ROWS = [
  {
    label: 'Waktu Penyiraman',
    value: '--',
    icon: Clock,
  },
  {
    label: 'Status Pompa',
    value: 'Belum tersedia',
    icon: Power,
  },
  {
    label: 'Durasi Penyiraman',
    value: '--',
    icon: Timer,
  },
  {
    label: 'Perubahan Kelembapan',
    value: '-- % → -- %',
    icon: Droplets,
  },
]

const SOIL_LEGEND = [
  {
    label: 'Kering',
    description: 'Tanah membutuhkan penyiraman otomatis',
    badgeClass: 'border-rose-200 bg-rose-50 text-rose-700',
  },
  {
    label: 'Normal',
    description: 'Kelembapan tanah berada pada rentang ideal',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  },
  {
    label: 'Basah',
    description: 'Kadar air tinggi, pompa tetap dalam kondisi mati',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-700',
  },
]

function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
        <div>
          <p className="font-semibold">Menunggu Koneksi Database & Perangkat</p>
          <p className="mt-0.5 text-xs text-emerald-800">
            Dashboard saat ini belum terhubung ke Supabase maupun ESP32. Nilai
            sensor dan status perangkat akan muncul otomatis setelah integrasi
            selesai dilakukan.
          </p>
        </div>
      </div>

      <section
        aria-label="Ringkasan kondisi tanaman"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {SUMMARY_CARDS.map((card) => (
          <StatCard
            key={card.id}
            title={card.title}
            value={card.value}
            subtitle={card.subtitle}
            badgeText={card.badgeText}
            tone={card.tone}
            icon={card.icon}
          />
        ))}
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MoistureChart data={[]} />
        </div>

        <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Penyiraman Terakhir
            </h2>
            <p className="text-xs text-slate-500">
              Ringkasan aktivitas pompa air otomatis terbaru
            </p>

            <dl className="mt-5 divide-y divide-slate-100">
              {LAST_WATERING_ROWS.map((row) => {
                const RowIcon = row.icon
                return (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <dt className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <RowIcon className="h-4 w-4 text-slate-400" />
                      <span>{row.label}</span>
                    </dt>
                    <dd className="text-xs font-semibold text-slate-800">
                      {row.value}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>

          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
            Penyiraman dilakukan secara otomatis oleh ESP32 berdasarkan batas
            kelembapan tanah, tanpa kontrol manual dari website.
          </div>
        </section>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-emerald-700" />
          <h2 className="text-base font-semibold text-slate-900">
            Ringkasan Aktivitas Sistem & Panduan Kondisi Tanah
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
            <p className="font-semibold text-slate-800">Status Operasional</p>
            <ul className="mt-2 space-y-1.5">
              <li>
                • Koneksi database:{' '}
                <span className="font-medium text-slate-800">
                  Belum terhubung
                </span>
              </li>
              <li>
                • Interval pencatatan sensor:{' '}
                <span className="font-medium text-slate-800">
                  Direncanakan setiap 1 menit
                </span>
              </li>
              <li>
                • Mode kerja pompa:{' '}
                <span className="font-medium text-slate-800">
                  Otomatis pada perangkat ESP32
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-800">
              Keterangan Kondisi Tanah
            </p>
            <div className="mt-2.5 space-y-2">
              {SOIL_LEGEND.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 font-medium ${item.badgeClass}`}
                  >
                    {item.label}
                  </span>
                  <span className="text-slate-600">{item.description}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default DashboardPage
