import { useMemo, useState } from 'react'
import {
  CheckCircle2,
  Clock,
  Cpu,
  Droplets,
  Filter,
  FlaskConical,
  Power,
  Repeat,
  Sliders,
  Sprout,
  Timer,
  WifiOff,
  X,
} from 'lucide-react'
import EmptyState from '../components/EmptyState'
import StatCard from '../components/StatCard'
import {
  buildDemoWateringHistory,
  computeWateringSummary,
  filterWateringHistory,
  WATERING_MODE_FILTERS,
  WATERING_TIME_RANGES,
} from '../services/wateringHistoryDemoData'

const MODE_BADGE_MAP = {
  Otomatis: 'border-[#2D6A4F]/25 bg-[#E6F2EA] text-[#1B4332]',
  Manual: 'border-amber-200 bg-amber-50 text-amber-800',
}

const CONDITION_BADGE_MAP = {
  Kering: 'border-orange-200 bg-orange-50 text-orange-700',
  'Cukup Lembap': 'border-[#2D6A4F]/25 bg-[#E6F2EA] text-[#1B4332]',
  Basah: 'border-sky-200 bg-sky-50 text-sky-700',
}

const TABLE_COLUMNS = [
  'No',
  'Waktu Penyiraman',
  'Mode',
  'Durasi',
  'Kelembapan Sebelum',
  'Status',
]

