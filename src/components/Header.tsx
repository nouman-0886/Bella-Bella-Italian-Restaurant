import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { RouteId } from '../types/bella';

interface HeaderProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS: { id: RouteId; label: string }[] = [
  { id: 'menu', label: 'Menu' },
  { id: 'catering', label: 'Catering' },
  { id: 'shop', label: 'Shop' },
  { id: 'story', label: 'Story' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ activeRoute, onNavigate, cartCount, onOpenCart }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (route: RouteId) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#9B221A] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 h-16 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E4DDD3]">
        <div className="max-w-6xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line display wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="font-display text-2xl font-semibold tracking-tight text-[#1F1A17] hover:text-[#9B221A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Bella Bella
          </button>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#9B221A]'
                      : 'text-[#59504A] hover:text-[#1F1A17]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#9B221A]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 bg-[#9B221A] hover:bg-[#7D1B14] text-white text-sm font-medium px-4 py-2 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={`Open order bag (${cartCount} ${cartCount === 1 ? 'item' : 'items'})`}
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Order Online</span>
              {cartCount > 0 && (
                <span className="tabular-nums font-semibold">({cartCount})</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#1F1A17] hover:bg-[#F2EDE6] transition-colors shrink-0 cursor-pointer"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation sheet */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden bg-[#FAF8F5] border-b border-[#E4DDD3] px-5 py-4 space-y-1 shadow-lg"
          >
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`block w-full text-left py-2.5 px-3 rounded-md text-base font-medium cursor-pointer ${
                activeRoute === 'home'
                  ? 'bg-[#F2EDE6] text-[#9B221A]'
                  : 'text-[#1F1A17] hover:bg-[#F2EDE6]'
              }`}
            >
              Home
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`block w-full text-left py-2.5 px-3 rounded-md text-base font-medium cursor-pointer ${
                  activeRoute === item.id
                    ? 'bg-[#F2EDE6] text-[#9B221A]'
                    : 'text-[#1F1A17] hover:bg-[#F2EDE6]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
