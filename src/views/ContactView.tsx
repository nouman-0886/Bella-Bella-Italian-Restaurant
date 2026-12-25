import { useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { ContactSubmission } from '../types/bella';

interface ContactViewProps {
  onSendMessage: (msg: ContactSubmission) => void;
}

export function ContactView({ onSendMessage }: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('General Question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 5) {
      setError('Please include your name, a valid email, and a brief message.');
      return;
    }
    setError('');
    onSendMessage({
      id: `MSG-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      topic,
      message: message.trim(),
      createdAt: new Date().toLocaleDateString('en-US'),
    });
    setSent(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-14">
      <header className="space-y-3 pb-6 border-b border-[#E4DDD3]">
        <p className="text-sm font-medium text-[#9B221A]">Midtown Tallahassee</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#1F1A17]">
          Visit &amp; Contact Us
        </h1>
        <p className="text-base text-[#59504A] max-w-2xl">
          Every contact detail is clickable for mobile, our full dinner hours are posted clearly,
          and you can message our team directly below.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left column: Contact Info, Hours & Clean Midtown Location Card */}
        <div className="lg:col-span-6 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h2 className="text-sm font-semibold text-[#1F1A17]">Call Us</h2>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="flex items-center gap-2 text-base font-medium text-[#9B221A] hover:text-[#7D1B14] tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{RESTAURANT_INFO.phoneDisplay}</span>
              </a>
              <p className="text-xs text-[#59504A]">Dining room &amp; takeout</p>
              <a
                href={RESTAURANT_INFO.cateringPhoneHref}
                className="flex items-center gap-2 text-sm font-medium text-[#1F1A17] hover:text-[#9B221A] tabular-nums pt-1"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#9B221A]" aria-hidden="true" />
                <span>Amy: {RESTAURANT_INFO.cateringPhoneDisplay}</span>
              </a>
              <p className="text-xs text-[#59504A]">Catering &amp; private dining</p>
            </div>

            <div className="space-y-2">
              <h2 className="text-sm font-semibold text-[#1F1A17]">Email &amp; Location</h2>
              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="flex items-center gap-2 text-sm font-medium text-[#1F1A17] hover:text-[#9B221A]"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#9B221A]" aria-hidden="true" />
                <span>{RESTAURANT_INFO.email}</span>
              </a>
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2 text-sm text-[#59504A] hover:text-[#1F1A17] pt-2"
              >
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#9B221A]" aria-hidden="true" />
                <span>
                  {RESTAURANT_INFO.addressLine1}
                  <br />
                  {RESTAURANT_INFO.addressLine2}
                </span>
              </a>
            </div>
          </div>

          {/* Complete weekly hours table */}
          <div className="space-y-3 pt-4 border-t border-[#E4DDD3]">
            <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">Dinner Hours</h2>
            <dl className="divide-y divide-[#E4DDD3] text-sm">
              {RESTAURANT_INFO.hoursSchedule.map((row) => (
                <div key={row.day} className="py-2.5 flex justify-between items-center">
                  <dt className="font-medium text-[#1F1A17]">{row.day}</dt>
                  <dd
                    className={`tabular-nums ${
                      row.hours === 'Closed' ? 'text-[#59504A]' : 'font-medium text-[#1F1A17]'
                    }`}
                  >
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Clean architectural Midtown Tallahassee street diagram linking to Google Maps */}
          <div className="bg-white border border-[#E4DDD3] rounded-xl overflow-hidden">
            <svg
              viewBox="0 0 560 220"
              className="w-full h-auto block bg-[#F2EDE6]"
              role="img"
              aria-label="Simplified street map showing Bella Bella at 123 East 5th Avenue near North Monroe Street in Midtown Tallahassee"
            >
              {/* Street grid */}
              <rect x="0" y="0" width="560" height="220" fill="#F2EDE6" />
              <line x1="0" y1="62" x2="560" y2="62" stroke="#FFFFFF" strokeWidth="14" />
              <line x1="0" y1="126" x2="560" y2="126" stroke="#FFFFFF" strokeWidth="18" />
              <line x1="0" y1="184" x2="560" y2="184" stroke="#FFFFFF" strokeWidth="12" />
              <line x1="145" y1="0" x2="145" y2="220" stroke="#FFFFFF" strokeWidth="22" />
              <line x1="340" y1="0" x2="340" y2="220" stroke="#FFFFFF" strokeWidth="14" />
              <line x1="465" y1="0" x2="465" y2="220" stroke="#FFFFFF" strokeWidth="12" />

              {/* Subtle block accents */}
              <rect x="165" y="76" width="155" height="34" rx="4" fill="#E6DFD4" />
              <rect x="355" y="76" width="95" height="34" rx="4" fill="#E6DFD4" />
              <rect x="165" y="142" width="155" height="30" rx="4" fill="#E6DFD4" />
              <rect x="42" y="76" width="82" height="34" rx="4" fill="#DCE2D7" />

              {/* Street labels */}
              <text x="145" y="28" fill="#59504A" fontSize="11" fontWeight="600" textAnchor="middle">
                N. MONROE ST
              </text>
              <text x="395" y="56" fill="#59504A" fontSize="10" fontWeight="600">
                E. 6th Ave
              </text>
              <text x="395" y="130" fill="#1F1A17" fontSize="11" fontWeight="700">
                E. 5th Ave
              </text>
              <text x="395" y="188" fill="#59504A" fontSize="10" fontWeight="600">
                E. 4th Ave
              </text>
              <text x="340" y="208" fill="#59504A" fontSize="10" fontWeight="600" textAnchor="middle">
                Gadsden St
              </text>

              {/* Location marker */}
              <circle cx="242" cy="126" r="18" fill="#9B221A" fillOpacity="0.16" />
              <circle cx="242" cy="126" r="8" fill="#9B221A" stroke="#FFFFFF" strokeWidth="3" />
              <rect x="180" y="74" width="124" height="28" rx="6" fill="#1F1A17" />
              <text x="242" y="92" fill="#FFFFFF" fontSize="12" fontWeight="600" textAnchor="middle">
                Bella Bella · 123 E 5th
              </text>
            </svg>
            <div className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
              <span className="text-[#59504A]">Just east of North Monroe in Midtown</span>
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#9B221A] hover:underline underline-offset-4 whitespace-nowrap"
              >
                <span>Open Directions</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Working contact form (missing from live site!) */}
        <div className="lg:col-span-6">
          {sent ? (
            <div className="bg-white border border-[#E4DDD3] rounded-xl p-8 space-y-4">
              <CheckCircle2 className="w-11 h-11 text-[#273B24]" strokeWidth={1.6} />
              <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
                Message received
              </h2>
              <p className="text-sm text-[#59504A] leading-relaxed">
                Thank you for reaching out to Bella Bella. For same-day table questions after 3:30
                PM, please call the dining room directly at{' '}
                <a href={RESTAURANT_INFO.phoneHref} className="font-semibold text-[#9B221A]">
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="px-5 py-2.5 bg-[#9B221A] hover:bg-[#7D1B14] text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-[#E4DDD3] rounded-xl p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
                  Send us a note
                </h2>
                <p className="text-sm text-[#59504A]">
                  Questions about allergens, private dining, or pantry jar orders?
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cnt-name"
                    className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="cnt-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E4DDD3] rounded-md"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cnt-phone"
                    className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                  >
                    Phone (optional)
                  </label>
                  <input
                    id="cnt-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(850) 555-0100"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E4DDD3] rounded-md"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cnt-email"
                  className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="cnt-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E4DDD3] rounded-md"
                />
              </div>

              <div>
                <label
                  htmlFor="cnt-topic"
                  className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                >
                  Topic
                </label>
                <select
                  id="cnt-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E4DDD3] rounded-md"
                >
                  <option>General Question</option>
                  <option>Allergy or Dietary Inquiry</option>
                  <option>Private Dining / Catering</option>
                  <option>Marinara Jar Wholesale / Orders</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="cnt-message"
                  className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="cnt-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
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
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
