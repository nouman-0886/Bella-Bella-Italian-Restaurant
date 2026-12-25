import { useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { CartItem, OrderConfirmation } from '../types/bella';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCompleteOrder: (confirmation: OrderConfirmation) => void;
  lastOrder: OrderConfirmation | null;
  onBrowseMenu: () => void;
}

const FREE_SHIPPING_THRESHOLD = 60;

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onCompleteOrder,
  lastOrder,
  onBrowseMenu,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'done'>('bag');
  const [fulfillment, setFulfillment] = useState<'Midtown Pickup' | 'Shipping'>('Midtown Pickup');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee =
    fulfillment === 'Shipping' && subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD ? 8 : 0;
  const tax = +(subtotal * 0.075).toFixed(2);
  const total = +(subtotal + shippingFee + tax).toFixed(2);
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleClose = () => {
    setError('');
    if (step === 'done') setStep('bag');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || phone.replace(/\D/g, '').length < 7) {
      setError('Please enter your name and a valid phone number.');
      return;
    }
    if (fulfillment === 'Shipping' && address.trim().length < 6) {
      setError('Please provide a shipping street address.');
      return;
    }
    setError('');
    const orderNumber = `BB-${Math.floor(1000 + Math.random() * 9000)}`;
    const count = items.reduce((s, i) => s + i.quantity, 0);
    onCompleteOrder({
      orderNumber,
      customerName: customerName.trim(),
      fulfillment,
      address: fulfillment === 'Shipping' ? address.trim() : undefined,
      total,
      itemCount: count,
      createdAt: new Date().toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    });
    setCustomerName('');
    setPhone('');
    setAddress('');
    setStep('done');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Order bag"
    >
      <div
        className="fixed inset-0 bg-[#1F1A17]/50 backdrop-blur-[1px]"
        onClick={handleClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full flex flex-col shadow-2xl border-l border-[#E4DDD3]">
        <div className="px-6 py-4 border-b border-[#E4DDD3] flex items-center justify-between bg-white">
          <h2 className="font-display text-xl font-semibold text-[#1F1A17]">
            {step === 'bag'
              ? 'Your Order Bag'
              : step === 'checkout'
              ? 'Order Details'
              : 'Order Confirmed'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 rounded-md flex items-center justify-center text-[#59504A] hover:text-[#1F1A17] hover:bg-[#F2EDE6] transition-colors cursor-pointer"
            aria-label="Close order bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'done' && lastOrder ? (
            <div className="py-6 space-y-5 text-center">
              <CheckCircle2 className="w-12 h-12 mx-auto text-[#273B24]" strokeWidth={1.6} />
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#59504A] tabular-nums">
                  Order #{lastOrder.orderNumber}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#1F1A17]">
                  Thank you, {lastOrder.customerName}
                </h3>
                <p className="text-sm text-[#59504A] max-w-xs mx-auto leading-relaxed">
                  {lastOrder.fulfillment === 'Midtown Pickup'
                    ? 'Your prototype pickup request is logged for 123 East 5th Avenue (Tue–Sat from 4:00 PM).'
                    : `Your prototype shipping order is logged for ${lastOrder.address}.`}
                </p>
              </div>

              <div className="bg-white border border-[#E4DDD3] rounded-lg p-4 text-left text-sm space-y-2 tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[#59504A]">Items</span>
                  <span className="font-medium text-[#1F1A17]">{lastOrder.itemCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#59504A]">Fulfillment</span>
                  <span className="font-medium text-[#1F1A17]">{lastOrder.fulfillment}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E4DDD3]">
                  <span className="font-semibold text-[#1F1A17]">Total</span>
                  <span className="font-semibold text-[#1F1A17]">${lastOrder.total.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full py-2.5 px-4 bg-[#9B221A] hover:bg-[#7D1B14] text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-display text-xl text-[#1F1A17]">Your bag is empty</p>
              <p className="text-sm text-[#59504A] max-w-xs mx-auto">
                Add dinner dishes for pickup or pantry jars of Bella Bella marinara to preview the
                streamlined checkout flow.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onBrowseMenu();
                }}
                className="inline-flex items-center justify-center bg-[#9B221A] hover:bg-[#7D1B14] text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors cursor-pointer"
              >
                Browse Menu
              </button>
              {lastOrder && (
                <div className="mt-8 pt-6 border-t border-[#E4DDD3] text-xs text-[#59504A] tabular-nums">
                  Most recent order: #{lastOrder.orderNumber} · ${lastOrder.total.toFixed(2)} (
                  {lastOrder.fulfillment})
                </div>
              )}
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-4">
              <div className="flex gap-1 p-1 bg-[#F2EDE6] rounded-md">
                {(['Midtown Pickup', 'Shipping'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFulfillment(option)}
                    className={`flex-1 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                      fulfillment === option
                        ? 'bg-white text-[#1F1A17] shadow-sm'
                        : 'text-[#59504A] hover:text-[#1F1A17]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {fulfillment === 'Shipping' && (
                <p className="text-xs text-[#59504A] pb-1">
                  {remainingForFreeShip > 0
                    ? `Add $${remainingForFreeShip.toFixed(2)} more to unlock free ground shipping.`
                    : 'Your order qualifies for free ground shipping.'}
                </p>
              )}

              <ul className="divide-y divide-[#E4DDD3]">
                {items.map((item) => (
                  <li key={item.id} className="py-4 flex items-start justify-between gap-4">
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs text-[#59504A]">{item.categoryLabel}</p>
                      <p className="text-sm font-semibold text-[#1F1A17]">{item.name}</p>
                      <p className="text-sm text-[#59504A] tabular-nums">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center border border-[#E4DDD3] rounded-md bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="w-8 h-8 flex items-center justify-center text-[#59504A] hover:text-[#1F1A17] cursor-pointer"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#59504A] hover:text-[#1F1A17] cursor-pointer"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="w-8 h-8 flex items-center justify-center text-[#59504A] hover:text-[#9B221A] cursor-pointer"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
              <div className="text-xs text-[#59504A] pb-2 border-b border-[#E4DDD3]">
                Prototype demo — no payment card is charged.
              </div>
              <div>
                <label
                  htmlFor="co-name"
                  className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                >
                  Full name
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Jordan Patel"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4DDD3] rounded-md text-[#1F1A17] placeholder:text-[#8E847A]"
                />
              </div>
              <div>
                <label
                  htmlFor="co-phone"
                  className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                >
                  Mobile phone
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(850) 555-0194"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4DDD3] rounded-md text-[#1F1A17] placeholder:text-[#8E847A]"
                />
              </div>
              {fulfillment === 'Shipping' && (
                <div>
                  <label
                    htmlFor="co-address"
                    className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                  >
                    Delivery address
                  </label>
                  <textarea
                    id="co-address"
                    rows={3}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street, Apartment, City, State, ZIP"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4DDD3] rounded-md text-[#1F1A17] placeholder:text-[#8E847A]"
                  />
                </div>
              )}
              {error && (
                <p role="alert" className="text-sm text-[#9B221A] font-medium">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>

        {items.length > 0 && step !== 'done' && (
          <div className="px-6 py-4 border-t border-[#E4DDD3] bg-white space-y-3">
            <div className="space-y-1.5 text-sm tabular-nums">
              <div className="flex justify-between text-[#59504A]">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {fulfillment === 'Shipping' && (
                <div className="flex justify-between text-[#59504A]">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}</span>
                </div>
              )}
              <div className="flex justify-between text-[#59504A]">
                <span>Est. tax (7.5%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E4DDD3] font-semibold text-[#1F1A17] text-base">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-2.5 px-4 bg-[#9B221A] hover:bg-[#7D1B14] text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
              >
                Continue to Checkout
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-2.5 border border-[#E4DDD3] text-sm font-medium text-[#1F1A17] rounded-md hover:bg-[#F2EDE6] transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-2.5 px-4 bg-[#9B221A] hover:bg-[#7D1B14] text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
                >
                  Place Prototype Order
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
