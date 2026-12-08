const TONE_STYLES = {
  neutral: {
    iconWrap: 'bg-[#E9F1EB] text-[#4E6355] ring-1 ring-[#2D6A4F]/10',
    badge: 'border-[#2D6A4F]/15 bg-[#F4F8F5] text-[#4E6355]',
    dot: 'bg-slate-400',
  },
  success: {
    iconWrap: 'bg-[#DFEDE3] text-[#1B4332] ring-1 ring-[#2D6A4F]/15',
    badge: 'border-[#2D6A4F]/20 bg-[#EAF4ED] text-[#1B4332]',
    dot: 'bg-[#2D6A4F]',
  },
  warning: {
    iconWrap: 'bg-amber-50 text-amber-800 ring-1 ring-amber-500/20',
    badge: 'border-amber-200 bg-amber-50 text-amber-800',
    dot: 'bg-amber-500',
  },
  danger: {
    iconWrap: 'bg-rose-50 text-rose-700 ring-1 ring-rose-500/20',
    badge: 'border-rose-200 bg-rose-50 text-rose-700',
    dot: 'bg-rose-500',
  },
}

/**
 * Kartu statistik/ringkasan dengan nuansa sage glass lembut dan ikon lingkaran.
 */
function StatCard({
  title,
  value,
  subtitle,
  badgeText,
  tone = 'neutral',
  icon: Icon,
  isDemo = false,
  emphasizeValue = false,
  compactOnMobile = false,
}) {
  const styles = TONE_STYLES[tone] ?? TONE_STYLES.neutral

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border border-[#2D6A4F]/12 bg-gradient-to-br from-white/92 to-[#EFF6F0]/88 shadow-[0_4px_16px_rgba(27,67,50,0.05)] transition-all duration-200 md:backdrop-blur-sm md:hover:-translate-y-0.5 md:hover:border-[#2D6A4F]/25 md:hover:shadow-[0_8px_22px_rgba(27,67,50,0.09)] ${
        compactOnMobile ? 'p-3.5 sm:p-5' : 'p-5'
      }`}
    >
      <div className="flex items-start justify-between gap-2.5 sm:gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <p className="text-xs font-semibold tracking-wide text-[#52685B]">
              {title}
            </p>
            {isDemo && (
              <span
                className={`rounded-md border border-amber-200 bg-amber-50/90 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-amber-800 sm:text-[11px] ${
                  compactOnMobile ? 'hidden sm:inline-block' : ''
                }`}
              >
                DEMO
              </span>
            )}
          </div>
          <p
            className={`truncate font-bold tracking-tight text-[#1B4332] tabular-nums ${
              compactOnMobile ? 'mt-1.5 sm:mt-2.5' : 'mt-2.5'
            } ${
              emphasizeValue
                ? compactOnMobile
                  ? 'text-2xl leading-none sm:text-[32px]'
                  : 'text-3xl leading-none sm:text-[32px]'
                : 'text-xl leading-tight sm:text-2xl'
            }`}
          >
            {value}
          </p>
        </div>

        {Icon && (
          <div
            className={`flex shrink-0 items-center justify-center rounded-full ${styles.iconWrap} ${
              compactOnMobile ? 'h-8 w-8 sm:h-10 sm:w-10' : 'h-10 w-10'
            }`}
          >
            <Icon
              className={compactOnMobile ? 'h-4 w-4 sm:h-5 sm:w-5' : 'h-5 w-5'}
            />
          </div>
        )}
      </div>

      <div
        className={`flex flex-wrap items-center justify-between gap-2 border-t border-[#2D6A4F]/10 ${
          compactOnMobile
            ? 'mt-2.5 pt-2 sm:mt-4 sm:pt-3.5'
            : 'mt-4 pt-3.5'
        }`}
      >
        <p className="text-[11px] leading-snug text-[#5A6F62] sm:text-xs sm:leading-relaxed">
          {subtitle}
        </p>

        {badgeText && (
          <span
            className={`items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles.badge} ${
              compactOnMobile ? 'hidden sm:inline-flex' : 'inline-flex'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
            {badgeText}
          </span>
        )}
      </div>
    </article>
  )
}

export default StatCard
