const TONE_STYLES = {
  neutral: {
    iconWrap: 'bg-slate-100 text-slate-600',
    badge: 'border-slate-200 bg-slate-100 text-slate-600',
    dot: 'bg-slate-400',
  },
  success: {
    iconWrap: 'bg-emerald-50 text-emerald-700',
    badge: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    dot: 'bg-emerald-500',
  },
  warning: {
    iconWrap: 'bg-amber-50 text-amber-700',
    badge: 'border-amber-200 bg-amber-50 text-amber-700',
    dot: 'bg-amber-500',
  },
  danger: {
    iconWrap: 'bg-rose-50 text-rose-700',
    badge: 'border-rose-200 bg-rose-50 text-rose-700',
    dot: 'bg-rose-500',
  },
}

/**
 * Kartu ringkasan metrik/status yang dapat digunakan ulang di Dashboard dan Monitoring.
 */
function StatCard({
  title,
  value,
  subtitle,
  badgeText,
  tone = 'neutral',
  icon: Icon,
}) {
  const styles = TONE_STYLES[tone] ?? TONE_STYLES.neutral

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
        </div>

        {Icon && (
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${styles.iconWrap}`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <p className="text-xs text-slate-500">{subtitle}</p>

        {badgeText && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles.badge}`}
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
