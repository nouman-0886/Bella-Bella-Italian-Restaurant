import { useState } from 'react';
import { Check, CheckCircle2, Mail, Phone } from 'lucide-react';
import {
  CATERING_MENU_OPTIONS,
  CATERING_PACKAGES,
  RESTAURANT_IMAGES,
  RESTAURANT_INFO,
} from '../data/restaurant';
import { CateringQuoteRecord } from '../types/bella';
import { ResilientImage } from '../components/ResilientImage';

interface CateringViewProps {
  quotes: CateringQuoteRecord[];
  onSubmitQuote: (quote: CateringQuoteRecord) => void;
}

export function CateringView({ quotes, onSubmitQuote }: CateringViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('18:00');
  const [guests, setGuests] = useState(25);
  const [serviceStyle, setServiceStyle] =
    useState<CateringQuoteRecord['serviceStyle']>('Full-Service Staffed');
  const [selectedItems, setSelectedItems] = useState<string[]>([
    'Tomato & Basil Bruschetta',
    'Bella Bella Signature Salad',
    'Four-Cheese Baked Ziti',
  ]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [latestQuote, setLatestQuote] = useState<CateringQuoteRecord | null>(null);

  const toggleItem = (item: string) => {
    setSelectedItems((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || phone.replace(/\D/g, '').length < 7) {
      setError('Please enter your name, valid email address, and phone number.');
      return;
    }
    if (!eventDate) {
      setError('Please select a target event date.');
      return;
    }
    if (guests < 10) {
      setError('Full-service catering requires a 10-person minimum.');
      return;
    }
    setError('');
    const record: CateringQuoteRecord = {
      id: `CAT-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),
      eventDate,
      eventTime,
      guests,
      serviceStyle,
      selectedItems,
      notes: notes.trim(),
      createdAt: new Date().toLocaleDateString('en-US'),
    };
    onSubmitQuote(record);
    setLatestQuote(record);
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setNotes('');
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-16">
      {/* Header split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <p className="text-sm font-medium text-[#9B221A]">
            Catering &amp; Private Dining · 10-Person Minimum
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#1F1A17]">
            Let us cater your next event.
          </h1>
          <p className="text-base text-[#59504A] leading-relaxed">
            Office luncheons for 10, rehearsal dinners in our private dining room, or full-service
            weddings up to 200 guests. Reach Amy directly below or build your custom quote.
          </p>
          <div className="flex flex-wrap gap-6 pt-1 text-sm">
            <a
              href={RESTAURANT_INFO.cateringPhoneHref}
              className="inline-flex items-center gap-2 font-medium text-[#1F1A17] hover:text-[#9B221A] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#9B221A]" aria-hidden="true" />
              <span>Amy · {RESTAURANT_INFO.cateringPhoneDisplay}</span>
            </a>
            <a
              href={`mailto:${RESTAURANT_INFO.cateringEmail}`}
              className="inline-flex items-center gap-2 font-medium text-[#1F1A17] hover:text-[#9B221A] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#9B221A]" aria-hidden="true" />
              <span>{RESTAURANT_INFO.cateringEmail}</span>
            </a>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] lg:h-full rounded-xl overflow-hidden bg-[#EFEAE2]">
            <ResilientImage
              src={RESTAURANT_IMAGES.cateringSpread}
              alt="Elegant rehearsal dinner catering buffet featuring Italian bruschetta, salad, and baked pasta"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Transparent packages */}
      <section className="space-y-6">
        <h2 className="font-display text-3xl font-semibold text-[#1F1A17]">Popular event formats</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATERING_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white border border-[#E4DDD3] rounded-xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#59504A] tabular-nums">
                  {pkg.size} · {pkg.startingAt}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#1F1A17]">{pkg.name}</h3>
                <p className="text-sm text-[#59504A] leading-relaxed">{pkg.description}</p>
              </div>
              <a
                href="#catering-quote-form"
                onClick={() => {
                  setServiceStyle(
                    pkg.id === 'office'
                      ? 'Drop-off Setup'
                      : pkg.id === 'rehearsal'
                      ? 'Private Dining Room'
                      : 'Full-Service Staffed'
                  );
                }}
                className="text-sm font-semibold text-[#9B221A] hover:underline underline-offset-4"
              >
                Select for Quote
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Streamlined modern quote form (fixes broken Day/Year/HH/MM inputs on live site) */}
      <section
        id="catering-quote-form"
        className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-5 space-y-5">
          <h2 className="font-display text-3xl font-semibold text-[#1F1A17]">
            Build your catering quote
          </h2>
          <p className="text-sm sm:text-base text-[#59504A] leading-relaxed">
            Pick your favorite appetizers, salads, entrées, and desserts so Amy can prepare an
            accurate proposal within one business day.
          </p>

          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-[#1F1A17] mb-2">
              Preferred dishes ({selectedItems.length} selected)
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {CATERING_MENU_OPTIONS.map((item) => {
                const checked = selectedItems.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleItem(item)}
                    aria-pressed={checked}
                    className={`flex items-center justify-between gap-3 px-3.5 py-2.5 text-left text-sm rounded-md border transition-colors cursor-pointer ${
                      checked
                        ? 'bg-[#273B24] text-white border-[#273B24]'
                        : 'bg-white text-[#1F1A17] border-[#E4DDD3] hover:bg-[#F2EDE6]'
                    }`}
                  >
                    <span>{item}</span>
                    {checked && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        <div className="lg:col-span-7">
          {latestQuote ? (
            <div className="bg-white border border-[#E4DDD3] rounded-xl p-8 space-y-5">
              <CheckCircle2 className="w-11 h-11 text-[#273B24]" strokeWidth={1.6} />
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#59504A] tabular-nums">
                  Quote Request #{latestQuote.id}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#1F1A17]">
                  Thank you, {latestQuote.name}
                </h3>
                <p className="text-sm text-[#59504A] leading-relaxed">
                  We saved your request for {latestQuote.guests} guests on{' '}
                  <span className="tabular-nums">{latestQuote.eventDate}</span> at{' '}
                  <span className="tabular-nums">{latestQuote.eventTime}</span> (
                  {latestQuote.serviceStyle}) with {latestQuote.selectedItems.length} preferred
                  dishes attached.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLatestQuote(null)}
                className="px-5 py-2.5 bg-[#9B221A] hover:bg-[#7D1B14] text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-[#E4DDD3] rounded-xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cat-name"
                    className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="cat-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Samantha Reed"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E4DDD3] rounded-md"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cat-company"
                    className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                  >
                    Organization (optional)
                  </label>
                  <input
                    id="cat-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or event title"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E4DDD3] rounded-md"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cat-email"
                    className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="cat-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="samantha@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E4DDD3] rounded-md"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cat-phone"
                    className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                  >
                    Phone number
                  </label>
                  <input
                    id="cat-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(850) 555-0188"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E4DDD3] rounded-md"
                  />
                </div>
              </div>

              {/* Clean native date & time pickers replacing broken Day/Year/HH/MM inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="cat-date"
                    className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                  >
                    Event date
                  </label>
                  <input
                    id="cat-date"
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E4DDD3] rounded-md tabular-nums"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cat-time"
                    className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                  >
                    Serving time
                  </label>
                  <input
                    id="cat-time"
                    type="time"
                    required
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E4DDD3] rounded-md tabular-nums"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cat-guests"
                    className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                  >
                    Guest count
                  </label>
                  <input
                    id="cat-guests"
                    type="number"
                    min={10}
                    max={250}
                    required
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E4DDD3] rounded-md tabular-nums"
                  />
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-[#1F1A17] mb-1.5">
                  Service style
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 p-1 bg-[#F2EDE6] rounded-md">
                  {(['Drop-off Setup', 'Full-Service Staffed', 'Private Dining Room'] as const).map(
                    (style) => (
                      <button
                        key={style}
                        type="button"
                        onClick={() => setServiceStyle(style)}
                        className={`py-2 px-2 text-xs font-medium rounded transition-colors cursor-pointer ${
                          serviceStyle === style
                            ? 'bg-white text-[#1F1A17] shadow-sm'
                            : 'text-[#59504A] hover:text-[#1F1A17]'
                        }`}
                      >
                        {style}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="cat-notes"
                  className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                >
                  Venue, dietary notes, or budget guidance
                </label>
                <textarea
                  id="cat-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share venue address, gluten-free guests, setup access times..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E4DDD3] rounded-md"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-[#9B221A]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 bg-[#9B221A] hover:bg-[#7D1B14] text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
              >
                Request Catering Quote
              </button>
            </form>
          )}

          {quotes.length > 0 && (
            <div className="mt-6 pt-5 border-t border-[#E4DDD3] space-y-2">
              <p className="text-xs font-semibold text-[#59504A]">Recent saved quote requests</p>
              <ul className="space-y-1.5 text-sm text-[#59504A] tabular-nums">
                {quotes.slice(0, 3).map((q) => (
                  <li key={q.id}>
                    #{q.id} · {q.eventDate} · {q.guests} guests ({q.serviceStyle})
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
