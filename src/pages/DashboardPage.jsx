import { useState } from 'react'
import {
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  Droplets,
  FlaskConical,
  Gauge,
  Hash,
  Leaf,
  Power,
  Sprout,
  ToggleRight,
  TrendingDown,
  TrendingUp,
  WifiOff,
} from 'lucide-react'
import healthyPlantImg from '../assets/healthy-plant.jpg'
import heroPlantImg from '../assets/hero-plant.jpg'
import iotWateringImg from '../assets/iot-watering-pot.svg'
import MoistureChart from '../components/MoistureChart'
import MoistureGauge from '../components/MoistureGauge'
import StatCard from '../components/StatCard'
import WateringPanel from '../components/WateringPanel'
import {
  computeMoistureStats,
  DEMO_CHART_RANGES,
  DEMO_CURRENT_READING,
  DEMO_DEVICE,
  DEMO_SENSOR_HISTORY,
  DEMO_SETTINGS,
  DEMO_WATERING_SUMMARY,
  getSoilConditionMeta,
} from '../services/dashboardDemoData'

const HERO_CONDITION_BADGES = {
  orange: 'border-orange-300/45 bg-orange-500/20 text-orange-100',
  green: 'border-white/30 bg-white/18 text-white',
  blue: 'border-sky-300/45 bg-sky-500/20 text-sky-100',
}

const DEVICE_STATUS_BADGES = {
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
    range: `<${DEMO_SETTINGS.min_threshold}%`,
    dotClass: 'bg-orange-400',
  },
  {
    label: 'Cukup Lembap',
    range: `${DEMO_SETTINGS.min_threshold}–${DEMO_SETTINGS.max_threshold}%`,
    dotClass: 'bg-emerald-300',
  },
  {
    label: 'Basah',
    range: `>${DEMO_SETTINGS.max_threshold}%`,
    dotClass: 'bg-sky-400',
  },
]

