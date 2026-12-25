import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import {
  BEVERAGE_CATEGORIES,
  BEVERAGE_MENU,
  DINNER_CATEGORIES,
  DINNER_MENU,
  RESTAURANT_IMAGES,
} from '../data/restaurant';
import { CartItem, MenuTab } from '../types/bella';
import { ResilientImage } from '../components/ResilientImage';

interface MenuViewProps {
  initialTab: MenuTab;
  onTabChange: (tab: MenuTab) => void;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

type DietaryFilter = 'All' | 'Vegetarian' | 'Gluten-Free Option' | 'Nut-Free';

export function MenuView({ initialTab, onTabChange, onAddToCart }: MenuViewProps) {
  const [search, setSearch] = useState('');
  const [dietFilter, setDietFilter] = useState<DietaryFilter>('All');

  const filteredDinner = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DINNER_MENU.filter((item) => {
      if (q && !`${item.name} ${item.description} ${item.category}`.toLowerCase().includes(q)) {
        return false;
      }
      if (dietFilter === 'Vegetarian') return item.dietary.includes('Vegetarian');
      if (dietFilter === 'Gluten-Free Option') return item.dietary.includes('Gluten-Free Option');
      if (dietFilter === 'Nut-Free') return !item.dietary.includes('Contains Nuts');
      return true;
    });
  }, [search, dietFilter]);

  const filteredBeverages = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return BEVERAGE_MENU;
    return BEVERAGE_MENU.filter((item) =>
      `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-10">
      {/* Proper semantic H1 missing from live subpages */}
      <header className="space-y-4 pb-8 border-b border-[#E4DDD3]">
        <p className="text-sm font-medium text-[#9B221A]">
          Served Tuesday – Saturday · 4:00 – 9:30 PM
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#1F1A17]">
              Dinner &amp; Beverage Menu
            </h1>
            <p className="text-base text-[#59504A]">
              Complete priced menu with dietary guidance — please inform your server of severe
              allergies before ordering. Sample prototype prices shown.
            </p>
          </div>

          {/* Primary Dinner / Beverages switcher */}
          <div
            role="tablist"
            aria-label="Menu sections"
            className="inline-flex p-1 bg-[#F2EDE6] rounded-md self-start md:self-auto shrink-0"
          >
            {(['dinner', 'beverages'] as MenuTab[]).map((tab) => (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={initialTab === tab}
                onClick={() => {
                  setSearch('');
                  onTabChange(tab);
                }}
                className={`px-5 py-2 text-sm font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  initialTab === tab
                    ? 'bg-white text-[#1F1A17] shadow-sm'
                    : 'text-[#59504A] hover:text-[#1F1A17]'
                }`}
              >
                {tab === 'dinner' ? 'Dinner Menu' : 'Bar & Beverages'}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Search & Dietary filter toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative w-full lg:max-w-sm">
          <Search
            className="w-4 h-4 text-[#59504A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              initialTab === 'dinner' ? 'Search pasta, salads, sauces...' : 'Search sangria, wine, beer...'
            }
            aria-label="Search menu items"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#E4DDD3] rounded-md text-[#1F1A17] placeholder:text-[#8E847A]"
          />
        </div>

        {initialTab === 'dinner' && (
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Dietary filters">
            {(['All', 'Vegetarian', 'Gluten-Free Option', 'Nut-Free'] as DietaryFilter[]).map(
              (filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setDietFilter(filter)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                    dietFilter === filter
                      ? 'bg-[#273B24] text-white border-[#273B24]'
                      : 'bg-white text-[#59504A] border-[#E4DDD3] hover:text-[#1F1A17] hover:bg-[#F2EDE6]'
                  }`}
                >
                  {filter}
                </button>
              )
            )}
          </div>
        )}
      </div>

      {/* Category jump links */}
      <nav aria-label="Menu categories" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm border-b border-[#E4DDD3] pb-4">
        {(initialTab === 'dinner' ? DINNER_CATEGORIES : BEVERAGE_CATEGORIES).map((cat) => (
          <a
            key={cat}
            href={`#cat-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            className="text-[#59504A] hover:text-[#9B221A] font-medium whitespace-nowrap transition-colors"
          >
            {cat}
          </a>
        ))}
      </nav>

      {/* Dinner Menu Sections */}
      {initialTab === 'dinner' ? (
        filteredDinner.length === 0 ? (
          <div className="py-16 text-center space-y-3 bg-white border border-[#E4DDD3] rounded-xl">
            <p className="font-display text-xl text-[#1F1A17]">No dishes match your filters</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setDietFilter('All');
              }}
              className="text-sm font-semibold text-[#9B221A] hover:underline underline-offset-4 cursor-pointer"
            >
              Reset menu filters
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {DINNER_CATEGORIES.map((category) => {
              const items = filteredDinner.filter((i) => i.category === category);
              if (items.length === 0) return null;
              return (
                <section
                  key={category}
                  id={`cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  className="scroll-mt-24 space-y-6"
                >
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#1F1A17]/15 pb-3">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F1A17]">
                      {category}
                    </h2>
                    <span className="text-xs text-[#59504A] tabular-nums">
                      {items.length} {items.length === 1 ? 'selection' : 'selections'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                    {items.map((item) => (
                      <article
                        key={item.id}
                        className="flex flex-col justify-between gap-3 pb-6 border-b border-[#E4DDD3]"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-baseline justify-between gap-4">
                            <h3 className="font-display text-xl font-semibold text-[#1F1A17]">
                              {item.name}
                            </h3>
                            <span className="text-base font-semibold text-[#1F1A17] tabular-nums shrink-0">
                              ${item.price.toFixed(2)}
                            </span>
                          </div>
                          <p className="text-sm text-[#59504A] leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-4 pt-1">
                          <p className="text-xs text-[#59504A]">
                            {item.dietary.length > 0
                              ? item.dietary.join(' · ')
                              : 'Ask server about modifications'}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              onAddToCart({
                                id: item.id,
                                name: item.name,
                                price: item.price,
                                categoryLabel: item.category,
                                image: item.image,
                              })
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#9B221A] border border-[#9B221A]/30 hover:bg-[#9B221A] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Add</span>
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )
      ) : (
        /* Beverages Tab — replaces the 4-line stub on live site */
        <div className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#273B24] text-[#F5F2EB] rounded-xl overflow-hidden">
            <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto">
              <ResilientImage
                src={RESTAURANT_IMAGES.craftSangria}
                alt="House red sangria and Midtown Negroni poured at the Bella Bella walnut bar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center space-y-3">
              <p className="text-xs font-medium text-[#D6DCCF]">Bella’s Bar &amp; Lounge</p>
              <h2 className="font-display text-3xl font-semibold text-white">
                Poured fresh from 4:00 PM
              </h2>
              <p className="text-sm sm:text-base text-[#E2E6DC] leading-relaxed max-w-xl">
                Stop in for happy-hour conversation, house-steeped red and white sangria by the
                glass or pitcher, Italian wines chosen to pair with slow-simmered tomatoes, local
                Tallahassee draft beer, and spirit-free aperitivi.
              </p>
            </div>
          </div>

          <div className="space-y-12">
            {BEVERAGE_CATEGORIES.map((category) => {
              const items = filteredBeverages.filter((b) => b.category === category);
              if (items.length === 0) return null;
              return (
                <section
                  key={category}
                  id={`cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  className="scroll-mt-24 space-y-5"
                >
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F1A17] border-b border-[#1F1A17]/15 pb-3">
                    {category}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                    {items.map((drink) => (
                      <article
                        key={drink.id}
                        className="pb-5 border-b border-[#E4DDD3] space-y-1.5"
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-display text-xl font-semibold text-[#1F1A17]">
                            {drink.name}
                          </h3>
                          <span className="text-sm font-semibold text-[#1F1A17] tabular-nums shrink-0">
                            ${drink.price}
                            {drink.bottlePrice ? ` / $${drink.bottlePrice}` : ''}
                          </span>
                        </div>
                        <p className="text-sm text-[#59504A] leading-relaxed">
                          {drink.description}
                        </p>
                        {drink.note && (
                          <p className="text-xs text-[#59504A]">
                            {drink.note} · Glass / {drink.bottlePrice ? 'Pitcher or bottle' : ''}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
