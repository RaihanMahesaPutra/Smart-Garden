import { useState } from 'react'
import {
  Activity,
  Cable,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  Droplets,
  FlaskConical,
  Gauge,
  Power,
  RefreshCw,
  Sliders,
  Sprout,
  ToggleLeft,
  Wifi,
  WifiOff,
} from 'lucide-react'
import MoistureChart from '../components/MoistureChart'
import MoistureGauge from '../components/MoistureGauge'
import {
  getMonitoringSoilMeta,
  MONITORING_CHART_RANGES,
  MONITORING_DEVICE_INFO,
  MONITORING_INITIAL_SERIES,
  MONITORING_SENSOR_SPECS,
  MONITORING_THRESHOLDS,
  MONITORING_WATERING_INFO,
} from '../services/monitoringDemoData'

const HERO_CONDITION_BADGES = {
  orange: 'border-orange-300/45 bg-orange-500/20 text-orange-100',
  green: 'border-white/30 bg-white/18 text-white',
  blue: 'border-sky-300/45 bg-sky-500/20 text-sky-100',
}

const STATUS_BADGE_MAP = {
  connected: {
    label: 'Terhubung',
    className: 'border-[#2D6A4F]/25 bg-[#E6F2EA] text-[#1B4332]',
    dotClass: 'bg-[#2D6A4F]',
  },
  disconnected: {
    label: 'Terputus',
    className: 'border-orange-200 bg-orange-50 text-orange-700',
    dotClass: 'bg-orange-500',
  },
  unconfigured: {
    label: 'Belum Dikonfigurasi',
    className: 'border-slate-200 bg-slate-100 text-slate-600',
    dotClass: 'bg-slate-400',
  },
}

const CONDITION_LEGEND = [
  {
    label: 'Kering',
    range: `<${MONITORING_THRESHOLDS.min}%`,
    dotClass: 'bg-orange-400',
  },
  {
    label: 'Cukup Lembap',
    range: `${MONITORING_THRESHOLDS.min}–${MONITORING_THRESHOLDS.max}%`,
    dotClass: 'bg-emerald-300',
  },
  {
    label: 'Basah',
    range: `>${MONITORING_THRESHOLDS.max}%`,
    dotClass: 'bg-sky-400',
  },
]

const DEMO_SIMULATION_STEPS = [
  { moisture: 57, adc: 2170 },
  { moisture: 55, adc: 2215 },
  { moisture: 59, adc: 2125 },
  { moisture: 58, adc: 2150 },
]