function DashboardPage() {
  const [selectedRange, setSelectedRange] = useState('24h')

  const chartData = DEMO_SENSOR_HISTORY[selectedRange] ?? []
  const stats = computeMoistureStats(chartData)
  const activeRangeLabel =
    DEMO_CHART_RANGES.find((item) => item.id === selectedRange)?.label ??
    '24 Jam'

  const moistureValue = DEMO_CURRENT_READING.moisture_percent
  const soilMeta = getSoilConditionMeta(moistureValue)
  const heroConditionBadge =
    HERO_CONDITION_BADGES[soilMeta.colorKey] ?? HERO_CONDITION_BADGES.green

  const isEspConnected = DEMO_DEVICE.esp32_status === 'connected'
  const isSensorConnected = DEMO_DEVICE.sensor_status === 'connected'

  const statCards = [
    {
      id: 'avg-moisture',
      title: 'Rata-Rata',
      value: stats.average,
      subtitle: `Rentang ${activeRangeLabel}`,
      badgeText: 'Dihitung dari data',
      tone: 'success',
      icon: Gauge,
    },
    {
      id: 'max-moisture',
      title: 'Tertinggi',
      value: stats.max,
      subtitle: `Puncak ${activeRangeLabel}`,
      badgeText: 'Maksimum',
      tone: 'success',
      icon: TrendingUp,
    },
    {
      id: 'min-moisture',
      title: 'Terendah',
      value: stats.min,
      subtitle: `Minimum ${activeRangeLabel}`,
      badgeText: 'Minimum',
      tone: 'neutral',
      icon: TrendingDown,
    },
    {
      id: 'count-moisture',
      title: 'Jumlah Data',
      value: stats.count,
      subtitle: `Titik ukur (${activeRangeLabel})`,
      badgeText: 'Tersedia',
      tone: 'neutral',
      icon: Hash,
    },
  ]

  const thresholdCards = [
    {
      label: 'Batas Min',
      fullLabel: 'Batas Minimum',
      value: `${DEMO_SETTINGS.min_threshold}%`,
      note: 'Pemicu siram',
    },
    {
      label: 'Target',
      fullLabel: 'Target Kelembapan',
      value: `${DEMO_SETTINGS.target_min}–${DEMO_SETTINGS.target_max}%`,
      note: 'Rentang ideal',
    },
    {
      label: 'Batas Maks',
      fullLabel: 'Batas Maksimum',
      value: `${DEMO_SETTINGS.max_threshold}%`,
      note: 'Batas atas',
    },
  ]

  const deviceItems = [
    {
      label: 'ESP32',
      statusKey: DEMO_DEVICE.esp32_status,
      icon: Cpu,
    },
    {
      label: `Sensor ${DEMO_DEVICE.sensor_model}`,
      statusKey: DEMO_DEVICE.sensor_status,
      icon: Droplets,
    },
    {
      label: 'Relay',
      statusKey: DEMO_DEVICE.relay_status,
      icon: ToggleRight,
    },
    {
      label: 'Pompa Air',
      statusKey: DEMO_DEVICE.pump_hardware_status,
      icon: Power,
    },
    {
      label: 'Koneksi Supabase',
      statusKey: DEMO_DEVICE.supabase_status,
      icon: Database,
    },
  ]

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <header className="flex flex-col gap-2 rounded-2xl border border-[#2D6A4F]/12 bg-white/75 px-4 py-3 shadow-[0_4px_20px_rgba(27,67,50,0.05)] sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5 md:backdrop-blur-md">
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-[#1B4332] sm:text-[26px]">
                Dashboard
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50/90 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                <FlaskConical className="h-3 w-3" />
                DEMO
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1 text-[11px] font-medium text-orange-700 sm:hidden">
              <WifiOff className="h-3 w-3" />
              {isEspConnected ? 'Terhubung' : 'Terputus'}
            </span>
          </div>

          <p className="mt-0.5 text-xs text-[#4F6357] sm:mt-1 sm:text-sm">
            <span className="sm:hidden">
              Pemantauan kelembapan tanah sensor YL-69.
            </span>
            <span className="hidden sm:inline">
              Pemantauan kelembapan tanah berbasis sensor YL-69 dan kontrol
              penyiraman tanaman.
            </span>
          </p>
        </div>

        <div className="hidden shrink-0 items-center gap-2.5 sm:flex">
          <span
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium ${
              isEspConnected
                ? 'border-[#2D6A4F]/20 bg-[#E6F2EA] text-[#1B4332]'
                : 'border-orange-200 bg-orange-50/90 text-orange-800'
            }`}
          >
            <WifiOff className="h-4 w-4" />
            <span>
              ESP32:{' '}
              <strong className="font-semibold">
                {isEspConnected ? 'Terhubung' : 'Terputus'}
              </strong>
            </span>
          </span>
        </div>
      </header>

      {/* 1 & 2. Fokus Utama: Kelembapan Tanah, Nilai ADC YL-69, Waktu Baca, Status Sensor */}
      <section
        aria-label="Pengukuran kelembapan tanah utama"
        className="relative overflow-hidden rounded-2xl border border-[#1B4332]/20 bg-gradient-to-br from-[#1B4332] via-[#2D6A4F] to-[#4E7D63] text-white shadow-[0_14px_34px_rgba(27,67,50,0.18)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -left-16 hidden h-56 w-56 rounded-full bg-emerald-200/15 blur-2xl sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-1/3 -bottom-20 hidden h-64 w-64 rounded-full bg-amber-100/10 blur-2xl md:block"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 220 180"
          fill="none"
          className="pointer-events-none absolute right-2 bottom-2 hidden h-44 w-52 text-emerald-100 opacity-[0.12] sm:block lg:right-[34%]"
        >
          <path
            d="M196 20C132 24 84 68 68 152C136 140 184 92 196 20Z"
            stroke="currentColor"
            strokeWidth="2.5"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <path
            d="M68 152C108 112 146 72 194 22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between p-4 sm:p-7 lg:col-span-8">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/15 text-emerald-100 sm:h-9 sm:w-9">
                  <Droplets className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm font-bold text-white sm:text-lg">
                      Kelembapan Tanah
                    </h2>
                    <span className="rounded-md border border-amber-300/40 bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-amber-100 sm:px-2 sm:text-[11px]">
                      DEMO
                    </span>
                  </div>
                  <p className="hidden text-xs text-emerald-100/80 sm:block">
                    Sensor {DEMO_DEVICE.sensor_model} • Rentang pengukuran 0–100%
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold sm:px-3 sm:py-1 sm:text-xs ${
                    isSensorConnected
                      ? 'border-emerald-300/40 bg-emerald-400/20 text-emerald-50'
                      : 'border-orange-300/45 bg-orange-500/20 text-orange-100'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isSensorConnected ? 'bg-emerald-300' : 'bg-orange-400'
                    }`}
                  />
                  Sensor {DEMO_DEVICE.sensor_model}:{' '}
                  {isSensorConnected ? 'Terhubung' : 'Terputus'}
                </span>

                <img
                  src={heroPlantImg}
                  alt="Foto tanaman hias dalam pot"
                  className="hidden h-10 w-10 rounded-xl border border-white/30 object-cover object-right shadow-xs sm:block lg:hidden"
                />
              </div>
            </div>

            <div className="my-3.5 flex flex-row items-center gap-4 sm:my-6 sm:gap-8">
              <MoistureGauge
                percentage={moistureValue}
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
                    Target {DEMO_SETTINGS.target_min}%–{DEMO_SETTINGS.target_max}
                    %
                  </span>
                </div>

                <p className="hidden text-sm leading-relaxed text-emerald-50/90 sm:block">
                  {DEMO_CURRENT_READING.condition_description}
                </p>

                {/* Nilai ADC YL-69 & Waktu Pembacaan (Prioritas #2 di mobile) */}
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-2.5">
                  <div className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/12 px-2.5 py-1.5 text-[11px] text-emerald-50 backdrop-blur-xs sm:rounded-xl sm:px-3 sm:py-2 sm:text-xs">
                    <Cpu className="h-3.5 w-3.5 shrink-0 text-emerald-200 sm:h-4 sm:w-4" />
                    <span className="truncate">
                      ADC YL-69:{' '}
                      <strong className="font-semibold text-white tabular-nums">
                        {DEMO_CURRENT_READING.adc_value}
                      </strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/12 px-2.5 py-1.5 text-[11px] text-emerald-50 backdrop-blur-xs sm:rounded-xl sm:px-3 sm:py-2 sm:text-xs">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-emerald-200 sm:h-4 sm:w-4" />
                    <span className="truncate">
                      <strong className="font-semibold text-white">
                        {DEMO_CURRENT_READING.measured_at}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 sm:pt-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-emerald-100/90 sm:gap-x-4 sm:text-xs">
                {CONDITION_LEGEND.map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-1.5"
                  >
                    <span
                      className={`h-2 w-2 rounded-full sm:h-2.5 sm:w-2.5 ${item.dotClass}`}
                    />
                    <span className="font-semibold text-white">
                      {item.label}
                    </span>
                    <span className="text-emerald-100/75">({item.range})</span>
                  </span>
                ))}
              </div>

              <span className="hidden text-xs text-emerald-100/75 sm:inline">
                Data simulasi hingga sensor YL-69 terhubung
              </span>
            </div>
          </div>

          <div className="relative hidden overflow-hidden border-l border-white/15 bg-[#1B4332]/30 lg:col-span-4 lg:block lg:min-h-[280px]">
            <img
              src={heroPlantImg}
              alt="Tanaman hias di dalam pot keramik putih dengan pencahayaan alami"
              className="h-full w-full object-cover object-right"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2D6A4F]/35 via-transparent to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B4332]/65 via-transparent to-transparent p-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/88 px-3 py-1 text-xs font-medium text-[#1B4332] backdrop-blur-xs">
                <Leaf className="h-3.5 w-3.5 text-[#2D6A4F]" />
                Tanaman Uji • Mode Demo
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 (Mobile Priority) / 2 (Desktop). Grafik Kelembapan */}
      <MoistureChart
        data={chartData}
        title="Grafik Kelembapan Tanah"
        subtitle="Perubahan persentase kelembapan tanah berdasarkan waktu"
        isDemo
        timeRanges={DEMO_CHART_RANGES}
        selectedRange={selectedRange}
        onRangeChange={setSelectedRange}
      />

      {/* 4 (Mobile Priority) / 3 (Desktop). Statistik Pengukuran */}
      <section aria-label="Statistik pengukuran kelembapan" className="space-y-2.5 sm:space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-[#1B4332] sm:text-lg">
            Statistik Pengukuran ({activeRangeLabel})
          </h2>
          <span className="rounded-md border border-amber-200 bg-amber-50/90 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-amber-800">
            DEMO
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 xl:grid-cols-4">
          {statCards.map((card) => (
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

      {/* 4. Informasi Kondisi Tanah */}
      <section
        aria-label="Informasi kondisi tanah dan batas kelembapan"
        className="overflow-hidden rounded-2xl border border-[#2D6A4F]/14 bg-gradient-to-br from-white/88 to-[#EAF3EC]/85 shadow-[0_6px_22px_rgba(27,67,50,0.06)] transition-shadow duration-300 md:backdrop-blur-md md:hover:shadow-[0_10px_28px_rgba(27,67,50,0.09)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative h-28 w-full overflow-hidden bg-[#E5EFE7] sm:h-52 lg:col-span-4 lg:h-auto">
            <img
              src={healthyPlantImg}
              alt="Foto tanaman sehat dengan daun segar dan media tanam lembap"
              className="h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B4332]/60 via-transparent to-transparent p-3 sm:p-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-[#1B4332] backdrop-blur-xs sm:px-3 sm:py-1 sm:text-xs">
                <Sprout className="h-3.5 w-3.5 text-[#2D6A4F]" />
                {soilMeta.label} • DEMO
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between p-4 sm:p-6 lg:col-span-8">
            <div className="space-y-4 sm:space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-semibold text-[#1B4332] sm:text-lg">
                      Informasi Kondisi Tanah
                    </h2>
                    <span className="rounded-md border border-amber-200 bg-amber-50/90 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-amber-800 sm:px-2 sm:text-[11px]">
                      DEMO
                    </span>
                  </div>
                  <p className="mt-0.5 hidden text-xs text-[#556B5E] sm:block sm:text-[13px]">
                    Kondisi tanah saat ini:{' '}
                    <strong className="text-[#1B4332]">{soilMeta.label}</strong>{' '}
                    ({moistureValue}%).
                  </p>
                </div>

                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold sm:gap-1.5 sm:px-3 sm:py-1 sm:text-xs ${
                    soilMeta.isWithinTarget
                      ? 'border-[#2D6A4F]/20 bg-[#E6F2EA] text-[#1B4332]'
                      : 'border-orange-200 bg-orange-50 text-orange-700'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {soilMeta.isWithinTarget
                    ? 'Dalam Rentang Target'
                    : 'Di Luar Target'}
                </span>
              </div>

              <div className="rounded-xl border border-[#2D6A4F]/12 bg-white/85 p-3 shadow-[0_1px_4px_rgba(27,67,50,0.03)] sm:p-4">
                <div className="flex items-center justify-between text-[11px] font-medium text-[#526058] sm:text-xs">
                  <span>Kondisi Saat Ini</span>
                  <span className="font-semibold text-[#1B4332]">
                    {moistureValue}% ({soilMeta.label})
                  </span>
                </div>

                <div className="relative mt-2.5 h-3 w-full overflow-hidden rounded-full bg-slate-100 sm:mt-3 sm:h-3.5">
                  <div className="flex h-full w-full">
                    <div
                      className="h-full bg-orange-400/85"
                      style={{ width: `${DEMO_SETTINGS.min_threshold}%` }}
                      title="Zona Kering"
                    />
                    <div
                      className="h-full bg-[#2D6A4F]/90"
                      style={{
                        width: `${
                          DEMO_SETTINGS.max_threshold -
                          DEMO_SETTINGS.min_threshold
                        }%`,
                      }}
                      title="Zona Cukup Lembap (Target)"
                    />
                    <div
                      className="h-full bg-sky-500/85"
                      style={{ width: `${100 - DEMO_SETTINGS.max_threshold}%` }}
                      title="Zona Basah"
                    />
                  </div>
                  <div
                    className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#1B4332] shadow-sm sm:h-4 sm:w-4"
                    style={{ left: `${moistureValue}%` }}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-1.5 flex justify-between text-[10px] font-medium text-[#5A6F62] sm:mt-2 sm:text-[11px]">
                  <span>0% Kering</span>
                  <span>Min {DEMO_SETTINGS.min_threshold}%</span>
                  <span>Maks {DEMO_SETTINGS.max_threshold}%</span>
                  <span>100% Basah</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {thresholdCards.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#2D6A4F]/12 bg-white/90 p-2.5 shadow-[0_1px_4px_rgba(27,67,50,0.03)] sm:p-3.5"
                  >
                    <p className="text-[11px] font-medium text-[#5A6F62] sm:text-xs">
                      <span className="sm:hidden">{item.label}</span>
                      <span className="hidden sm:inline">{item.fullLabel}</span>
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#1B4332] tabular-nums sm:mt-1 sm:text-lg">
                      {item.value}
                    </p>
                    <p className="mt-0.5 hidden text-xs text-[#64746B] sm:block">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-3 rounded-xl border border-[#2D6A4F]/12 bg-white/80 px-3 py-2.5 text-xs leading-relaxed text-[#42554A] sm:mt-4 sm:px-4 sm:py-3">
              <strong className="font-semibold text-[#1B4332]">
                Evaluasi Target:
              </strong>{' '}
              {soilMeta.targetNote}
            </p>
          </div>
        </div>
      </section>

      {/* 5. Penyiraman (Fitur Pendukung) & 6. Status Perangkat */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
        <WateringPanel
          summary={DEMO_WATERING_SUMMARY}
          maxDurationSeconds={DEMO_SETTINGS.max_pump_duration_seconds}
          minThreshold={DEMO_SETTINGS.min_threshold}
          isDeviceConnected={isEspConnected}
        />

        <section
          aria-label="Status perangkat keras dan database"
          className="flex flex-col justify-between rounded-2xl border border-[#2D6A4F]/12 bg-white/82 p-4 shadow-[0_4px_18px_rgba(27,67,50,0.05)] transition-shadow duration-300 sm:p-6 md:backdrop-blur-md md:hover:shadow-[0_8px_24px_rgba(27,67,50,0.08)] lg:col-span-6"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-[#1B4332] sm:text-base">
                  Status Perangkat
                </h2>
                <p className="mt-0.5 hidden text-xs text-[#556B5E] sm:block">
                  Koneksi perangkat keras IoT dan layanan database Supabase
                </p>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-[#5A6F62]">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#2D6A4F]" />
                  Terhubung
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-orange-500" />
                  Terputus
                </span>
                <span className="hidden items-center gap-1 sm:inline-flex">
                  <span className="h-2 w-2 rounded-full bg-slate-400" />
                  Belum Dikonfigurasi
                </span>
              </div>
            </div>

            <div className="mt-4 hidden overflow-hidden rounded-xl border border-[#2D6A4F]/12 bg-[#F4F8F5] sm:block">
              <img
                src={iotWateringImg}
                alt="Ilustrasi pot tanaman, sensor YL-69, modul ESP32, relay, dan pompa penyiraman"
                className="mx-auto max-h-32 w-full object-contain"
              />
            </div>

            <dl className="mt-3 divide-y divide-[#2D6A4F]/10 sm:mt-4">
              {deviceItems.map((item) => {
                const ItemIcon = item.icon
                const statusMeta =
                  DEVICE_STATUS_BADGES[item.statusKey] ??
                  DEVICE_STATUS_BADGES.unconfigured

                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0 sm:py-2.5"
                  >
                    <dt className="flex items-center gap-2 text-xs font-medium text-[#52685B] sm:gap-2.5 sm:text-[13px]">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EDF4EE] text-[#4E6355] sm:h-7 sm:w-7">
                        <ItemIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </span>
                      <span>{item.label}</span>
                    </dt>
                    <dd>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold sm:text-xs ${statusMeta.className}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`}
                        />
                        {statusMeta.label}
                      </span>
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>
        </section>
      </div>
    </div>
  )
}

export default DashboardPage
