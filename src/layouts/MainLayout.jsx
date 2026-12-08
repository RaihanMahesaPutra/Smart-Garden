import BottomNav from './BottomNav'
import Navbar from './Navbar'

/**
 * Kerangka layout utama Smart Plant Care.
 * Dilengkapi lapisan cahaya lembut dan tekstur botani tipis pada layar desktop,
 * sambil menjaga tampilan mobile tetap ringan dan responsif.
 */
function MainLayout({ navItems, activePage, onSelectPage, children }) {
  return (
    <div className="relative min-h-screen text-[#1C2E23]">
      {/* Lapisan dekorasi cahaya dan tekstur botani halus (khusus desktop agar mobile tetap ringan) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="hidden md:block absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#74A88B]/20 blur-3xl" />
        <div className="hidden md:block absolute top-10 right-10 h-80 w-80 rounded-full bg-amber-100/45 blur-3xl" />
        <div className="hidden md:block absolute -bottom-28 right-1/4 h-96 w-96 rounded-full bg-[#2D6A4F]/12 blur-3xl" />
        <div
          className="hidden md:block absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'radial-gradient(#1B4332 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <Navbar
        items={navItems}
        activePageId={activePage.id}
        onSelectPage={onSelectPage}
      />

      <main className="pb-28 md:pb-10">
        <div className="mx-auto max-w-7xl px-3.5 py-3.5 sm:px-6 sm:py-6 lg:px-8">
          {children}
        </div>
      </main>

      <BottomNav
        items={navItems}
        activePageId={activePage.id}
        onSelectPage={onSelectPage}
      />
    </div>
  )
}

export default MainLayout
