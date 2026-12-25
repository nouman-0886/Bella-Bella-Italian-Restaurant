import { ArrowRight } from 'lucide-react';
import { RESTAURANT_IMAGES, STORY_MILESTONES } from '../data/restaurant';
import { MenuTab, RouteId } from '../types/bella';
import { ResilientImage } from '../components/ResilientImage';

interface StoryViewProps {
  onNavigate: (route: RouteId, menuTab?: MenuTab) => void;
  onOpenReserve: () => void;
}

export function StoryView({ onNavigate, onOpenReserve }: StoryViewProps) {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-16">
      <header className="space-y-4 max-w-3xl">
        <p className="text-sm font-medium text-[#9B221A]">Our Story · Est. 2001</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#1F1A17]">
          Twenty-five years of scratch-made Italian hospitality in Midtown.
        </h1>
        <p className="text-base sm:text-lg text-[#59504A] leading-relaxed">
          Since opening on East 5th Avenue in 2001, brother and sister Marc and Amy Schwartz have
          built Bella Bella around simple ingredients, unhurried dinners, and knowing guests by
          name.
        </p>
      </header>

      <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#EFEAE2]">
        <ResilientImage
          src={RESTAURANT_IMAGES.heroDining}
          alt="Warm evening dinner service inside Bella Bella in Midtown Tallahassee"
          eager
          className="w-full h-full object-cover"
        />
      </div>

      {/* Editorial timeline */}
      <section className="space-y-8">
        <h2 className="font-display text-3xl font-semibold text-[#1F1A17]">Our milestones</h2>
        <div className="divide-y divide-[#E4DDD3] border-t border-b border-[#E4DDD3]">
          {STORY_MILESTONES.map((step) => (
            <div key={step.year} className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
              <div className="md:col-span-2">
                <span className="font-display text-2xl font-semibold text-[#9B221A] tabular-nums">
                  {step.year}
                </span>
              </div>
              <div className="md:col-span-10 space-y-1.5">
                <h3 className="font-display text-xl font-semibold text-[#1F1A17]">{step.title}</h3>
                <p className="text-sm sm:text-base text-[#59504A] leading-relaxed max-w-2xl">
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#273B24] text-[#F5F2EB] rounded-xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
            Join us for dinner this week
          </h2>
          <p className="text-sm sm:text-base text-[#E2E6DC]">
            Open Tuesday through Saturday, 4:00 – 9:30 PM on East 5th Avenue.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenReserve}
            className="bg-white text-[#1F1A17] hover:bg-[#FAF8F5] text-sm font-medium px-5 py-2.5 rounded-md transition-colors cursor-pointer"
          >
            Reserve a Table
          </button>
          <button
            type="button"
            onClick={() => onNavigate('menu', 'dinner')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#E8C5A0] transition-colors cursor-pointer"
          >
            <span>Explore Menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
