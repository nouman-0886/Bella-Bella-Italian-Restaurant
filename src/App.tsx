import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileActionBar } from './components/MobileActionBar';
import { ReservationModal } from './components/ReservationModal';
import {
  CartItem,
  CateringQuoteRecord,
  ContactSubmission,
  MenuTab,
  OrderConfirmation,
  ReservationRecord,
  RouteId,
} from './types/bella';
import { CateringView } from './views/CateringView';
import { ContactView } from './views/ContactView';
import { HomeView } from './views/HomeView';
import { MenuView } from './views/MenuView';
import { ShopView } from './views/ShopView';
import { StoryView } from './views/StoryView';

const STORAGE_KEYS = {
  cart: 'bella_cart_v1',
  orders: 'bella_last_order_v1',
  quotes: 'bella_quotes_v1',
  reservations: 'bella_reservations_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteId>('home');
  const [menuTab, setMenuTab] = useState<MenuTab>('dinner');
  const [cartOpen, setCartOpen] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(() =>
    readStorage(STORAGE_KEYS.orders, null)
  );
  const [quotes, setQuotes] = useState<CateringQuoteRecord[]>(() =>
    readStorage(STORAGE_KEYS.quotes, [])
  );
  const [reservations, setReservations] = useState<ReservationRecord[]>(() =>
    readStorage(STORAGE_KEYS.reservations, [])
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      /* storage unavailable */
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigate = (nextRoute: RouteId, nextMenuTab?: MenuTab) => {
    setRoute(nextRoute);
    if (nextMenuTab) setMenuTab(nextMenuTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (incoming: Omit<CartItem, 'quantity'>) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === incoming.id);
      if (existing) {
        return prev.map((i) => (i.id === incoming.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...incoming, quantity: 1 }];
    });
    setToast(`Added ${incoming.name} to bag`);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCompleteOrder = (confirmation: OrderConfirmation) => {
    setLastOrder(confirmation);
    setCart([]);
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(confirmation));
    } catch {
      /* storage unavailable */
    }
  };

  const handleSubmitQuote = (quote: CateringQuoteRecord) => {
    const next = [quote, ...quotes];
    setQuotes(next);
    try {
      localStorage.setItem(STORAGE_KEYS.quotes, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
  };

  const handleConfirmReservation = (record: ReservationRecord) => {
    const next = [record, ...reservations];
    setReservations(next);
    try {
      localStorage.setItem(STORAGE_KEYS.reservations, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
    setToast(`Table request #${record.id} saved`);
  };

  const handleSendMessage = (_msg: ContactSubmission) => {
    setToast('Message sent to Bella Bella');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1F1A17]">
      <Header
        activeRoute={route}
        onNavigate={navigate}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main id="main-content" className="flex-1">
        {route === 'home' && (
          <HomeView
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
            onOpenReserve={() => setReserveOpen(true)}
          />
        )}
        {route === 'menu' && (
          <MenuView
            initialTab={menuTab}
            onTabChange={setMenuTab}
            onAddToCart={handleAddToCart}
          />
        )}
        {route === 'catering' && (
          <CateringView quotes={quotes} onSubmitQuote={handleSubmitQuote} />
        )}
        {route === 'shop' && <ShopView onAddToCart={handleAddToCart} />}
        {route === 'story' && (
          <StoryView onNavigate={navigate} onOpenReserve={() => setReserveOpen(true)} />
        )}
        {route === 'contact' && <ContactView onSendMessage={handleSendMessage} />}
      </main>

      <Footer onNavigate={navigate} onOpenReserve={() => setReserveOpen(true)} />

      <MobileActionBar
        onNavigate={navigate}
        onOpenCart={() => setCartOpen(true)}
        cartCount={cartCount}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onCompleteOrder={handleCompleteOrder}
        lastOrder={lastOrder}
        onBrowseMenu={() => navigate('menu', 'dinner')}
      />

      <ReservationModal
        isOpen={reserveOpen}
        onClose={() => setReserveOpen(false)}
        onConfirm={handleConfirmReservation}
      />

      {/* Accessible toast feedback for Add to Bag / Reservations */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#1F1A17] text-white text-sm font-medium px-4 py-2.5 rounded-md shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
