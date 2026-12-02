import {
  Clock,
  Cpu,
  Droplets,
  Gauge,
  Info,
  Power,
  SlidersHorizontal,
  Sprout,
  WifiOff,
} from 'lucide-react'
import MoistureChart from '../components/MoistureChart'
import StatCard from '../components/StatCard'

const MONITORING_CARDS = [
  {
    id: 'soil-moisture',
    title: 'Kelembapan Tanah',
    value: '-- %',
    subtitle: 'Pembaruan terakhir: --',
    badgeText: 'Belum tersedia',
    tone: 'neutral',
    icon: Droplets,
  },
  {
    id: 'soil-indicator',
    title: 'Kondisi Tanah',
    value: 'Belum tersedia',
    subtitle: 'Status: Kering, Normal, atau Basah',
    badgeText: 'Menunggu sensor',
    tone: 'neutral',
    icon: Sprout,
  },
  {
    id: 'esp32-connection',
    title: 'Koneksi ESP32',
    value: 'Belum Terhubung',
    subtitle: 'Terakhir aktif: --',
    badgeText: 'Menunggu koneksi',
    tone: 'neutral',
    icon: WifiOff,
  },
  {
    id: 'water-pump',
    title: 'Status Pompa Air',
    value: 'Belum tersedia',
    subtitle: 'Dikendalikan otomatis oleh ESP32',
    badgeText: 'Menunggu data',
    tone: 'neutral',
    icon: Power,
  },
]

const SOIL_INDICATORS = [
  {
    id: 'dry',
    label: 'Kering',
    description: 'Kelembapan di bawah ambang batas minimum',
    badgeClass: 'border-rose-200 bg-rose-50 text-rose-700',
  },
  {
    id: 'normal',
    label: 'Normal',
    description: 'Kelembapan berada pada rentang ideal tanaman',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  },
  {
    id: 'wet',
    label: 'Basah',
    description: 'Kadar air tanah tinggi dan pompa dalam kondisi mati',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-700',
  },
]

const THRESHOLD_ITEMS = [
  {
    label: 'Batas Kering (Pemicu Pompa)',
    value: '-- %',
  },
  {
    label: 'Rentang Normal',
    value: 'Belum tersedia',
  },
  {
    label: 'Batas Basah',
    value: '-- %',
  },
]

const DEVICE_STATUS_ROWS = [
  {
    label: 'Perangkat',
    value: 'ESP32',
    icon: Cpu,
  },
  {
    label: 'Kode Perangkat',
    value: '--',
    icon: Gauge,
  },
  {
    label: 'Status Sensor Tanah',
    value: 'Belum tersedia',
    icon: Sprout,
  },
  {
    label: 'Pembaruan Data Terakhir',
    value: '--',
    icon: Clock,
  },
  {
    label: 'Interval Pembacaan',
    value: 'Belum tersedia',
    icon: SlidersHorizontal,
  },
]

function MonitoringPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <div>
            <p className="font-semibold">
              Pemantauan Sensor Menunggu Integrasi Data
            </p>
            <p className="mt-0.5 text-xs text-emerald-800">
              Nilai kelembapan tanah, status pompa, dan ambang batas akan tampil
              setelah database Supabase dan ESP32 terhubung.
            </p>
          </div>
        </div>

        <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 sm:self-center">
          <Clock className="h-3.5 w-3.5 text-emerald-700" />
          <span>Pembaruan terakhir: --</span>
        </div>
      </div>

      <section
        aria-label="Ringkasan monitoring sensor dan perangkat"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {MONITORING_CARDS.map((card) => (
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
        <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-2">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Indikator Kondisi Tanah & Ambang Batas
                </h2>
                <p className="text-xs text-slate-500">
                  Klasifikasi kelembapan tanah dan batas acuan penyiraman
                  otomatis
                </p>
              </div>
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                Nilai saat ini: -- %
              </span>
            </div>

            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>0% (Sangat Kering)</span>
                <span className="font-medium text-slate-700">
                  Belum tersedia
                </span>
                <span>100% (Basah)</span>
              </div>
              <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-0 rounded-full bg-emerald-600 transition-all" />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {SOIL_INDICATORS.map((indicator) => (
                <div
                  key={indicator.id}
                  className="rounded-lg border border-slate-200 bg-white p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${indicator.badgeClass}`}
                    >
                      {indicator.label}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Menunggu data
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600">
                    {indicator.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Informasi Ambang Batas Kelembapan Tanah
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {THRESHOLD_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                >
                  <p className="text-xs text-slate-500">{item.label}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Keterangan Perangkat & Sensor
            </h2>
            <p className="text-xs text-slate-500">
              Informasi kondisi perangkat keras ESP32 dan sensor kelembapan
            </p>

            <dl className="mt-5 divide-y divide-slate-100">
              {DEVICE_STATUS_ROWS.map((row) => {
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
                    <dd className="text-right text-xs font-semibold text-slate-800">
                      {row.value}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>

          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
            Status perangkat hanya akan menampilkan kondisi terhubung setelah
            ESP32 mengirim data terbaru ke database. Kontrol pompa tetap berjalan
            otomatis pada perangkat.
          </div>
        </section>
      </div>

      <MoistureChart data={[]} />
    </div>
  )
}

export default MonitoringPage
