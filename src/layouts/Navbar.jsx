import { Home, Sprout } from 'lucide-react'

/**
 * Navigasi atas responsif dengan efek frosted botanical glass.
 */
function Navbar({ items, activePageId, onSelectPage }) {
  return (
    <header className="sticky top-0 z-20 border-b border-[#2D6A4F]/12 bg-white/75 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 md:h-16 lg:px-8">
        <button
          type="button"
          onClick={() => onSelectPage('dashboard')}
          className="flex shrink-0 items-center gap-2.5 text-left"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#1B4332] to-[#2D6A4F] text-white shadow-xs md:h-9 md:w-9">
            <Sprout className="h-4 w-4 md:h-5 md:w-5" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight text-[#1B4332]">
              Smart Plant Care
            </p>
            <p className="hidden text-[11px] font-medium text-[#5A7D6A] sm:block">
              Botanical IoT System
            </p>
          </div>
        </button>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Navigasi utama desktop"
        >
          {items.map((item) => {
            const Icon = item.icon ?? Home
            const isActive = item.id === activePageId

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                  isActive
                    ? 'border border-[#2D6A4F]/15 bg-[#E6F1EA]/90 font-semibold text-[#1B4332] shadow-[0_1px_4px_rgba(27,67,50,0.06)]'
                    : 'border border-transparent text-[#4F6357] hover:bg-[#EDF5EF]/80 hover:text-[#1B4332]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-[#2D6A4F]' : 'text-[#6F8779]'
                  }`}
                />
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="shrink-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2D6A4F]/15 bg-[#F2F7F3]/85 px-2.5 py-1 text-[11px] font-medium text-[#4F6357] sm:gap-2 sm:px-3">
            <span className="h-2 w-2 rounded-full bg-slate-400" />
            <span className="hidden sm:inline">ESP32:</span> Belum Terhubung
          </span>
        </div>
      </div>
    </header>
  )
}

export default Navbar
