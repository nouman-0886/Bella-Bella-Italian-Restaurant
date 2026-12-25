import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { MenuTab, RouteId } from '../types/bella';

interface FooterProps {
  onNavigate: (route: RouteId, menuTab?: MenuTab) => void;
  onOpenReserve: () => void;
}

export function Footer({ onNavigate, onOpenReserve }: FooterProps) {
  return (
    <footer className="bg-[#1F1A17] text-[#F5F2EB] mt-20 pb-20 md:pb-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand & heritage */}
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-2xl font-semibold text-white hover:text-[#E8C5A0] transition-colors cursor-pointer"
            >
              Bella Bella
            </button>
            <p className="text-sm leading-relaxed text-[#D8D0C6] max-w-xs">
              Family-owned Italian kitchen, bar, and full-service caterer serving Midtown Tallahassee
              from scratch since {RESTAURANT_INFO.founded}.
            </p>
            <div className="flex items-center gap-5 pt-1 text-sm">
              <a
                href={RESTAURANT_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Bella Bella on Instagram"
                className="inline-flex items-center gap-1 text-[#F5F2EB] hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
              <a
                href={RESTAURANT_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Bella Bella on Facebook"
                className="inline-flex items-center gap-1 text-[#F5F2EB] hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
              <a
                href={RESTAURANT_INFO.socials.x}
                target="_blank"
                rel="noreferrer"
                aria-label="Bella Bella on X"
                className="inline-flex items-center gap-1 text-[#F5F2EB] hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
              >
                <span>X</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-white">Explore</h2>
            <ul className="space-y-2.5 text-sm text-[#D8D0C6]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', 'dinner')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Dinner Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', 'beverages')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Bar &amp; Beverages
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catering')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Catering &amp; Private Events
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Shop Marinara Jars
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('story')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenReserve}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Reserve a Table
                </button>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-white">Hours</h2>
            <p className="text-sm text-[#D8D0C6] leading-relaxed tabular-nums">
              Tuesday – Saturday
              <br />
              4:00 PM – 9:30 PM
            </p>
            <p className="text-sm text-[#B7AEA3]">Sunday &amp; Monday: Closed</p>
          </div>

          {/* Visit & Call */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-white">Visit &amp; Call</h2>
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-2.5 text-sm text-[#D8D0C6] hover:text-white transition-colors"
            >
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#E8C5A0]" aria-hidden="true" />
              <span>
                {RESTAURANT_INFO.addressLine1}
                <br />
                {RESTAURANT_INFO.addressLine2}
              </span>
            </a>
            <div className="space-y-1.5 pt-1">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="flex items-center gap-2.5 text-sm text-[#D8D0C6] hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#E8C5A0]" aria-hidden="true" />
                <span>Dining: {RESTAURANT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={RESTAURANT_INFO.cateringPhoneHref}
                className="flex items-center gap-2.5 text-sm text-[#D8D0C6] hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#E8C5A0]" aria-hidden="true" />
                <span>Catering: {RESTAURANT_INFO.cateringPhoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#B7AEA3]">
          <p>&copy; 2026 Bella Bella, LLC · Family owned in Midtown Tallahassee since 2001.</p>
          <p>Sample menu pricing shown for interactive prototype demonstration.</p>
        </div>
      </div>
    </footer>
  );
}