function MonitoringPage() {
  const [selectedRange, setSelectedRange] = useState('6h')
  const [seriesByRange, setSeriesByRange] = useState(MONITORING_INITIAL_SERIES)
  const [simStepIndex, setSimStepIndex] = useState(0)
  const [lastUpdatedLabel, setLastUpdatedLabel] = useState(
    'Hari ini, 14:00 WIB (DEMO)',
  )

  const currentSeries = seriesByRange[selectedRange] ?? []
  const latestPoint = currentSeries[currentSeries.length - 1] ?? {
    time: '14:00',
    moisture: 58,
    adc: 2150,
  }

  const soilMeta = getMonitoringSoilMeta(latestPoint.moisture)
  const heroConditionBadge =
    HERO_CONDITION_BADGES[soilMeta.colorKey] ?? HERO_CONDITION_BADGES.green
  const isSensorConnected = MONITORING_DEVICE_INFO.sensor_status === 'connected'

  const handleSimulateNewReading = () => {
    const nextSample =
      DEMO_SIMULATION_STEPS[simStepIndex % DEMO_SIMULATION_STEPS.length]
    const nowTime = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    })

    const newPoint = {
      time: nowTime,
      moisture: nextSample.moisture,
      adc: nextSample.adc,
    }

    setSeriesByRange((prev) => ({
      ...prev,
      [selectedRange]: [...(prev[selectedRange] ?? []).slice(-9), newPoint],
    }))
    setSimStepIndex((prev) => prev + 1)
    setLastUpdatedLabel(`Hari ini, ${nowTime} WIB (DEMO)`)
  }

  const sensorDetailRows = [
    {
      label: 'Nama Sensor',
      value: MONITORING_SENSOR_SPECS.sensor_name,
      icon: Sprout,
    },
    {
      label: 'Jenis Pembacaan',
      value: MONITORING_SENSOR_SPECS.reading_type,
      icon: Activity,
    },
    {
      label: 'Sumber Perangkat',
      value: MONITORING_SENSOR_SPECS.device_source,
      icon: Cpu,
    },
    {
      label: 'Pin GPIO',
      value: MONITORING_SENSOR_SPECS.gpio_pin,
      icon: Cable,
      muted: true,
    },
    {
      label: 'Nilai ADC Terbaru',
      value: `${latestPoint.adc} (DEMO)`,
      icon: Gauge,
    },
    {
      label: 'Rentang ADC Kalibrasi',
      value: MONITORING_SENSOR_SPECS.calibration_adc_range,
      icon: Sliders,
      muted: true,
    },
    {
      label: 'Interval Pembacaan',
      value: MONITORING_SENSOR_SPECS.reading_interval,
      icon: Clock,
      muted: true,
    },
  ]

  const thresholdCards = [
    {
      label: 'Batas Min',
      fullLabel: 'Batas Minimum',
      value: `${MONITORING_THRESHOLDS.min}%`,
    },
    {
      label: 'Target',
      fullLabel: 'Target Kelembapan',
      value: `${MONITORING_THRESHOLDS.targetMin}–${MONITORING_THRESHOLDS.targetMax}%`,
    },
    {
      label: 'Batas Maks',
      fullLabel: 'Batas Maksimum',
      value: `${MONITORING_THRESHOLDS.max}%`,
    },
  ]

  const deviceStatusItems = [
    {
      label: 'ESP32',
      statusKey: MONITORING_DEVICE_INFO.esp32_status,
      icon: Cpu,
    },
    {
      label: 'Sensor YL-69',
      statusKey: MONITORING_DEVICE_INFO.sensor_status,
      icon: Droplets,
    },
    {
      label: 'Koneksi Wi-Fi',
      statusKey: MONITORING_DEVICE_INFO.wifi_status,
      icon: Wifi,
    },
    {
      label: 'Koneksi Supabase',
      statusKey: MONITORING_DEVICE_INFO.supabase_status,
      icon: Database,
    },
  ]

  const wateringSupportRows = [
    {
      label: 'Status Pompa',
      value: `${MONITORING_WATERING_INFO.pump_status} • DEMO`,
      icon: Power,
    },
    {
      label: 'Mode Penyiraman',
      value: `${MONITORING_WATERING_INFO.mode} • DEMO`,
      icon: Sliders,
    },
    {
      label: 'Kondisi Relay',
      value: MONITORING_WATERING_INFO.relay_state,
      icon: ToggleLeft,
    },
    {
      label: 'Penyiraman Terakhir',
      value: MONITORING_WATERING_INFO.last_watering_at,
      icon: Clock,
    },
  ]

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header halaman Monitoring */}
      <header className="flex flex-col gap-2 rounded-2xl border border-[#2D6A4F]/12 bg-white/75 px-4 py-3 shadow-[0_4px_20px_rgba(27,67,50,0.05)] sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5 md:backdrop-blur-md">
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-[#1B4332] sm:text-[26px]">
                Monitoring Sensor
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50/90 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                <FlaskConical className="h-3 w-3" />
                DEMO
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1 text-[11px] font-medium text-orange-700 sm:hidden">
              <WifiOff className="h-3 w-3" />
              {isSensorConnected ? 'Terhubung' : 'Terputus'}
            </span>
          </div>

          <p className="mt-0.5 text-xs text-[#4F6357] sm:mt-1 sm:text-sm">
            <span className="sm:hidden">
              Pembacaan detail sensor kelembapan YL-69.
            </span>
            <span className="hidden sm:inline">
              Pemantauan detail pembacaan analog sensor kelembapan tanah YL-69
              pada ESP32.
            </span>
          </p>
        </div>

        <div className="hidden shrink-0 items-center gap-2.5 sm:flex">
          <span className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50/90 px-3.5 py-2 text-xs font-medium text-orange-800">
            <WifiOff className="h-4 w-4" />
            <span>
              Sensor YL-69:{' '}
              <strong className="font-semibold">
                {isSensorConnected ? 'Terhubung' : 'Terputus'}
              </strong>
            </span>
          </span>
        </div>
      </header>

      {/* 1, 2, 3. Pengukuran Utama Sensor YL-69 */}
      <section
        aria-label="Pembacaan utama sensor YL-69"
        className="relative overflow-hidden rounded-2xl border border-[#1B4332]/20 bg-gradient-to-br from-[#1B4332] via-[#2D6A4F] to-[#4E7D63] p-4 text-white shadow-[0_14px_34px_rgba(27,67,50,0.18)] sm:p-7"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 hidden h-56 w-56 rounded-full bg-emerald-200/15 blur-2xl sm:block"
        />

        <div className="relative flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/15 text-emerald-100 sm:h-9 sm:w-9">
                <Droplets className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-white sm:text-lg">
                    Pembacaan Sensor YL-69
                  </h2>
                  <span className="rounded-md border border-amber-300/40 bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-amber-100 sm:px-2 sm:text-[11px]">
                    DEMO
                  </span>
                </div>
                <p className="hidden text-xs text-emerald-100/80 sm:block">
                  Persentase kelembapan tanah, nilai ADC mentah, dan status
                  pembacaan sensor
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-300/45 bg-orange-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-orange-100 sm:px-3 sm:py-1 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              Status Pembacaan:{' '}
              {isSensorConnected ? 'Terhubung' : 'Terputus (DEMO)'}
            </span>
          </div>

          <div className="my-1 flex flex-row items-center gap-4 sm:my-3 sm:gap-8">
            <MoistureGauge
              percentage={latestPoint.moisture}
              conditionLabel={soilMeta.label}
              colorKey={soilMeta.colorKey}
              variant="botanical"
            />

            <div className="min-w-0 flex-1 space-y-2.5 sm:space-y-3.5">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold backdrop-blur-xs sm:px-3 sm:py-1 ${heroConditionBadge}`}
                >
                  <Sprout className="h-3.5 w-3.5" />
                  {soilMeta.label}
                </span>
                <span className="hidden items-center rounded-full border border-white/25 bg-white/12 px-3 py-1 text-xs font-medium text-emerald-50 sm:inline-flex">
                  Target {MONITORING_THRESHOLDS.targetMin}%–
                  {MONITORING_THRESHOLDS.targetMax}%
                </span>
              </div>

              <p className="hidden text-sm leading-relaxed text-emerald-50/90 sm:block">
                {soilMeta.description}
              </p>

              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-2.5">
                <div className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/12 px-2.5 py-1.5 text-[11px] text-emerald-50 backdrop-blur-xs sm:rounded-xl sm:px-3 sm:py-2 sm:text-xs">
                  <Gauge className="h-3.5 w-3.5 shrink-0 text-emerald-200 sm:h-4 sm:w-4" />
                  <span className="truncate">
                    Nilai ADC:{' '}
                    <strong className="font-semibold text-white tabular-nums">
                      {latestPoint.adc}
                    </strong>
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/12 px-2.5 py-1.5 text-[11px] text-emerald-50 backdrop-blur-xs sm:rounded-xl sm:px-3 sm:py-2 sm:text-xs">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-emerald-200 sm:h-4 sm:w-4" />
                  <span className="truncate">
                    <strong className="font-semibold text-white">
                      {lastUpdatedLabel}
                    </strong>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-emerald-100/90 sm:gap-x-4 sm:text-xs">
              {CONDITION_LEGEND.map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5"
                >
                  <span
                    className={`h-2 w-2 rounded-full sm:h-2.5 sm:w-2.5 ${item.dotClass}`}
                  />
                  <span className="font-semibold text-white">{item.label}</span>
                  <span className="text-emerald-100/75">({item.range})</span>
                </span>
              ))}
            </div>

            <span className="hidden text-xs text-emerald-100/75 sm:inline">
              Menampilkan data simulasi sampai ESP32 terhubung
            </span>
          </div>
        </div>
      </section>

      {/* 4. Grafik Monitoring */}
      <MoistureChart
        data={currentSeries}
        title="Grafik Monitoring Kelembapan"
        subtitle="Perubahan kelembapan tanah berkala beserta garis batas minimum dan target"
        isDemo
        timeRanges={MONITORING_CHART_RANGES}
        selectedRange={selectedRange}
        onRangeChange={setSelectedRange}
        minThreshold={MONITORING_THRESHOLDS.min}
        targetRange={{
          min: MONITORING_THRESHOLDS.targetMin,
          max: MONITORING_THRESHOLDS.targetMax,
        }}
        headerAction={
          <button
            type="button"
            onClick={handleSimulateNewReading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2D6A4F]/20 bg-[#F2F7F3] px-2.5 py-1.5 text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#E5F0E8]"
          >
            <RefreshCw className="h-3.5 w-3.5 text-[#2D6A4F]" />
            <span>Simulasi Data Baru</span>
          </button>
        }
      />

      {/* 5 (Detail Sensor) & Kondisi Tanah */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
        <section
          aria-label="Detail pembacaan teknis sensor"
          className="rounded-2xl border border-[#2D6A4F]/12 bg-white/85 p-4 shadow-[0_4px_18px_rgba(27,67,50,0.05)] sm:p-6 md:backdrop-blur-md lg:col-span-6"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-[#1B4332] sm:text-base">
                Detail Pembacaan Sensor
              </h2>
              <p className="mt-0.5 text-xs text-[#556B5E]">
                Spesifikasi dan konfigurasi teknis sensor analog pada ESP32
              </p>
            </div>
            <span className="rounded-md border border-amber-200 bg-amber-50/90 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-amber-800">
              DEMO
            </span>
          </div>

          <dl className="mt-4 divide-y divide-[#2D6A4F]/10">
            {sensorDetailRows.map((row) => {
              const RowIcon = row.icon
              return (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <dt className="flex items-center gap-2 text-xs font-medium text-[#52685B] sm:gap-2.5 sm:text-[13px]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EDF4EE] text-[#2D6A4F]">
                      <RowIcon className="h-3.5 w-3.5" />
                    </span>
                    <span>{row.label}</span>
                  </dt>
                  <dd
                    className={`text-right text-xs font-semibold sm:text-[13px] ${
                      row.muted ? 'text-slate-500' : 'text-[#1C2E23]'
                    }`}
                  >
                    {row.value}
                  </dd>
                </div>
              )
            })}
          </dl>
        </section>

        <section
          aria-label="Panel kondisi dan batas kelembapan tanah"
          className="flex flex-col justify-between rounded-2xl border border-[#2D6A4F]/14 bg-gradient-to-br from-white/88 to-[#EAF3EC]/85 p-4 shadow-[0_6px_22px_rgba(27,67,50,0.06)] sm:p-6 md:backdrop-blur-md lg:col-span-6"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold text-[#1B4332] sm:text-base">
                    Kondisi Tanah
                  </h2>
                  <span className="rounded-md border border-amber-200 bg-amber-50/90 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-amber-800 sm:px-2 sm:text-[11px]">
                    DEMO
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#556B5E]">
                  Status kelembapan saat ini:{' '}
                  <strong className="text-[#1B4332]">{soilMeta.label}</strong>
                </p>
              </div>

              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold sm:text-xs ${
                  soilMeta.isWithinTarget
                    ? 'border-[#2D6A4F]/20 bg-[#E6F2EA] text-[#1B4332]'
                    : 'border-orange-200 bg-orange-50 text-orange-700'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {soilMeta.isWithinTarget ? 'Sesuai Target' : 'Di Luar Target'}
              </span>
            </div>

            <div className="rounded-xl border border-[#2D6A4F]/12 bg-white/85 p-3 sm:p-4">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#526058] sm:text-xs">
                <span>Posisi Kelembapan</span>
                <span className="font-semibold text-[#1B4332]">
                  {latestPoint.moisture}% ({soilMeta.label})
                </span>
              </div>

              <div className="relative mt-2.5 h-3 w-full overflow-hidden rounded-full bg-slate-100 sm:h-3.5">
                <div className="flex h-full w-full">
                  <div
                    className="h-full bg-orange-400/85"
                    style={{ width: `${MONITORING_THRESHOLDS.min}%` }}
                  />
                  <div
                    className="h-full bg-[#2D6A4F]/90"
                    style={{
                      width: `${
                        MONITORING_THRESHOLDS.max - MONITORING_THRESHOLDS.min
                      }%`,
                    }}
                  />
                  <div
                    className="h-full bg-sky-500/85"
                    style={{ width: `${100 - MONITORING_THRESHOLDS.max}%` }}
                  />
                </div>
                <div
                  className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#1B4332] shadow-sm sm:h-4 sm:w-4"
                  style={{ left: `${latestPoint.moisture}%` }}
                  aria-hidden="true"
                />
              </div>

              <div className="mt-1.5 flex justify-between text-[10px] font-medium text-[#5A6F62] sm:text-[11px]">
                <span>0% Kering</span>
                <span>Min {MONITORING_THRESHOLDS.min}%</span>
                <span>Maks {MONITORING_THRESHOLDS.max}%</span>
                <span>100% Basah</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {thresholdCards.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#2D6A4F]/12 bg-white/90 p-2.5 sm:p-3.5"
                >
                  <p className="text-[11px] font-medium text-[#5A6F62] sm:text-xs">
                    <span className="sm:hidden">{item.label}</span>
                    <span className="hidden sm:inline">{item.fullLabel}</span>
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#1B4332] tabular-nums sm:mt-1 sm:text-base">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-4 rounded-xl border border-[#2D6A4F]/12 bg-white/80 px-3.5 py-2.5 text-xs leading-relaxed text-[#42554A]">
            {soilMeta.description}
          </p>
        </section>
      </div>

      {/* 6. Status Perangkat & 7. Informasi Penyiraman (Pendukung) */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
        <section
          aria-label="Status perangkat keras dan Supabase"
          className="rounded-2xl border border-[#2D6A4F]/12 bg-white/82 p-4 shadow-[0_4px_18px_rgba(27,67,50,0.05)] sm:p-6 md:backdrop-blur-md lg:col-span-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-[#1B4332] sm:text-base">
                Status Perangkat
              </h2>
              <p className="mt-0.5 hidden text-xs text-[#556B5E] sm:block">
                Kondisi koneksi mikrokontroler, sensor, jaringan, dan database
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#5A6F62]">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#2D6A4F]" />
                Terhubung
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-orange-500" />
                Terputus
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-slate-400" />
                Belum Dikonfigurasi
              </span>
            </div>
          </div>

          <dl className="mt-4 divide-y divide-[#2D6A4F]/10">
            {deviceStatusItems.map((item) => {
              const ItemIcon = item.icon
              const meta =
                STATUS_BADGE_MAP[item.statusKey] ??
                STATUS_BADGE_MAP.unconfigured
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <dt className="flex items-center gap-2 text-xs font-medium text-[#52685B] sm:gap-2.5 sm:text-[13px]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EDF4EE] text-[#4E6355]">
                      <ItemIcon className="h-3.5 w-3.5" />
                    </span>
                    <span>{item.label}</span>
                  </dt>
                  <dd>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold sm:text-xs ${meta.className}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`}
                      />
                      {meta.label}
                    </span>
                  </dd>
                </div>
              )
            })}
          </dl>
        </section>

        <section
          aria-label="Informasi penyiraman pendukung"
          className="flex flex-col justify-between rounded-2xl border border-[#2D6A4F]/14 bg-gradient-to-b from-[#F2F8F3]/95 to-[#E5F0E8]/90 p-4 shadow-[0_4px_18px_rgba(27,67,50,0.05)] sm:p-6 lg:col-span-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-[#1B4332] sm:text-base">
                  Informasi Penyiraman
                </h2>
                <span className="rounded-md border border-amber-200 bg-amber-50/90 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-amber-800 sm:px-2 sm:text-[11px]">
                  DEMO
                </span>
              </div>
              <span className="text-[11px] font-medium text-[#52685B] sm:text-xs">
                Pendukung
              </span>
            </div>
            <p className="mt-0.5 hidden text-xs text-[#556B5E] sm:block">
              Ringkasan status pompa, mode penyiraman, dan kondisi relay
            </p>

            <dl className="mt-4 divide-y divide-[#2D6A4F]/10">
              {wateringSupportRows.map((row) => {
                const RowIcon = row.icon
                return (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <dt className="flex items-center gap-2 text-xs font-medium text-[#4F6357] sm:gap-2.5 sm:text-[13px]">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/85 text-[#2D6A4F] ring-1 ring-[#2D6A4F]/10">
                        <RowIcon className="h-3.5 w-3.5" />
                      </span>
                      <span>{row.label}</span>
                    </dt>
                    <dd className="text-right text-xs font-semibold text-[#1C2E23] sm:text-[13px]">
                      {row.value}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>

          <p className="mt-4 rounded-xl border border-[#2D6A4F]/12 bg-white/75 px-3.5 py-2.5 text-xs text-[#4F6357]">
            Penyiraman ditampilkan sebagai informasi pendukung dari pemantauan
            sensor kelembapan tanah.
          </p>
        </section>
      </div>
    </div>
  )
}

export default MonitoringPage
