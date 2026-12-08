import { useMemo, useState } from 'react'
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Database,
  Droplets,
  Filter,
  FlaskConical,
  Gauge,
  History,
  RotateCcw,
  Search,
  Sprout,
  TrendingDown,
  TrendingUp,
  WifiOff,
  X,
} from 'lucide-react'
import EmptyState from '../components/EmptyState'
import MoistureChart from '../components/MoistureChart'
import StatCard from '../components/StatCard'
import {
  buildDemoSensorHistory,
  computeHistorySummary,
  CONDITION_FILTERS,
  filterHistoryByRange,
  HISTORY_THRESHOLDS,
  HISTORY_TIME_RANGES,
} from '../services/sensorHistoryDemoData'

const PAGE_SIZE = 6

const CONDITION_BADGE_MAP = {
  Kering: {
    className: 'border-orange-200 bg-orange-50 text-orange-700',
    dotClass: 'bg-orange-500',
  },
  'Cukup Lembap': {
    className: 'border-[#2D6A4F]/25 bg-[#E6F2EA] text-[#1B4332]',
    dotClass: 'bg-[#2D6A4F]',
  },
  Basah: {
    className: 'border-sky-200 bg-sky-50 text-sky-700',
    dotClass: 'bg-sky-500',
  },
}

const TABLE_COLUMNS = [
  'No',
  'Waktu Pembacaan',
  'Nilai ADC',
  'Kelembapan (%)',
  'Kondisi Tanah',
  'Status Sensor',
]

