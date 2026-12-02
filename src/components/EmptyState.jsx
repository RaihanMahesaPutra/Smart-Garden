import { Inbox } from 'lucide-react'

/**
 * Komponen tampilan kosong (empty state) yang dapat digunakan ulang
 * ketika data dari database belum tersedia atau hasil filter kosong.
 */
function EmptyState({ icon: Icon = Inbox, title, description, hint }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-sm font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 max-w-md text-xs text-slate-500">{description}</p>
      {hint && (
        <span className="mt-3 inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-600">
          {hint}
        </span>
      )}
    </div>
  )
}

export default EmptyState
