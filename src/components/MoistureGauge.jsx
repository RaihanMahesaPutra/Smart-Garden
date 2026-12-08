const LIGHT_STYLES = {
  orange: {
    stroke: '#EA580C',
    track: '#FFEDD5',
    badge: 'border-orange-200 bg-orange-50 text-orange-700',
    dot: 'bg-orange-500',
  },
  green: {
    stroke: '#2D6A4F',
    track: '#E5EFE8',
    badge: 'border-[#C8DDD0] bg-[#ECF5EF] text-[#1B4332]',
    dot: 'bg-[#2D6A4F]',
  },
  blue: {
    stroke: '#0284C7',
    track: '#E0F2FE',
    badge: 'border-sky-200 bg-sky-50 text-sky-700',
    dot: 'bg-sky-500',
  },
}

const BOTANICAL_STYLES = {
  orange: {
    stroke: '#FB923C',
    track: 'rgba(255, 255, 255, 0.2)',
    badge: 'border-orange-300/40 bg-orange-500/20 text-orange-100',
    dot: 'bg-orange-400',
    glow: 'shadow-[0_0_26px_rgba(251,146,60,0.28)]',
  },
  green: {
    stroke: '#A7F3D0',
    track: 'rgba(255, 255, 255, 0.2)',
    badge: 'border-white/30 bg-white/15 text-white',
    dot: 'bg-emerald-300',
    glow: 'shadow-[0_0_28px_rgba(167,243,208,0.28)]',
  },
  blue: {
    stroke: '#7DD3FC',
    track: 'rgba(255, 255, 255, 0.2)',
    badge: 'border-sky-300/40 bg-sky-500/20 text-sky-100',
    dot: 'bg-sky-300',
    glow: 'shadow-[0_0_26px_rgba(125,211,252,0.28)]',
  },
}

/**
 * Circular gauge modern dengan efek ring presisi dan glow halus.
 */
function MoistureGauge({
  percentage = 0,
  conditionLabel = 'Normal',
  colorKey = 'green',
  variant = 'light',
}) {
  const isBotanical = variant === 'botanical'
  const palette = isBotanical ? BOTANICAL_STYLES : LIGHT_STYLES
  const styles = palette[colorKey] ?? palette.green
  const clamped = Math.max(0, Math.min(100, Number(percentage) || 0))

  const size = 200
  const strokeWidth = 13
  const center = size / 2
  const radius = center - strokeWidth - 6
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - clamped / 100)

  return (
    <div className="relative flex shrink-0 flex-col items-center">
      <div
        className={`relative flex h-32 w-32 items-center justify-center rounded-full sm:h-48 sm:w-48 ${
          isBotanical
            ? `bg-white/10 ring-1 ring-white/20 ${styles.glow}`
            : 'bg-[#F6FAF7]/80 ring-1 ring-[#2D6A4F]/10'
        }`}
      >
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="h-full w-full -rotate-90"
          role="img"
          aria-label={`Kelembapan tanah ${clamped} persen, kondisi ${conditionLabel}`}
        >
          {/* Ring dekoratif halus di sisi luar */}
          <circle
            cx={center}
            cy={center}
            r={radius + 9}
            fill="none"
            stroke={
              isBotanical
                ? 'rgba(255, 255, 255, 0.22)'
                : 'rgba(45, 106, 79, 0.16)'
            }
            strokeWidth="1.5"
            strokeDasharray="3 6"
          />

          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={styles.track}
            strokeWidth={strokeWidth}
          />
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={styles.stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span
            className={`text-[11px] font-medium sm:text-xs ${
              isBotanical ? 'text-emerald-100/90' : 'text-[#5F7266]'
            }`}
          >
            Kelembapan
          </span>
          <span
            className={`mt-0.5 text-3xl font-bold tracking-tight tabular-nums sm:text-5xl ${
              isBotanical
                ? 'text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.2)]'
                : 'text-[#1B4332]'
            }`}
          >
            {clamped}%
          </span>
          <span
            className={`mt-1 hidden items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold sm:mt-2 sm:inline-flex ${styles.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
            {conditionLabel}
          </span>
        </div>
      </div>
    </div>
  )
}

export default MoistureGauge