function SensorHistoryPage() {
  const [selectedRange, setSelectedRange] = useState('7d')
  const [searchQuery, setSearchQuery] = useState('')
  const [conditionFilter, setConditionFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedRecord, setSelectedRecord] = useState(null)

  const allDemoRecords = useMemo(() => buildDemoSensorHistory(), [])

  const rangeRecords = useMemo(
    () => filterHistoryByRange(allDemoRecords, selectedRange),
    [allDemoRecords, selectedRange],
  )

  const activeRangeLabel =
    HISTORY_TIME_RANGES.find((item) => item.id === selectedRange)?.label ??
    '7 Hari'

  const filteredRecords = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return rangeRecords.filter((record) => {
      if (conditionFilter !== 'all' && record.condition !== conditionFilter) {
        return false
      }
      if (dateFilter && record.dateKey !== dateFilter) {
        return false
      }
      if (query) {
        const haystack =
          `${record.recordedAt} ${record.adc} ${record.moisture}% ${record.condition} ${record.sensorStatus}`.toLowerCase()
        if (!haystack.includes(query)) {
          return false
        }
      }
      return true
    })
  }, [rangeRecords, conditionFilter, dateFilter, searchQuery])

  const summary = useMemo(
    () => computeHistorySummary(filteredRecords),
    [filteredRecords],
  )

  const chartSeries = useMemo(
    () =>
      [...rangeRecords].reverse().map((record) => ({
        time: record.chartTime,
        moisture: record.moisture,
      })),
    [rangeRecords],
  )

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * PAGE_SIZE
  const paginatedRecords = filteredRecords.slice(
    startIndex,
    startIndex + PAGE_SIZE,
  )

  const hasActiveTableFilters =
    searchQuery.trim() !== '' || conditionFilter !== 'all' || dateFilter !== ''

  const handleRangeChange = (nextRange) => {
    setSelectedRange(nextRange)
    setCurrentPage(1)
  }

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value)
    setCurrentPage(1)
  }

  const handleConditionChange = (event) => {
    setConditionFilter(event.target.value)
    setCurrentPage(1)
  }

  const handleDateChange = (event) => {
    setDateFilter(event.target.value)
    setCurrentPage(1)
  }

  const handleResetFilters = () => {
    setSearchQuery('')
    setConditionFilter('all')
    setDateFilter('')
    setCurrentPage(1)
  }

  const summaryCards = [
    {
      id: 'total-readings',
      title: 'Total Pembacaan',
      value: summary.total,
      subtitle: `Rentang ${activeRangeLabel}`,
      badgeText: 'Tersimpan (DEMO)',
      tone: 'neutral',
      icon: Database,
    },
    {
      id: 'avg-moisture',
      title: 'Rata-Rata',
      value: summary.average,
      subtitle: `Kelembapan (${activeRangeLabel})`,
      badgeText: 'Ideal',
      tone: 'success',
      icon: Gauge,
    },
    {
      id: 'max-moisture',
      title: 'Tertinggi',
      value: summary.max,
      subtitle: `Puncak (${activeRangeLabel})`,
      badgeText: 'Maksimum',
      tone: 'success',
      icon: TrendingUp,
    },
    {
      id: 'min-moisture',
      title: 'Terendah',
      value: summary.min,
      subtitle: `Terendah (${activeRangeLabel})`,
      badgeText: 'Minimum',
      tone: 'neutral',
      icon: TrendingDown,
    },
  ]

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header halaman Riwayat Sensor */}
      <header className="flex flex-col gap-2 rounded-2xl border border-[#2D6A4F]/12 bg-white/75 px-4 py-3 shadow-[0_4px_20px_rgba(27,67,50,0.05)] sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5 md:backdrop-blur-md">
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-[#1B4332] sm:text-[26px]">
                Riwayat Sensor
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
              Riwayat pengukuran kelembapan & nilai ADC YL-69.
            </span>
            <span className="hidden sm:inline">
              Catatan historis pembacaan kelembapan tanah dan nilai ADC sensor
              YL-69.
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

      {/* Ringkasan Riwayat (2 kolom di mobile, 4 kolom di desktop) */}
      <section aria-label="Ringkasan riwayat sensor">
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

      {/* Grafik Riwayat Kelembapan */}
      <MoistureChart
        data={chartSeries}
        title="Grafik Riwayat Kelembapan"
        subtitle={`Perubahan kelembapan tanah (${activeRangeLabel}) beserta target kelembapan`}
        isDemo
        timeRanges={HISTORY_TIME_RANGES}
        selectedRange={selectedRange}
        onRangeChange={handleRangeChange}
        minThreshold={HISTORY_THRESHOLDS.min}
        targetRange={{
          min: HISTORY_THRESHOLDS.targetMin,
          max: HISTORY_THRESHOLDS.targetMax,
        }}
      />

      {/* Tabel Riwayat Sensor + Filter + Pagination */}
      <section
        aria-label="Tabel riwayat pengukuran sensor"
        className="rounded-2xl border border-[#2D6A4F]/12 bg-white/85 p-4 shadow-[0_6px_24px_rgba(27,67,50,0.06)] sm:p-6 md:backdrop-blur-md"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-[#1B4332] sm:text-lg">
                Data Pembacaan Sensor
              </h2>
              <span className="rounded-md border border-amber-200 bg-amber-50/90 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-amber-800 sm:text-[11px]">
                DEMO
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#5A6F62]">
              Pilih baris atau kartu data untuk melihat detail pembacaan
              sensor.
            </p>
          </div>

          <span className="inline-flex w-fit items-center rounded-full border border-[#2D6A4F]/15 bg-[#F2F7F3] px-3 py-1 text-xs font-medium text-[#1B4332]">
            {filteredRecords.length} catatan ({activeRangeLabel})
          </span>
        </div>

        {/* Bar filter ringkas (tidak memenuhi layar di mobile) */}
        <div className="mt-3.5 grid grid-cols-1 gap-2 sm:mt-4 sm:grid-cols-12 sm:gap-3">
          <div className="relative sm:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F8779]" />
            <input
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Cari waktu, ADC, atau kondisi..."
              aria-label="Cari riwayat sensor"
              className="w-full rounded-xl border border-[#2D6A4F]/15 bg-[#F7FAF7] py-2 pl-9 pr-3 text-xs text-[#1C2E23] placeholder:text-[#7C9084] focus:border-[#2D6A4F] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:col-span-7 sm:flex sm:items-center sm:gap-2.5">
            <div className="relative flex-1">
              <Filter className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6F8779]" />
              <select
                value={conditionFilter}
                onChange={handleConditionChange}
                aria-label="Filter kondisi tanah"
                className="w-full rounded-xl border border-[#2D6A4F]/15 bg-[#F7FAF7] py-2 pl-8 pr-2 text-xs font-medium text-[#1C2E23] focus:border-[#2D6A4F] focus:bg-white focus:outline-none"
              >
                {CONDITION_FILTERS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative flex-1">
              <Calendar className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6F8779]" />
              <input
                type="date"
                value={dateFilter}
                onChange={handleDateChange}
                aria-label="Filter tanggal pembacaan"
                className="w-full rounded-xl border border-[#2D6A4F]/15 bg-[#F7FAF7] py-2 pl-8 pr-2 text-xs font-medium text-[#1C2E23] focus:border-[#2D6A4F] focus:bg-white focus:outline-none"
              />
            </div>

            {hasActiveTableFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#2D6A4F]/20 bg-[#EDF4EE] px-3 py-2 text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#E1EDE4] sm:col-span-1 sm:shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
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
              {paginatedRecords.length === 0 ? (
                <tr>
                  <td colSpan={TABLE_COLUMNS.length} className="p-4">
                    <EmptyState
                      icon={History}
                      title="Tidak ada data yang cocok"
                      description="Coba ubah kata kunci pencarian, kondisi tanah, atau tanggal yang dipilih."
                      hint="Data simulasi DEMO"
                    />
                  </td>
                </tr>
              ) : (
                paginatedRecords.map((record, index) => {
                  const rowNumber = startIndex + index + 1
                  const conditionMeta =
                    CONDITION_BADGE_MAP[record.condition] ??
                    CONDITION_BADGE_MAP['Cukup Lembap']
                  const isSelected = selectedRecord?.id === record.id

                  return (
                    <tr
                      key={record.id}
                      onClick={() => setSelectedRecord(record)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          setSelectedRecord(record)
                        }
                      }}
                      tabIndex={0}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#E8F2EB]'
                          : 'hover:bg-[#F5F9F6]'
                      }`}
                    >
                      <td className="whitespace-nowrap px-4 py-3 font-medium text-[#64746B]">
                        {rowNumber}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-medium text-[#1C2E23]">
                        {record.recordedAt}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-[#4E6355]">
                        {record.adc}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-bold text-[#1B4332] tabular-nums">
                        {record.moisture}%
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${conditionMeta.className}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${conditionMeta.dotClass}`}
                          />
                          {record.condition}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-[#52685B]">
                        {record.sensorStatus}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Tampilan Daftar Kartu (Khusus Mobile — tanpa horizontal scroll) */}
        <div className="mt-3.5 space-y-2.5 md:hidden">
          {paginatedRecords.length === 0 ? (
            <EmptyState
              icon={History}
              title="Tidak ada data yang cocok"
              description="Ubah filter pencarian, kondisi tanah, atau tanggal untuk melihat catatan lain."
              hint="Data simulasi DEMO"
            />
          ) : (
            paginatedRecords.map((record, index) => {
              const rowNumber = startIndex + index + 1
              const conditionMeta =
                CONDITION_BADGE_MAP[record.condition] ??
                CONDITION_BADGE_MAP['Cukup Lembap']
              const isSelected = selectedRecord?.id === record.id

              return (
                <button
                  key={record.id}
                  type="button"
                  onClick={() => setSelectedRecord(record)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                    isSelected
                      ? 'border-[#2D6A4F]/40 bg-[#E8F2EB]'
                      : 'border-[#2D6A4F]/12 bg-white/90 hover:bg-[#F5F9F6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-[#64746B]">
                        #{rowNumber}
                      </span>
                      <span className="font-semibold text-[#1C2E23]">
                        {record.recordedAt}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${conditionMeta.className}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${conditionMeta.dotClass}`}
                      />
                      {record.condition}
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between border-t border-[#EFF4F0] pt-2 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="text-base font-bold text-[#1B4332] tabular-nums">
                        {record.moisture}%
                      </span>
                      <span className="text-[11px] text-[#5A6F62]">
                        ADC: <strong className="text-[#1C2E23]">{record.adc}</strong>
                      </span>
                    </div>
                    <span className="text-[11px] font-medium text-[#2D6A4F]">
                      {record.sensorStatus}
                    </span>
                  </div>
                </button>
              )
            })
          )}
        </div>

        {/* Pagination */}
        {filteredRecords.length > 0 && (
          <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-[#EFF4F0] pt-4 sm:flex-row">
            <p className="text-xs text-[#5A6F62]">
              Menampilkan{' '}
              <strong className="text-[#1B4332]">
                {startIndex + 1}–
                {Math.min(startIndex + PAGE_SIZE, filteredRecords.length)}
              </strong>{' '}
              dari <strong className="text-[#1B4332]">{filteredRecords.length}</strong>{' '}
              data
            </p>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={safePage <= 1}
                aria-label="Halaman sebelumnya"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2D6A4F]/15 bg-white text-[#4E6355] transition-colors hover:bg-[#EDF4EE] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                (pageNumber) => {
                  const isCurrent = pageNumber === safePage
                  return (
                    <button
                      key={pageNumber}
                      type="button"
                      onClick={() => setCurrentPage(pageNumber)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`h-8 min-w-8 rounded-lg px-2.5 text-xs font-semibold transition-colors ${
                        isCurrent
                          ? 'bg-[#2D6A4F] text-white'
                          : 'border border-[#2D6A4F]/15 bg-white text-[#4E6355] hover:bg-[#EDF4EE]'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  )
                },
              )}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={safePage >= totalPages}
                aria-label="Halaman berikutnya"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2D6A4F]/15 bg-white text-[#4E6355] transition-colors hover:bg-[#EDF4EE] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Modal Detail Pembacaan Sensor */}
      {selectedRecord && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-[#1B4332]/30 p-3 backdrop-blur-xs sm:items-center"
          onClick={() => setSelectedRecord(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Detail pembacaan sensor"
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#2D6A4F]/20 bg-white p-5 shadow-[0_20px_50px_rgba(27,67,50,0.2)] sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#EFF4F0] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-[#1B4332]">
                    Detail Pembacaan Sensor
                  </h3>
                  <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                    DEMO
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#5A6F62]">
                  Informasi lengkap titik pengukuran sensor {selectedRecord.sensorName}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                aria-label="Tutup detail pembacaan"
                className="rounded-lg p-1.5 text-[#5A6F62] hover:bg-[#F2F7F3] hover:text-[#1B4332]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-4 divide-y divide-[#EFF4F0]">
              <div className="flex items-center justify-between py-2.5 text-xs">
                <dt className="flex items-center gap-2 text-[#52685B]">
                  <Clock className="h-4 w-4 text-[#2D6A4F]" />
                  <span>Waktu Pembacaan</span>
                </dt>
                <dd className="font-semibold text-[#1C2E23]">
                  {selectedRecord.recordedAt}
                </dd>
              </div>

              <div className="flex items-center justify-between py-2.5 text-xs">
                <dt className="flex items-center gap-2 text-[#52685B]">
                  <Gauge className="h-4 w-4 text-[#2D6A4F]" />
                  <span>Nilai ADC</span>
                </dt>
                <dd className="font-mono font-semibold text-[#1C2E23]">
                  {selectedRecord.adc}
                </dd>
              </div>

              <div className="flex items-center justify-between py-2.5 text-xs">
                <dt className="flex items-center gap-2 text-[#52685B]">
                  <Droplets className="h-4 w-4 text-[#2D6A4F]" />
                  <span>Persentase Kelembapan</span>
                </dt>
                <dd className="text-sm font-bold text-[#1B4332] tabular-nums">
                  {selectedRecord.moisture}%
                </dd>
              </div>

              <div className="flex items-center justify-between py-2.5 text-xs">
                <dt className="flex items-center gap-2 text-[#52685B]">
                  <Sprout className="h-4 w-4 text-[#2D6A4F]" />
                  <span>Kondisi Tanah</span>
                </dt>
                <dd>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      (
                        CONDITION_BADGE_MAP[selectedRecord.condition] ??
                        CONDITION_BADGE_MAP['Cukup Lembap']
                      ).className
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        (
                          CONDITION_BADGE_MAP[selectedRecord.condition] ??
                          CONDITION_BADGE_MAP['Cukup Lembap']
                        ).dotClass
                      }`}
                    />
                    {selectedRecord.condition}
                  </span>
                </dd>
              </div>

              <div className="flex items-center justify-between py-2.5 text-xs">
                <dt className="flex items-center gap-2 text-[#52685B]">
                  <Cpu className="h-4 w-4 text-[#5A6F62]" />
                  <span>Status Perangkat ESP32</span>
                </dt>
                <dd className="font-semibold text-orange-700">
                  {selectedRecord.esp32Status}
                </dd>
              </div>

              <div className="flex items-center justify-between py-2.5 text-xs">
                <dt className="flex items-center gap-2 text-[#52685B]">
                  <WifiOff className="h-4 w-4 text-[#5A6F62]" />
                  <span>Status Sensor YL-69</span>
                </dt>
                <dd className="font-semibold text-orange-700">
                  {selectedRecord.sensorStatus}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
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

export default SensorHistoryPage
