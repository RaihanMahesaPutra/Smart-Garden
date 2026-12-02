import { useState } from 'react'
import {
  Calendar,
  Clock,
  Droplets,
  Filter,
  Info,
  Power,
  Search,
  Timer,
} from 'lucide-react'
import EmptyState from '../components/EmptyState'
import StatCard from '../components/StatCard'

const TIME_FILTERS = [
  { id: 'today', label: 'Hari Ini' },
  { id: '7d', label: '7 Hari Terakhir' },
  { id: '30d', label: '30 Hari Terakhir' },
]

const STATUS_FILTERS = [
  { id: 'all', label: 'Semua Status' },
  { id: 'completed', label: 'Selesai' },
  { id: 'active', label: 'Menyala' },
]

const TABLE_COLUMNS = [
  'No',
  'Tanggal & Waktu',
  'Durasi Pompa',
  'Status Aktivitas',
  'Keterangan',
]

function WateringHistoryPage() {
  const [selectedRange, setSelectedRange] = useState('today')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const activeTimeFilter =
    TIME_FILTERS.find((item) => item.id === selectedRange) ?? TIME_FILTERS[0]
  const activeStatusFilter =
    STATUS_FILTERS.find((item) => item.id === selectedStatus) ??
    STATUS_FILTERS[0]

  // Data riwayat penyiraman tetap kosong sampai integrasi Supabase dilakukan
  const wateringLogs = []

  const summaryCards = [
    {
      id: 'total-watering',
      title: 'Total Aktivitas Penyiraman',
      value: 'Belum tersedia',
      subtitle: `Rentang: ${activeTimeFilter.label}`,
      badgeText: 'Menunggu database',
      tone: 'neutral',
      icon: Droplets,
    },
    {
      id: 'last-watering',
      title: 'Penyiraman Terakhir',
      value: 'Belum tersedia',
      subtitle: 'Aktivitas pompa otomatis terbaru',
      badgeText: 'Menunggu data',
      tone: 'neutral',
      icon: Clock,
    },
    {
      id: 'total-duration',
      title: 'Total Durasi Penyiraman',
      value: 'Belum tersedia',
      subtitle: `Akumulasi pada ${activeTimeFilter.label.toLowerCase()}`,
      badgeText: 'Menunggu database',
      tone: 'neutral',
      icon: Timer,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <Calendar className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Filter Riwayat Penyiraman
              </p>
              <p className="text-xs text-slate-500">
                Saring catatan penyiraman otomatis berdasarkan rentang waktu,
                status, atau kata kunci.
              </p>
            </div>
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-1"
            role="group"
            aria-label="Filter rentang waktu riwayat penyiraman"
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

        <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Cari berdasarkan tanggal, status, atau keterangan..."
              aria-label="Cari riwayat penyiraman"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="relative">
            <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <select
              value={selectedStatus}
              onChange={(event) => setSelectedStatus(event.target.value)}
              aria-label="Filter status penyiraman"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs font-medium text-slate-700 focus:border-emerald-500 focus:bg-white focus:outline-none"
            >
              {STATUS_FILTERS.map((status) => (
                <option key={status.id} value={status.id}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
        <div>
          <p className="font-semibold">
            Riwayat Penyiraman Otomatis Belum Tersedia
          </p>
          <p className="mt-0.5 text-xs text-emerald-800">
            Database Supabase belum dihubungkan. Halaman ini hanya mencatat
            aktivitas penyiraman otomatis dari perangkat ESP32 tanpa kontrol
            pompa manual.
          </p>
        </div>
      </div>

      <section
        aria-label="Ringkasan aktivitas penyiraman"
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

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Tabel Riwayat Penyiraman Otomatis
            </h2>
            <p className="text-xs text-slate-500">
              Catatan tanggal, waktu penyiraman, durasi pompa menyala, dan
              status aktivitas penyiraman otomatis oleh ESP32.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              {activeTimeFilter.label}
            </span>
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
              {activeStatusFilter.label}
            </span>
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
              {wateringLogs.length} aktivitas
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
              {wateringLogs.length === 0 ? (
                <tr>
                  <td colSpan={TABLE_COLUMNS.length} className="p-4">
                    <EmptyState
                      icon={Power}
                      title="Belum ada riwayat penyiraman otomatis"
                      description={`Belum terdapat catatan aktivitas pompa untuk rentang "${activeTimeFilter.label}" (${activeStatusFilter.label})${searchQuery.trim() ? ` dengan kata kunci "${searchQuery.trim()}"` : ''}. Data akan muncul setelah ESP32 mencatat penyiraman ke Supabase.`}
                      hint="Mode pompa: Otomatis oleh ESP32"
                    />
                  </td>
                </tr>
              ) : (
                wateringLogs.map((log, index) => (
                  <tr key={log.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-4 py-3 text-slate-500">
                      {index + 1}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-800">
                      {log.startedAt}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                      {log.durationSeconds} detik
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-700">
                      {log.pumpStatus}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                      {log.triggerReason}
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

export default WateringHistoryPage
