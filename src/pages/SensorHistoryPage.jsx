import { useState } from 'react'
import {
  Calendar,
  Clock,
  Database,
  Droplets,
  History,
  Info,
} from 'lucide-react'
import EmptyState from '../components/EmptyState'
import MoistureChart from '../components/MoistureChart'
import StatCard from '../components/StatCard'

const TIME_FILTERS = [
  { id: 'today', label: 'Hari Ini' },
  { id: '7d', label: '7 Hari Terakhir' },
  { id: '30d', label: '30 Hari Terakhir' },
]

const TABLE_COLUMNS = [
  'No',
  'Waktu Pengambilan',
  'Kelembapan Tanah (%)',
  'Kondisi Tanah',
]

function SensorHistoryPage() {
  const [selectedRange, setSelectedRange] = useState('today')

  const activeFilter =
    TIME_FILTERS.find((item) => item.id === selectedRange) ?? TIME_FILTERS[0]

  // Data riwayat tetap kosong sampai integrasi Supabase dilakukan
  const historyData = []

  const summaryCards = [
    {
      id: 'avg-moisture',
      title: 'Rata-Rata Kelembapan',
      value: '-- %',
      subtitle: `Rentang: ${activeFilter.label}`,
      badgeText: 'Belum tersedia',
      tone: 'neutral',
      icon: Droplets,
    },
    {
      id: 'total-records',
      title: 'Total Data Tersimpan',
      value: `${historyData.length} data`,
      subtitle: `Pada rentang ${activeFilter.label.toLowerCase()}`,
      badgeText: 'Menunggu database',
      tone: 'neutral',
      icon: Database,
    },
    {
      id: 'last-record',
      title: 'Pengambilan Terakhir',
      value: '--',
      subtitle: 'Interval pencatatan rencana: 1 menit',
      badgeText: 'Belum tersedia',
      tone: 'neutral',
      icon: Clock,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
            <Calendar className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Filter Rentang Waktu
            </p>
            <p className="text-xs text-slate-500">
              Pilih rentang waktu untuk menampilkan ringkasan, grafik, dan tabel
              riwayat sensor.
            </p>
          </div>
        </div>

        <div
          className="inline-flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-1"
          role="group"
          aria-label="Filter rentang waktu riwayat sensor"
        >
          {TIME_FILTERS.map((filter) => {
            const isActive = filter.id === selectedRange
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setSelectedRange(filter.id)}
                aria-pressed={isActive}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
        <div>
          <p className="font-semibold">
            Data Riwayat Sensor Belum Tersedia
          </p>
          <p className="mt-0.5 text-xs text-emerald-800">
            Database Supabase belum dihubungkan, sehingga rata-rata kelembapan,
            grafik, dan tabel pengukuran masih dalam kondisi kosong.
          </p>
        </div>
      </div>

      <section
        aria-label="Ringkasan riwayat sensor"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {summaryCards.map((card) => (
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

      <MoistureChart data={historyData} />

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Tabel Riwayat Pengukuran Sensor
            </h2>
            <p className="text-xs text-slate-500">
              Daftar catatan waktu pengambilan, nilai kelembapan (%), dan
              kondisi tanah (Kering, Normal, atau Basah).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              Rentang: {activeFilter.label}
            </span>
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
              {historyData.length} catatan
            </span>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
            <thead className="bg-slate-50">
              <tr>
                {TABLE_COLUMNS.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="whitespace-nowrap px-4 py-3 font-semibold text-slate-600"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {historyData.length === 0 ? (
                <tr>
                  <td colSpan={TABLE_COLUMNS.length} className="p-4">
                    <EmptyState
                      icon={History}
                      title="Belum ada riwayat pengukuran sensor"
                      description={`Belum ada data pengukuran kelembapan tanah untuk rentang "${activeFilter.label}". Catatan akan tampil otomatis setelah ESP32 mengirim data ke Supabase.`}
                      hint="Status: Menunggu integrasi database"
                    />
                  </td>
                </tr>
              ) : (
                historyData.map((row, index) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-4 py-3 text-slate-500">
                      {index + 1}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-800">
                      {row.recordedAt}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                      {row.moisture}%
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-700">
                      {row.soilCondition}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default SensorHistoryPage
