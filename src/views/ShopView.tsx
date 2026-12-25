import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO, SHOP_PRODUCTS } from '../data/restaurant';
import { CartItem, ShopProduct } from '../types/bella';
import { ResilientImage } from '../components/ResilientImage';

interface ShopViewProps {
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

export function ShopView({ onAddToCart }: ShopViewProps) {
  const [selectedId, setSelectedId] = useState<string>(SHOP_PRODUCTS[0].id);
  const selectedProduct: ShopProduct =
    SHOP_PRODUCTS.find((p) => p.id === selectedId) || SHOP_PRODUCTS[0];
  const singleJar = SHOP_PRODUCTS[0];

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-16">
      <header className="space-y-2 pb-6 border-b border-[#E4DDD3]">
        <p className="text-sm font-medium text-[#9B221A]">
          Bella Bella Pantry · Made in Tallahassee
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#1F1A17]">
          Signature Marinara &amp; Gift Cards
        </h1>
      </header>

      {/* Contiguous Product Purchase Module */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#EFEAE2] border border-[#E4DDD3]">
            <ResilientImage
              src={RESTAURANT_IMAGES.marinaraJar}
              alt="24 oz clear glass jar of Bella Bella signature tomato marinara sauce on neutral travertine stone with fresh basil"
              eager
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-xs text-[#59504A] mt-3">
            Free same-day pickup at {RESTAURANT_INFO.addressLine1} (Tue–Sat from 4:00 PM) · Free
            ground shipping on orders over $60.
          </p>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            {selectedProduct.badge && (
              <p className="text-xs font-medium text-[#9B221A]">{selectedProduct.badge}</p>
            )}
            <h2 className="font-display text-3xl font-semibold text-[#1F1A17]">
              {selectedProduct.name}
            </h2>
            <div className="flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-semibold text-[#1F1A17]">
                ${selectedProduct.price.toFixed(2)}
              </span>
              {selectedProduct.compareAtPrice && (
                <span className="text-base text-[#59504A] line-through">
                  ${selectedProduct.compareAtPrice.toFixed(2)}
                </span>
              )}
              <span className="text-sm text-[#59504A]">· {selectedProduct.unit}</span>
            </div>
          </div>

          <p className="text-base text-[#59504A] leading-relaxed">{selectedProduct.description}</p>

          {/* Variant selector */}
          <div className="space-y-2.5">
            <span className="block text-sm font-semibold text-[#1F1A17]">Select option</span>
            <div className="space-y-2">
              {SHOP_PRODUCTS.map((product) => {
                const active = product.id === selectedProduct.id;
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => setSelectedId(product.id)}
                    aria-pressed={active}
                    className={`w-full flex items-center justify-between gap-4 px-4 py-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#9B221A] bg-white shadow-sm'
                        : 'border-[#E4DDD3] bg-[#FAF8F5] hover:bg-white'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#1F1A17]">{product.name}</p>
                      <p className="text-xs text-[#59504A]">{product.subtitle}</p>
                    </div>
                    <span className="text-sm font-semibold text-[#1F1A17] tabular-nums shrink-0">
                      ${product.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onAddToCart({
                id: selectedProduct.id,
                name: selectedProduct.name,
                price: selectedProduct.price,
                categoryLabel: selectedProduct.isDigital ? 'Gift Card' : 'Pantry Shop',
                image: RESTAURANT_IMAGES.marinaraJar,
              })
            }
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#9B221A] hover:bg-[#7D1B14] text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">
              Add to Bag — ${selectedProduct.price.toFixed(2)}
            </span>
          </button>

          <ul className="space-y-2 pt-4 border-t border-[#E4DDD3]">
            {selectedProduct.details.map((detail) => (
              <li key={detail} className="flex items-start gap-2.5 text-sm text-[#59504A]">
                <Check className="w-4 h-4 mt-0.5 text-[#273B24] shrink-0" aria-hidden="true" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          {singleJar.ingredients && (
            <div className="pt-4 border-t border-[#E4DDD3] space-y-2">
              <h3 className="text-sm font-semibold text-[#1F1A17]">
                Full marinara ingredients
              </h3>
              <p className="text-sm text-[#59504A] leading-relaxed">
                {singleJar.ingredients.join(' · ')}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
