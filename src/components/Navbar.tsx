import {LogOut} from 'lucide-react';
import {ShoeLogo} from './ShoeLogo';

export type PageRoute = 'home' | 'products' | 'profile';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onLogout: () => void;
}

const NAV_ITEMS: {id: PageRoute; label: string}[] = [
  {id: 'home', label: 'HOME'},
  {id: 'products', label: 'PRODUK'},
  {id: 'profile', label: 'PROFIL'},
];

export function Navbar({activePage, onNavigate, onLogout}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-sm border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 text-neutral-950 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 rounded-md"
        >
          <ShoeLogo className="w-8 h-6 text-neutral-950 shrink-0" />
          <span className="font-display text-sm sm:text-base font-bold tracking-tight">
            TOKO SEPATU JAMES
          </span>
        </button>

        {/* Navigation Links */}
        <nav aria-label="Navigasi utama" className="flex items-center gap-4 sm:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-xs sm:text-sm font-medium tracking-wide transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 rounded-sm ${
                  isActive
                    ? 'text-neutral-950 font-semibold'
                    : 'text-neutral-500 hover:text-neutral-950'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-0.5 bg-neutral-950"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Primary Utility Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onLogout}
            aria-label="Keluar"
            title="Keluar ke halaman Login"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 min-h-[40px] text-xs font-medium text-neutral-700 border border-neutral-200 rounded-lg hover:bg-neutral-100 hover:text-neutral-950 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-neutral-950"
          >
            <LogOut className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </div>
    </header>
  );
}
