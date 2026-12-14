import {CheckCircle2, ExternalLink, Mail, MessageCircle, Minus, Plus} from 'lucide-react';
import {motion} from 'motion/react';
import React, {useEffect, useMemo, useState} from 'react';
import {
  HOTEL_CONTACT,
  HOTEL_LOGO,
  HOTEL_ROOMS,
  HotelRoom,
  addNightsToDate,
  formatNaira,
  formatReadableDate,
  getTodayIsoDate,
} from '../data/hotelData';

interface BookingSectionProps {
  checkInDate: string;
  nights: number;
  selectedRoomId: HotelRoom['id'];
  onChangeCheckIn: (value: string) => void;
  onChangeNights: (value: number) => void;
  onChangeRoom: (value: HotelRoom['id']) => void;
}

interface ConfirmedReservation {
  reference: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  roomId: string;
  roomName: string;
  pricePerNight: number;
  totalAmount: number;
  fullName: string;
  email: string;
  phone: string;
  whatsappDelivered: boolean;
  waUrl: string;
  mailtoUrl: string;
}

const STORAGE_KEY = 'cavan_hotels_last_reservation';

export const BookingSection: React.FC<BookingSectionProps> = ({
  checkInDate,
  nights,
  selectedRoomId,
  onChangeCheckIn,
  onChangeNights,
  onChangeRoom,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmedReservation | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ConfirmedReservation;
        if (parsed && parsed.reference) {
          setConfirmation(parsed);
        }
      }
    } catch {
      // Ignore storage parsing errors
    }
  }, []);

  const selectedRoom = useMemo(
    () => HOTEL_ROOMS.find((room) => room.id === selectedRoomId) ?? HOTEL_ROOMS[0],
    [selectedRoomId],
  );

  const checkOutDate = useMemo(() => addNightsToDate(checkInDate, nights), [checkInDate, nights]);
  const estimatedTotal = selectedRoom.pricePerNight * nights;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!checkInDate) {
      setErrorMessage('Please select your preferred check-in date.');
      return;
    }
    if (fullName.trim().length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setErrorMessage('Please enter a valid telephone number.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          checkInDate,
          nights,
          roomId: selectedRoomId,
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(data.error || 'Could not process reservation request.');
        return;
      }

      const confirmed: ConfirmedReservation = {
        ...data.reservation,
        waUrl: data.waUrl,
        mailtoUrl: data.mailtoUrl,
      };
      setConfirmation(confirmed);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(confirmed));
      } catch {
        // Ignore storage quota errors
      }
    } catch {
      setErrorMessage('Network error while submitting your reservation. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartNewBooking = () => {
    setConfirmation(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section id="reserve" className="bg-[#F6F1E6] py-20 lg:py-28 text-[#053B38]">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="text-center"
        >
          <p className="text-sm font-semibold text-[#8E6B1E]">Reservations Desk</p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#042B28] sm:text-5xl">
            Reserve your stay at Cavan Hotels
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#365552]">
            Complete your stay details below to generate an instant booking request and send it
            directly to our reception desk via WhatsApp or email.
          </p>
        </motion.div>

        <motion.div
          initial={{opacity: 0, y: 32, scale: 0.98}}
          whileInView={{opacity: 1, y: 0, scale: 1}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
          className="mt-10 rounded-xl border border-[#D4AF37]/45 bg-[#FBF8F1] p-6 sm:p-10 shadow-sm"
        >
          {confirmation ? (
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#053B38]" />
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#8E6B1E]">
                        Reservation Request Ready · {confirmation.reference}
                      </p>
                      <h3 className="mt-1 font-serif text-3xl font-medium text-[#042B28]">
                        Thank you, {confirmation.fullName}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#365552]">
                        {confirmation.whatsappDelivered
                          ? 'Your reservation request has been sent to Cavan Hotels reception on WhatsApp. You may also keep a copy or follow up below.'
                          : 'Your reservation summary is prepared. Send it in one tap to Cavan Hotels reception on WhatsApp or via email to lock in your room.'}
                      </p>
                    </div>
                  </div>

                  <img
                    src={HOTEL_LOGO}
                    alt="Cavan Hotels emblem"
                    className="hidden sm:block h-14 w-14 rounded-lg border border-[#D4AF37]/50 object-cover shrink-0"
                  />
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#E3D9C4] py-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#4F6B67]">Room Type</dt>
                    <dd className="mt-0.5 font-semibold text-[#042B28]">{confirmation.roomName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4F6B67]">Estimated Stay Total</dt>
                    <dd className="mt-0.5 font-semibold text-[#042B28] tabular-nums">
                      {formatNaira(confirmation.totalAmount)} ({confirmation.nights}{' '}
                      {confirmation.nights === 1 ? 'night' : 'nights'})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4F6B67]">Check-in (12:00 PM)</dt>
                    <dd className="mt-0.5 font-medium text-[#042B28] tabular-nums">
                      {formatReadableDate(confirmation.checkInDate)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4F6B67]">Check-out (12:00 PM)</dt>
                    <dd className="mt-0.5 font-medium text-[#042B28] tabular-nums">
                      {formatReadableDate(confirmation.checkOutDate)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4F6B67]">Email Address</dt>
                    <dd className="mt-0.5 font-medium text-[#042B28]">{confirmation.email}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4F6B67]">Telephone</dt>
                    <dd className="mt-0.5 font-medium text-[#042B28] tabular-nums">
                      {confirmation.phone}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={confirmation.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#053B38] px-5 py-2.5 text-sm font-semibold text-[#FAF5E8] transition-colors hover:bg-[#074B46]"
                >
                  <MessageCircle className="h-4 w-4 text-[#E5C76B]" />
                  <span>Send via WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={confirmation.mailtoUrl}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#D4AF37]/60 bg-[#F6F1E6] px-5 py-2.5 text-sm font-medium text-[#042B28] transition-colors hover:bg-[#EAE3D2]"
                >
                  <Mail className="h-4 w-4 text-[#8E6B1E]" />
                  <span>Send via Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleStartNewBooking}
                  className="min-h-[44px] px-3 text-sm font-medium text-[#365552] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#042B28] cursor-pointer"
                >
                  Modify or book another room
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
                >
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-sm font-medium text-[#042B28]">
                  <span>Check-in date</span>
                  <input
                    type="date"
                    required
                    min={getTodayIsoDate()}
                    value={checkInDate}
                    onChange={(e) => onChangeCheckIn(e.target.value)}
                    className="min-h-[44px] w-full rounded-md border border-[#D5C9B0] bg-[#F6F1E6]/70 px-3.5 py-2 text-sm text-[#042B28] tabular-nums focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  />
                </label>

                <div className="flex flex-col gap-1.5 text-sm font-medium text-[#042B28]">
                  <span>Number of nights</span>
                  <div className="flex min-h-[44px] items-center justify-between rounded-md border border-[#D5C9B0] bg-[#F6F1E6]/70 px-2">
                    <button
                      type="button"
                      aria-label="Decrease number of nights"
                      onClick={() => onChangeNights(Math.max(1, nights - 1))}
                      className="flex h-9 w-9 items-center justify-center rounded text-[#053B38] hover:bg-[#EAE3D2] cursor-pointer"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="text-sm font-semibold text-[#042B28] tabular-nums">
                      {nights} {nights === 1 ? 'Night' : 'Nights'}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase number of nights"
                      onClick={() => onChangeNights(Math.min(30, nights + 1))}
                      className="flex h-9 w-9 items-center justify-center rounded text-[#053B38] hover:bg-[#EAE3D2] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <label className="flex flex-col gap-1.5 text-sm font-medium text-[#042B28]">
                <span>Room type</span>
                <select
                  value={selectedRoomId}
                  onChange={(e) => onChangeRoom(e.target.value as HotelRoom['id'])}
                  className="min-h-[44px] w-full rounded-md border border-[#D5C9B0] bg-[#F6F1E6]/70 px-3.5 py-2 text-sm text-[#042B28] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                >
                  {HOTEL_ROOMS.map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.name} — {formatNaira(room.pricePerNight)} / night
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-medium text-[#042B28]">
                <span>Full names</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Osaro Edegbe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="min-h-[44px] w-full rounded-md border border-[#D5C9B0] bg-[#F6F1E6]/70 px-3.5 py-2 text-sm text-[#042B28] placeholder:text-[#6B807C] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-sm font-medium text-[#042B28]">
                  <span>Email address</span>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-h-[44px] w-full rounded-md border border-[#D5C9B0] bg-[#F6F1E6]/70 px-3.5 py-2 text-sm text-[#042B28] placeholder:text-[#6B807C] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-sm font-medium text-[#042B28]">
                  <span>Telephone</span>
                  <input
                    type="tel"
                    required
                    placeholder="+234 800 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="min-h-[44px] w-full rounded-md border border-[#D5C9B0] bg-[#F6F1E6]/70 px-3.5 py-2 text-sm text-[#042B28] tabular-nums placeholder:text-[#6B807C] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  />
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E3D9C4] pt-5 text-sm">
                <span className="text-[#4F6B67] tabular-nums">
                  Check-out: <strong className="text-[#042B28]">{formatReadableDate(checkOutDate)}</strong> at{' '}
                  {HOTEL_CONTACT.checkInOutTime}
                </span>
                <span className="font-semibold text-[#042B28] tabular-nums">
                  Total: {formatNaira(estimatedTotal)}
                </span>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[48px] w-full rounded-md bg-[#053B38] px-6 py-3 text-sm font-semibold text-[#FAF5E8] transition-colors hover:bg-[#074B46] disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  {submitting ? 'Preparing Reservation…' : 'Confirm Reservation Request'}
                </button>
                <p className="mt-2.5 text-center text-xs text-[#4F6B67]">
                  Check-in &amp; check-out: {HOTEL_CONTACT.checkInOutTime}. Direct reception line:{' '}
                  <span className="tabular-nums text-[#042B28]">{HOTEL_CONTACT.phoneDisplay}</span>.
                </p>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