function WateringHistoryPage() {
  const [selectedRange, setSelectedRange] = useState('30d')
  const [modeFilter, setModeFilter] = useState('all')
  const [selectedLog, setSelectedLog] = useState(null)

  const allDemoLogs = useMemo(() => buildDemoWateringHistory(), [])

  const filteredLogs = useMemo(
    () => filterWateringHistory(allDemoLogs, selectedRange, modeFilter),
    [allDemoLogs, selectedRange, modeFilter],
  )

  const summary = useMemo(
    () => computeWateringSummary(filteredLogs),
    [filteredLogs],
  )

  const activeRangeLabel =
    WATERING_TIME_RANGES.find((item) => item.id === selectedRange)?.label ??
    '30 Hari'

  const summaryCards = [
    {
      id: 'total-watering',
      title: 'Total Penyiraman',
      value: summary.total,
      subtitle: `Rentang ${activeRangeLabel}`,
      badgeText: 'Aktivitas (DEMO)',
      tone: 'success',
      icon: Droplets,
    },
    {
      id: 'auto-watering',
      title: 'Mode Otomatis',
      value: summary.autoCount,
      subtitle: 'Dipicu sensor YL-69',
      badgeText: 'Otomatis',
      tone: 'success',
      icon: Repeat,
    },
    {
      id: 'manual-watering',
      title: 'Mode Manual',
      value: summary.manualCount,
      subtitle: 'Kontrol pengguna',
      badgeText: 'Manual',
      tone: 'neutral',
      icon: Sliders,
    },
    {
      id: 'total-duration',
      title: 'Total Durasi Aktif',
      value: summary.totalDuration,
      subtitle: `Akumulasi pompa (${activeRangeLabel})`,
      badgeText: 'Pompa Aktif',
      tone: 'neutral',
      icon: Timer,
    },
  ]

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header halaman Riwayat Penyiraman */}
      <header className="flex flex-col gap-2 rounded-2xl border border-[#2D6A4F]/12 bg-white/75 px-4 py-3 shadow-[0_4px_20px_rgba(27,67,50,0.05)] sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5 md:backdrop-blur-md">
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-[#1B4332] sm:text-[26px]">
                Riwayat Penyiraman
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50/90 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                <FlaskConical className="h-3 w-3" />
                DEMO
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1 text-[11px] font-medium text-orange-700 sm:hidden">
              <WifiOff className="h-3 w-3" />
              Terputus
            </span>
          </div>

          <p className="mt-0.5 text-xs text-[#4F6357] sm:mt-1 sm:text-sm">
            <span className="sm:hidden">
              Catatan aktivitas penyiraman otomatis & manual.
            </span>
            <span className="hidden sm:inline">
              Catatan aktivitas pompa air otomatis maupun manual beserta durasi
              dan kondisi tanah sebelum penyiraman.
            </span>
          </p>
        </div>

        <div className="hidden shrink-0 items-center gap-2.5 sm:flex">
          <span className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50/90 px-3.5 py-2 text-xs font-medium text-orange-800">
            <WifiOff className="h-4 w-4" />
            <span>
              ESP32: <strong className="font-semibold">Terputus</strong>
            </span>
          </span>
        </div>
      </header>

      {/* 1. Ringkasan Aktivitas Penyiraman (2 kolom di mobile, 4 di desktop) */}
      <section aria-label="Ringkasan aktivitas penyiraman">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 xl:grid-cols-4">
          {summaryCards.map((card) => (
            <StatCard
              key={card.id}
              title={card.title}
              value={card.value}
              subtitle={card.subtitle}
              badgeText={card.badgeText}
              tone={card.tone}
              icon={card.icon}
              isDemo
              emphasizeValue
              compactOnMobile
            />
          ))}
        </div>
      </section>

      {/* 2 & 3. Filter + Daftar Riwayat Penyiraman */}
      <section
        aria-label="Daftar riwayat penyiraman"
        className="rounded-2xl border border-[#2D6A4F]/12 bg-white/85 p-4 shadow-[0_6px_24px_rgba(27,67,50,0.06)] sm:p-6 md:backdrop-blur-md"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-[#1B4332] sm:text-lg">
                Catatan Aktivitas Pompa Air
              </h2>
              <span className="rounded-md border border-amber-200 bg-amber-50/90 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-amber-800 sm:text-[11px]">
                DEMO
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#5A6F62]">
              Pilih salah satu catatan untuk melihat detail penyiraman lebih
              lengkap.
            </p>
          </div>

          {/* Filter rentang waktu & mode */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex rounded-xl border border-[#2D6A4F]/15 bg-[#EEF5EF] p-1"
              role="group"
              aria-label="Filter rentang waktu riwayat penyiraman"
            >
              {WATERING_TIME_RANGES.map((range) => {
                const isActive = range.id === selectedRange
                return (
                  <button
                    key={range.id}
                    type="button"
                    onClick={() => setSelectedRange(range.id)}
                    aria-pressed={isActive}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all sm:px-3 sm:py-1.5 ${
                      isActive
                        ? 'bg-[#2D6A4F] text-white shadow-xs'
                        : 'text-[#4F6357] hover:bg-white/80 hover:text-[#1B4332]'
                    }`}
                  >
                    {range.label}
                  </button>
                )
              })}
            </div>

            <div className="relative">
              <Filter className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6F8779]" />
              <select
                value={modeFilter}
                onChange={(event) => setModeFilter(event.target.value)}
                aria-label="Filter mode penyiraman"
                className="rounded-xl border border-[#2D6A4F]/15 bg-[#F7FAF7] py-1.5 pl-8 pr-3 text-xs font-medium text-[#1C2E23] focus:border-[#2D6A4F] focus:bg-white focus:outline-none sm:py-2"
              >
                {WATERING_MODE_FILTERS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Tampilan Tabel (Desktop & Tablet) */}
        <div className="mt-4 hidden overflow-x-auto rounded-xl border border-[#2D6A4F]/12 md:block">
          <table className="min-w-full divide-y divide-[#2D6A4F]/10 text-left text-xs">
            <thead className="bg-[#F3F8F4]">
              <tr>
                {TABLE_COLUMNS.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="whitespace-nowrap px-4 py-3 font-semibold text-[#4E6355]"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF4F0] bg-white/90">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={TABLE_COLUMNS.length} className="p-4">
                    <EmptyState
                      icon={Power}
                      title="Belum ada catatan penyiraman"
                      description={`Tidak ditemukan aktivitas penyiraman untuk rentang "${activeRangeLabel}" dengan filter mode yang dipilih.`}
                      hint="Data simulasi DEMO"
                    />
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log, index) => {
                  const isSelected = selectedLog?.id === log.id
                  const modeClass =
                    MODE_BADGE_MAP[log.mode] ?? MODE_BADGE_MAP.Otomatis
                  const condClass =
                    CONDITION_BADGE_MAP[log.conditionBefore] ??
                    CONDITION_BADGE_MAP['Cukup Lembap']

                  return (
                    <tr
                      key={log.id}
                      onClick={() => setSelectedLog(log)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          setSelectedLog(log)
                        }
                      }}
                      tabIndex={0}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-[#E8F2EB]' : 'hover:bg-[#F5F9F6]'
                      }`}
                    >
                      <td className="whitespace-nowrap px-4 py-3 font-medium text-[#64746B]">
                        {index + 1}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-medium text-[#1C2E23]">
                        {log.startedAt}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${modeClass}`}
                        >
                          {log.mode}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-bold text-[#1B4332] tabular-nums">
                        {log.durationSeconds} detik
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${condClass}`}
                        >
                          {log.moistureBefore}% ({log.conditionBefore})
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span className="inline-flex items-center gap-1 font-medium text-[#1B4332]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#2D6A4F]" />
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Tampilan Kartu Ringkas (Khusus Mobile — menggantikan tabel lebar) */}
        <div className="mt-3.5 space-y-2.5 md:hidden">
          {filteredLogs.length === 0 ? (
            <EmptyState
              icon={Power}
              title="Belum ada catatan penyiraman"
              description={`Tidak ada aktivitas untuk "${activeRangeLabel}" pada filter mode yang dipilih.`}
              hint="Data simulasi DEMO"
            />
          ) : (
            filteredLogs.map((log, index) => {
              const isSelected = selectedLog?.id === log.id
              const modeClass =
                MODE_BADGE_MAP[log.mode] ?? MODE_BADGE_MAP.Otomatis
              const condClass =
                CONDITION_BADGE_MAP[log.conditionBefore] ??
                CONDITION_BADGE_MAP['Cukup Lembap']

              return (
                <button
                  key={log.id}
                  type="button"
                  onClick={() => setSelectedLog(log)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                    isSelected
                      ? 'border-[#2D6A4F]/40 bg-[#E8F2EB]'
                      : 'border-[#2D6A4F]/12 bg-white/90 hover:bg-[#F5F9F6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-[#64746B]">
                        #{index + 1}
                      </span>
                      <span className="font-semibold text-[#1C2E23]">
                        {log.startedAt}
                      </span>
                    </div>
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold ${modeClass}`}
                    >
                      {log.mode}
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFF4F0] pt-2 text-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="font-bold text-[#1B4332] tabular-nums">
                        {log.durationSeconds} detik
                      </span>
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${condClass}`}
                      >
                        Sebelum: {log.moistureBefore}% ({log.conditionBefore})
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-[#2D6A4F]">
                      {log.status}
                    </span>
                  </div>
                </button>
              )
            })
          )}
        </div>
      </section>

      {/* 4. Modal Detail Aktivitas Penyiraman */}
      {selectedLog && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-[#1B4332]/30 p-3 backdrop-blur-xs sm:items-center"
          onClick={() => setSelectedLog(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Detail aktivitas penyiraman"
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#2D6A4F]/20 bg-white p-5 shadow-[0_20px_50px_rgba(27,67,50,0.2)] sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#EFF4F0] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-[#1B4332]">
                    Detail Penyiraman
                  </h3>
                  <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                    DEMO
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#5A6F62]">
                  Informasi lengkap aktivitas pompa air
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                aria-label="Tutup detail penyiraman"
                className="rounded-lg p-1.5 text-[#5A6F62] hover:bg-[#F2F7F3] hover:text-[#1B4332]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-4 divide-y divide-[#EFF4F0]">
              <div className="flex items-center justify-between py-2.5 text-xs">
                <dt className="flex items-center gap-2 text-[#52685B]">
                  <Clock className="h-4 w-4 text-[#2D6A4F]" />
                  <span>Waktu Mulai</span>
                </dt>
                <dd className="font-semibold text-[#1C2E23]">
                  {selectedLog.startedAt}
                </dd>
              </div>

              <div className="flex items-center justify-between py-2.5 text-xs">
                <dt className="flex items-center gap-2 text-[#52685B]">
                  <Clock className="h-4 w-4 text-[#5A6F62]" />
                  <span>Waktu Selesai</span>
                </dt>
                <dd className="font-semibold text-[#1C2E23]">
                  {selectedLog.endedAt}
                </dd>
              </div>

              <div className="flex items-center justify-between py-2.5 text-xs">
                <dt className="flex items-center gap-2 text-[#52685B]">
                  <Sliders className="h-4 w-4 text-[#2D6A4F]" />
                  <span>Mode Penyiraman</span>
                </dt>
                <dd>
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      MODE_BADGE_MAP[selectedLog.mode] ??
                      MODE_BADGE_MAP.Otomatis
                    }`}
                  >
                    {selectedLog.mode}
                  </span>
                </dd>
              </div>

              <div className="flex items-center justify-between py-2.5 text-xs">
                <dt className="flex items-center gap-2 text-[#52685B]">
                  <Timer className="h-4 w-4 text-[#2D6A4F]" />
                  <span>Durasi Pompa Aktif</span>
                </dt>
                <dd className="font-bold text-[#1B4332] tabular-nums">
                  {selectedLog.durationSeconds} detik
                </dd>
              </div>

              <div className="flex items-center justify-between py-2.5 text-xs">
                <dt className="flex items-center gap-2 text-[#52685B]">
                  <Sprout className="h-4 w-4 text-[#2D6A4F]" />
                  <span>Kelembapan Sebelum → Sesudah</span>
                </dt>
                <dd className="font-semibold text-[#1C2E23] tabular-nums">
                  {selectedLog.moistureBefore}% ({selectedLog.conditionBefore}) →{' '}
                  {selectedLog.moistureAfter}%
                </dd>
              </div>

              <div className="flex items-center justify-between py-2.5 text-xs">
                <dt className="flex items-center gap-2 text-[#52685B]">
                  <CheckCircle2 className="h-4 w-4 text-[#2D6A4F]" />
                  <span>Status Aktivitas</span>
                </dt>
                <dd className="font-semibold text-[#1B4332]">
                  {selectedLog.status}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3 py-2.5 text-xs">
                <dt className="flex items-center gap-2 text-[#52685B]">
                  <Power className="h-4 w-4 text-[#5A6F62]" />
                  <span>Pemicu</span>
                </dt>
                <dd className="text-right font-medium text-[#1C2E23]">
                  {selectedLog.triggerReason}
                </dd>
              </div>

              <div className="flex items-center justify-between py-2.5 text-xs">
                <dt className="flex items-center gap-2 text-[#52685B]">
                  <Cpu className="h-4 w-4 text-[#5A6F62]" />
                  <span>Status Perangkat ESP32</span>
                </dt>
                <dd className="font-semibold text-orange-700">
                  {selectedLog.esp32Status}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                className="rounded-xl bg-[#2D6A4F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1B4332]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WateringHistoryPage
