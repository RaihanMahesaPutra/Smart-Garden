import { useState } from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

/**
 * Kerangka layout utama Smart Plant Care.
 * Menggabungkan Sidebar, Navbar, dan area konten utama untuk setiap halaman.
 */
function MainLayout({ navItems, activePage, onSelectPage, children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const handleSelectPage = (pageId) => {
    onSelectPage(pageId)
    setIsSidebarOpen(false)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        items={navItems}
        activePageId={activePage.id}
        onSelectPage={handleSelectPage}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex min-h-screen flex-col lg:pl-64">
        <Navbar
          title={activePage.label}
          description={activePage.description}
          onOpenSidebar={() => setIsSidebarOpen(true)}
        />

        <main className="flex-1">
          <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">{children}</div>
        </main>
      </div>
    </div>
  )
}

export default MainLayout
