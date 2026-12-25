import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { ReservationRecord } from '../types/bella';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (record: ReservationRecord) => void;
}

const TIME_SLOTS = ['4:30 PM', '5:15 PM', '6:00 PM', '6:45 PM', '7:30 PM', '8:15 PM'];

function getDefaultTuesdayToSaturday(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (d.getDay() === 0 || d.getDay() === 1) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split('T')[0];
}

export function ReservationModal({ isOpen, onClose, onConfirm }: ReservationModalProps) {
  const [date, setDate] = useState(getDefaultTuesdayToSaturday);
  const [time, setTime] = useState('6:45 PM');
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState<ReservationRecord['seating']>('Dining Room');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  if (!isOpen) return null;

  const handleClose = () => {
    setError('');
    setConfirmed(null);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const chosen = new Date(`${date}T12:00:00`);
    if (chosen.getDay() === 0 || chosen.getDay() === 1) {
      setError('Bella Bella is closed Sunday and Monday. Please choose Tuesday through Saturday.');
      return;
    }
    if (!name.trim() || !email.includes('@') || phone.replace(/\D/g, '').length < 7) {
      setError('Please enter your name, a valid email, and phone number.');
      return;
    }
    setError('');
    const record: ReservationRecord = {
      id: `TBL-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      seating,
      notes: notes.trim(),
      createdAt: new Date().toLocaleDateString('en-US'),
    };
    onConfirm(record);
    setConfirmed(record);
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Reserve a table"
    >
      <div
        className="fixed inset-0 bg-[#1F1A17]/55 backdrop-blur-[1px]"
        onClick={handleClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#FAF8F5] rounded-xl shadow-2xl border border-[#E4DDD3]">
        <div className="px-6 py-4 border-b border-[#E4DDD3] bg-white flex items-center justify-between sticky top-0">
          <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">Reserve a Table</h2>
          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 rounded-md flex items-center justify-center text-[#59504A] hover:text-[#1F1A17] hover:bg-[#F2EDE6] cursor-pointer"
            aria-label="Close reservation dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {confirmed ? (
            <div className="py-4 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 mx-auto text-[#273B24]" strokeWidth={1.6} />
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#59504A] tabular-nums">
                  Confirmation #{confirmed.id}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#1F1A17]">
                  We’ll save your table, {confirmed.name}
                </h3>
                <p className="text-sm text-[#59504A]">
                  Requested for {confirmed.guests} {confirmed.guests === 1 ? 'guest' : 'guests'} on{' '}
                  <span className="tabular-nums">{confirmed.date}</span> at{' '}
                  <span className="tabular-nums">{confirmed.time}</span> ({confirmed.seating}).
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex justify-center px-6 py-2.5 bg-[#9B221A] hover:bg-[#7D1B14] text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-[#59504A]">
                Dinner service runs Tuesday – Saturday, 4:00 PM – 9:30 PM at 123 East 5th Avenue.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                  >
                    Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#E4DDD3] rounded-md tabular-nums"
                  />
                </div>
                <div>
                  <label
                    htmlFor="res-guests"
                    className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                  >
                    Party size
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#E4DDD3] rounded-md tabular-nums"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-[#1F1A17] mb-1.5">
                  Preferred time
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`py-2 text-sm rounded-md border transition-colors tabular-nums cursor-pointer ${
                        time === slot
                          ? 'bg-[#273B24] text-white border-[#273B24] font-medium'
                          : 'bg-white text-[#1F1A17] border-[#E4DDD3] hover:bg-[#F2EDE6]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-[#1F1A17] mb-1.5">Seating</span>
                <div className="grid grid-cols-3 gap-1 p-1 bg-[#F2EDE6] rounded-md">
                  {(['Dining Room', 'Bar & Lounge', 'No Preference'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSeating(opt)}
                      className={`py-1.5 px-2 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                        seating === opt
                          ? 'bg-white text-[#1F1A17] shadow-sm'
                          : 'text-[#59504A] hover:text-[#1F1A17]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#E4DDD3] rounded-md"
                  />
                </div>
                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                  >
                    Phone
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(850) 555-0142"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#E4DDD3] rounded-md"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-email"
                  className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="res-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-[#E4DDD3] rounded-md"
                />
              </div>

              <div>
                <label
                  htmlFor="res-notes"
                  className="block text-sm font-medium text-[#1F1A17] mb-1.5"
                >
                  Allergies or occasion notes (optional)
                </label>
                <textarea
                  id="res-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Birthday dessert, gluten-free pasta request, high chair..."
                  className="w-full px-3.5 py-2 text-sm bg-white border border-[#E4DDD3] rounded-md"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-[#9B221A]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-[#9B221A] hover:bg-[#7D1B14] text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
              >
                Request Reservation
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
