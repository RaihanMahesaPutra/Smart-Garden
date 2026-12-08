import { BarChart3 } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

/**
 * Komponen grafik riwayat kelembapan tanah berbasis Recharts dengan panel frosted glass.
 * Mendukung pilihan rentang waktu dan indikator batas minimum/target opsional.
 */
function MoistureChart({
  data = [],
  title = 'Grafik Kelembapan Tanah',
  subtitle = 'Riwayat pembacaan sensor kelembapan tanah (%) berdasarkan waktu',
  isDemo = false,
  timeRanges = null,
  selectedRange = null,
  onRangeChange = null,
  minThreshold = null,
  targetRange = null,
  headerAction = null,
}) {
  const hasData = Array.isArray(data) && data.length > 0
  const hasThresholds =
    typeof minThreshold === 'number' ||
    (targetRange &&
      typeof targetRange.min === 'number' &&
      typeof targetRange.max === 'number')

  return (
    <section className="flex flex-col rounded-2xl border border-[#2D6A4F]/12 bg-white/85 p-4 shadow-[0_6px_24px_rgba(27,67,50,0.06)] transition-shadow duration-300 sm:p-6 md:backdrop-blur-md md:hover:shadow-[0_10px_28px_rgba(27,67,50,0.09)]">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-semibold tracking-tight text-[#1B4332] sm:text-lg">
              {title}
            </h2>
            {isDemo && (
              <span className="rounded-md border border-amber-200 bg-amber-50/90 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-amber-800">
                DEMO
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs leading-relaxed text-[#5A6F62] sm:mt-1 sm:text-[13px]">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {headerAction}

          {Array.isArray(timeRanges) && timeRanges.length > 0 && onRangeChange ? (
            <div
              className="inline-flex rounded-xl border border-[#2D6A4F]/15 bg-[#EEF5EF] p-1"
              role="group"
              aria-label="Pilihan rentang waktu grafik"
            >
              {timeRanges.map((range) => {
                const isActive = range.id === selectedRange
                return (
                  <button
                    key={range.id}
                    type="button"
                    onClick={() => onRangeChange(range.id)}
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
          ) : (
            <span className="inline-flex w-fit items-center rounded-full border border-[#2D6A4F]/15 bg-[#F2F7F3] px-3 py-1 text-xs font-medium text-[#4F6357]">
              {hasData ? `${data.length} titik data` : 'Belum ada data'}
            </span>
          )}
        </div>
      </div>

      {hasThresholds && (
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#52685B]">
          {typeof minThreshold === 'number' && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 border-t-2 border-dashed border-orange-500" />
              Batas Minimum ({minThreshold}%)
            </span>
          )}
          {targetRange && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-4 rounded-xs border border-[#2D6A4F]/25 bg-[#2D6A4F]/15" />
              Rentang Target ({targetRange.min}%–{targetRange.max}%)
            </span>
          )}
        </div>
      )}

      <div className="relative mt-4 h-48 w-full rounded-xl bg-[#F9FCF9]/70 p-1.5 sm:mt-5 sm:h-72 sm:p-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="moistureFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2D6A4F" stopOpacity={0.32} />
                <stop offset="60%" stopColor="#6B9080" stopOpacity={0.12} />
                <stop offset="100%" stopColor="#84A98C" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#DCE8DF"
            />
            {targetRange && (
              <ReferenceArea
                y1={targetRange.min}
                y2={targetRange.max}
                fill="#2D6A4F"
                fillOpacity={0.07}
              />
            )}
            {typeof minThreshold === 'number' && (
              <ReferenceLine
                y={minThreshold}
                stroke="#EA580C"
                strokeDasharray="4 4"
                strokeWidth={1.5}
              />
            )}
            {targetRange && typeof targetRange.max === 'number' && (
              <ReferenceLine
                y={targetRange.max}
                stroke="#2D6A4F"
                strokeDasharray="4 4"
                strokeWidth={1.25}
              />
            )}
            <XAxis
              dataKey="time"
              tick={{ fontSize: 11, fill: '#5A6F62' }}
              axisLine={{ stroke: '#CFE0D4' }}
              tickLine={false}
              dy={5}
            />
            <YAxis
              domain={[0, 100]}
              unit="%"
              tick={{ fontSize: 11, fill: '#5A6F62' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              labelFormatter={(label) => `Waktu: ${label}`}
              formatter={(value) => [`${value}%`, 'Kelembapan Tanah']}
              contentStyle={{
                borderRadius: '0.75rem',
                borderColor: 'rgba(45, 106, 79, 0.2)',
                backgroundColor: 'rgba(255, 255, 255, 0.96)',
                boxShadow: '0 8px 20px rgba(27, 67, 50, 0.10)',
                fontSize: '0.75rem',
                color: '#1B4332',
              }}
            />
            <Area
              type="monotone"
              dataKey="moisture"
              stroke="#2D6A4F"
              strokeWidth={2.5}
              fill="url(#moistureFill)"
              dot={{ r: 3, fill: '#2D6A4F', stroke: '#ffffff', strokeWidth: 1.5 }}
              activeDot={{
                r: 5.5,
                fill: '#1B4332',
                stroke: '#D8F3DC',
                strokeWidth: 3,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>

        {!hasData && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-white/85 px-4 text-center backdrop-blur-[1px]">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E7F0EA] text-[#1B4332]">
              <BarChart3 className="h-5 w-5" />
            </div>
            <p className="mt-3 text-sm font-semibold text-[#1B4332]">
              Belum ada data riwayat kelembapan
            </p>
            <p className="mt-1 max-w-sm text-xs text-[#5F7266]">
              Grafik akan menampilkan perubahan kelembapan tanah secara bertahap
              setelah database Supabase dan ESP32 terhubung.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default MoistureChart
