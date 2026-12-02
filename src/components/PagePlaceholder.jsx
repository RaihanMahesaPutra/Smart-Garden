import { Clock } from 'lucide-react'

/**
 * Kerangka tampilan sementara untuk halaman yang belum diisi komponen lengkap.
 * Mencegah duplikasi kode antarhalaman selama tahap penyusunan struktur awal.
 */
function PagePlaceholder({ title, description, plannedFeatures }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
            <Clock className="h-3.5 w-3.5" />
            Kerangka Halaman
          </span>
          <h2 className="mt-3 text-xl font-semibold text-slate-900">{title}</h2>
          <p className="mt-1 text-sm text-slate-600">{description}</p>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-5">
        <p className="text-sm font-medium text-slate-700">
          Area konten halaman {title}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Desain lengkap dan data aktual akan ditambahkan setelah tahap kerangka
          navigasi dan integrasi Supabase selesai disiapkan.
        </p>

        {plannedFeatures && plannedFeatures.length > 0 && (
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {plannedFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-xs text-slate-600"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default PagePlaceholder
