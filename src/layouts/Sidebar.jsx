import {
  Activity,
  Droplets,
  History,
  LayoutDashboard,
  Settings,
  Sprout,
  X,
} from 'lucide-react'

const MENU_ICONS = {
  dashboard: LayoutDashboard,
  monitoring: Activity,
  'sensor-history': History,
  'watering-history': Droplets,
  settings: Settings,
}

/**
 * Sidebar navigasi utama aplikasi.
 * Responsif: tampil tetap di layar besar dan menjadi drawer di layar kecil.
 */
function Sidebar({ items, activePageId, onSelectPage, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Navigasi utama"
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <Sprout className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold tracking-tight text-slate-900">
                Smart Plant Care
              </p>
              <p className="text-xs text-slate-500">Sistem IoT ESP32</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700 lg:hidden"
            aria-label="Tutup menu navigasi"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Menu Utama
          </p>

          {items.map((item) => {
            const Icon = MENU_ICONS[item.id] ?? LayoutDashboard
            const isActive = item.id === activePageId

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPage(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                  isActive
                    ? 'border border-emerald-200 bg-emerald-50 font-semibold text-emerald-700'
                    : 'border border-transparent font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-emerald-600' : 'text-slate-400'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="border-t border-slate-200 p-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-slate-400" />
              <span className="text-xs font-semibold text-slate-700">
                Menunggu Integrasi
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Database Supabase dan perangkat ESP32 belum terhubung.
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
