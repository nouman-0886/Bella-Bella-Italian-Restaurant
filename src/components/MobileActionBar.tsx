import { MapPin, Phone, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { RouteId } from '../types/bella';

interface MobileActionBarProps {
  onNavigate: (route: RouteId) => void;
  onOpenCart: () => void;
  cartCount: number;
}

export function MobileActionBar({ onNavigate, onOpenCart, cartCount }: MobileActionBarProps) {
  return (
    <nav
      aria-label="Quick actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#FFFFFF]/95 backdrop-blur-sm border-t border-[#E4DDD3] grid grid-cols-4"
    >
      <a
        href={RESTAURANT_INFO.phoneHref}
        className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#1F1A17] hover:bg-[#F2EDE6] transition-colors"
      >
        <Phone className="w-4 h-4 text-[#9B221A]" aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={RESTAURANT_INFO.mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#1F1A17] hover:bg-[#F2EDE6] transition-colors"
      >
        <MapPin className="w-4 h-4 text-[#9B221A]" aria-hidden="true" />
        <span>Map</span>
      </a>
      <button
        type="button"
        onClick={() => onNavigate('menu')}
        className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#1F1A17] hover:bg-[#F2EDE6] transition-colors cursor-pointer"
      >
        <UtensilsCrossed className="w-4 h-4 text-[#9B221A]" aria-hidden="true" />
        <span>Menu</span>
      </button>
      <button
        type="button"
        onClick={onOpenCart}
        className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#9B221A] hover:bg-[#F2EDE6] transition-colors cursor-pointer"
      >
        <ShoppingBag className="w-4 h-4" aria-hidden="true" />
        <span className="tabular-nums">Bag{cartCount > 0 ? ` (${cartCount})` : ''}</span>
      </button>
    </nav>
  );
}
