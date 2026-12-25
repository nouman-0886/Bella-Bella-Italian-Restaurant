import { ArrowRight, MapPin, Phone, Plus } from 'lucide-react';
import {
  DINNER_MENU,
  GUEST_NOTES,
  RESTAURANT_IMAGES,
  RESTAURANT_INFO,
  SHOP_PRODUCTS,
} from '../data/restaurant';
import { CartItem, MenuTab, RouteId } from '../types/bella';
import { ResilientImage } from '../components/ResilientImage';

interface HomeViewProps {
  onNavigate: (route: RouteId, menuTab?: MenuTab) => void;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
  onOpenReserve: () => void;
}

export function HomeView({ onNavigate, onAddToCart, onOpenReserve }: HomeViewProps) {
  const signatureDishes = [
    DINNER_MENU.find((d) => d.id === 'bubble-bread')!,
    DINNER_MENU.find((d) => d.id === 'pappardelle-marinara')!,
    DINNER_MENU.find((d) => d.id === 'bella-bella-salad')!,
    DINNER_MENU.find((d) => d.id === 'spaghetti-meatballs')!,
  ];

  const singleJar = SHOP_PRODUCTS[0];

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* 1. Hero Split + Full-Width Essentials Strip */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <p className="text-sm font-medium text-[#9B221A]">
              Family-owned in Midtown Tallahassee · Since 2001
            </p>
            <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-[#1F1A17]">
              Pull up a chair. You’re family here.
            </h1>
            <p className="text-base sm:text-[17px] leading-relaxed text-[#59504A] max-w-md">
              Scratch-made Italian dinner, house sangria at our bar and lounge, custom catering for
              10 to 200 guests, and our signature marinara bottled for your pantry.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('menu', 'dinner')}
                className="inline-flex items-center gap-2 bg-[#9B221A] hover:bg-[#7D1B14] text-white text-sm font-medium px-6 py-3 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Dinner Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenReserve}
                className="text-sm font-medium text-[#1F1A17] hover:text-[#9B221A] underline underline-offset-4 decoration-[#C8BFB2] hover:decoration-[#9B221A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reserve a Table
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px] rounded-xl overflow-hidden bg-[#EFEAE2]">
              <ResilientImage
                src={RESTAURANT_IMAGES.heroDining}
                alt="Candlelit wooden dinner table at Bella Bella with handmade pasta in marinara, red wine glasses, and crusty bread"
                eager
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width quick-access essentials row (fixes unclickable phone/address on live site) */}
        <div className="mt-10 pt-6 border-t border-[#E4DDD3] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="text-xs font-medium text-[#59504A] mb-1">Dinner Hours</p>
            <p className="font-medium text-[#1F1A17] tabular-nums">{RESTAURANT_INFO.hoursShort}</p>
            <p className="text-xs text-[#59504A] mt-0.5">{RESTAURANT_INFO.hoursClosed}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#59504A] mb-1">Location</p>
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-start gap-1.5 font-medium text-[#1F1A17] hover:text-[#9B221A] transition-colors"
            >
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#9B221A]" aria-hidden="true" />
              <span>123 E 5th Ave, Tallahassee</span>
            </a>
          </div>
          <div>
            <p className="text-xs font-medium text-[#59504A] mb-1">Dining Room</p>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-[#1F1A17] hover:text-[#9B221A] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0 text-[#9B221A]" aria-hidden="true" />
              <span>{RESTAURANT_INFO.phoneDisplay}</span>
            </a>
          </div>
          <div>
            <p className="text-xs font-medium text-[#59504A] mb-1">Catering &amp; Private Events</p>
            <a
              href={RESTAURANT_INFO.cateringPhoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-[#1F1A17] hover:text-[#9B221A] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0 text-[#9B221A]" aria-hidden="true" />
              <span>Amy · {RESTAURANT_INFO.cateringPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Capabilities Showcase (Unique Photography Per Slot) */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <p className="text-sm font-medium text-[#59504A]">Midtown Gathering Place</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1A17]">
              Dine in, pour at the bar, or let us cater
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Primary wide feature: Catering */}
          <article className="lg:col-span-7 group flex flex-col bg-white border border-[#E4DDD3] rounded-xl overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden bg-[#EFEAE2]">
              <ResilientImage
                src={RESTAURANT_IMAGES.cateringSpread}
                alt="Italian catering spread featuring tomato basil bruschetta, stuffed mushrooms, walnut salad, and baked pasta"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#59504A]">01 · 10 to 200 Guests</p>
                <h3 className="font-display text-2xl font-semibold text-[#1F1A17]">
                  Full-service catering &amp; private dining
                </h3>
                <p className="text-sm sm:text-base text-[#59504A] leading-relaxed">
                  From weekday office luncheons to rehearsal dinners and weddings, Amy builds every
                  menu around your guest count and dietary needs.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('catering')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9B221A] hover:text-[#7D1B14] cursor-pointer"
                >
                  <span>Build a Catering Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Secondary vertical stack: Bar & Lounge */}
          <article className="lg:col-span-5 group flex flex-col bg-[#273B24] text-[#F5F2EB] rounded-xl overflow-hidden">
            <div className="aspect-[4/3] overflow-hidden bg-[#1D2D1B]">
              <ResilientImage
                src={RESTAURANT_IMAGES.craftSangria}
                alt="House-made red sangria garnished with orange and blackberry beside a classic Negroni on a walnut bar"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#D6DCCF]">02 · Bar &amp; Lounge</p>
                <h3 className="font-display text-2xl font-semibold text-white">
                  House sangria, craft cocktails &amp; Italian wine
                </h3>
                <p className="text-sm sm:text-base text-[#E2E6DC] leading-relaxed">
                  Drop in for a chilled glass of Chianti, a stirred Midtown Negroni, or our steeped
                  red and white sangria by the pitcher.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', 'beverages')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#E8C5A0] transition-colors cursor-pointer"
                >
                  <span>View Beverage List</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 3. Signature Dishes Preview (With real prices, unboxed tags & working Add) */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E4DDD3]">
          <div className="space-y-1.5">
            <p className="text-sm font-medium text-[#59504A]">From Our Kitchen</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1A17]">
              Kitchen favorites
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu', 'dinner')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9B221A] hover:text-[#7D1B14] self-start sm:self-auto whitespace-nowrap cursor-pointer"
          >
            <span>See Full Priced Menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {/* Two visual featured dishes */}
          {signatureDishes.slice(0, 2).map((dish) => (
            <div key={dish.id} className="flex flex-col gap-4">
              {dish.image && (
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#EFEAE2]">
                  <ResilientImage
                    src={dish.image}
                    alt={dish.imageAlt || dish.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-[#1F1A17]">{dish.name}</h3>
                  <span className="text-base font-semibold text-[#1F1A17] tabular-nums shrink-0">
                    ${dish.price}
                  </span>
                </div>
                <p className="text-sm text-[#59504A] leading-relaxed">{dish.description}</p>
                <div className="flex items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-[#59504A]">
                    {[dish.category, ...dish.dietary.slice(0, 2)].join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onAddToCart({
                        id: dish.id,
                        name: dish.name,
                        price: dish.price,
                        categoryLabel: dish.category,
                        image: dish.image,
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#9B221A] hover:text-[#7D1B14] whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add to Order</span>
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Two clean typographic dish rows */}
          {signatureDishes.slice(2).map((dish) => (
            <div
              key={dish.id}
              className="pt-6 border-t border-[#E4DDD3] flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-[#1F1A17]">{dish.name}</h3>
                  <span className="text-base font-semibold text-[#1F1A17] tabular-nums shrink-0">
                    ${dish.price}
                  </span>
                </div>
                <p className="text-sm text-[#59504A] leading-relaxed">{dish.description}</p>
              </div>
              <div className="flex items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#59504A]">
                  {[dish.category, ...dish.dietary.slice(0, 2)].join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onAddToCart({
                      id: dish.id,
                      name: dish.name,
                      price: dish.price,
                      categoryLabel: dish.category,
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9B221A] hover:text-[#7D1B14] whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add to Order</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Pantry Spotlight — Marinara by the Jar (Only appears ONCE on homepage) */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch bg-white border border-[#E4DDD3] rounded-xl p-6 sm:p-10">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:h-full rounded-lg overflow-hidden bg-[#EFEAE2]">
              <ResilientImage
                src={RESTAURANT_IMAGES.marinaraJar}
                alt="24 oz glass jar of Bella Bella signature marinara sauce with vine tomatoes and fresh basil on travertine stone"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-medium text-[#9B221A]">
              Pantry Release · 24 oz Glass Jar · Made in Tallahassee
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1A17]">
              From our table to yours.
            </h2>
            <p className="text-base text-[#59504A] leading-relaxed">
              Whole peeled plum tomatoes, fresh sweet basil, garlic, and extra-virgin olive oil —
              the exact marinara we’ve simmered since 2001, now shelf-stable for your pantry.
            </p>
            <p className="text-sm text-[#59504A] tabular-nums">
              Single jar <strong className="text-[#1F1A17]">${singleJar.price}</strong> · 3-jar
              trio <strong className="text-[#1F1A17]">$33</strong> · Free shipping over $60
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-1">
              <button
                type="button"
                onClick={() =>
                  onAddToCart({
                    id: singleJar.id,
                    name: singleJar.name,
                    price: singleJar.price,
                    categoryLabel: 'Pantry Shop',
                    image: RESTAURANT_IMAGES.marinaraJar,
                  })
                }
                className="bg-[#9B221A] hover:bg-[#7D1B14] text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors cursor-pointer"
              >
                Add Jar to Bag — $12
              </button>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="text-sm font-medium text-[#1F1A17] hover:text-[#9B221A] underline underline-offset-4 decoration-[#C8BFB2] hover:decoration-[#9B221A] transition-colors cursor-pointer"
              >
                View Bundles &amp; Gift Cards
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Family Quote & Attributable Local Proof */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-xs font-medium text-[#59504A]">Our Story · Est. 2001</p>
          <blockquote className="font-display text-2xl sm:text-3xl leading-snug text-[#1F1A17]">
            “We welcome your family to join ours for a delicious homemade Italian meal at Bella
            Bella.”
          </blockquote>
          <p className="text-sm text-[#59504A]">
            Marc &amp; Amy Schwartz, Owners ·{' '}
            <button
              type="button"
              onClick={() => onNavigate('story')}
              className="text-[#9B221A] font-medium hover:underline underline-offset-4 cursor-pointer"
            >
              Read our 25-year story
            </button>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[#E4DDD3]">
          {GUEST_NOTES.map((note) => (
            <figure key={note.author} className="space-y-3">
              <blockquote className="text-sm leading-relaxed text-[#1F1A17]">
                “{note.quote}”
              </blockquote>
              <figcaption className="text-xs text-[#59504A]">
                <span className="font-semibold text-[#1F1A17]">{note.author}</span> · {note.context}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
