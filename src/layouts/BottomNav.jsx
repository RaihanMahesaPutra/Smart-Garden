import { Home } from 'lucide-react'

/**
 * Navigasi bawah khusus tampilan mobile dengan efek frosted glass lembut.
 */
function BottomNav({ items, activePageId, onSelectPage }) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 px-3 pb-3 md:hidden"
      aria-label="Navigasi utama mobile"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 items-stretch gap-1 rounded-2xl border border-[#2D6A4F]/15 bg-white/88 p-1.5 shadow-[0_8px_28px_rgba(27,67,50,0.12)] backdrop-blur-md">
        {items.map((item) => {
          const Icon = item.icon ?? Home
          const isActive = item.id === activePageId

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectPage(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-center transition-all ${
                isActive
                  ? 'text-[#1B4332]'
                  : 'text-[#5F7367] hover:text-[#1B4332]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-0.5 w-6 rounded-full bg-[#2D6A4F]"
                />
              )}
              <span
                className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
                  isActive ? 'bg-[#E5F0E9] text-[#1B4332]' : 'bg-transparent'
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span
                className={`text-[10px] leading-[1.15] ${
                  isActive ? 'font-semibold text-[#1B4332]' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default BottomNav
