import {Clock, Mail, MapPin, Phone} from 'lucide-react';
import {motion} from 'motion/react';
import React from 'react';
import {HOTEL_CONTACT, HOTEL_LOGO} from '../data/hotelData';
import {HotelLocationMap} from './HotelLocationMap';

export const LocationFooter: React.FC = () => {
  return (
    <footer id="location" className="border-t border-[#D4AF37]/30 bg-[#042B28] text-[#FAF5E8]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-12 border-b border-[#D4AF37]/25 pb-16 lg:grid-cols-12 lg:items-center">
          {/* Left: Hotel Identity, Addresses & Direct Contacts */}
          <motion.div
            initial={{opacity: 0, x: -24}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-4">
              <img
                src={HOTEL_LOGO}
                alt="Cavan Hotel official emblem"
                className="h-20 w-20 rounded-xl border border-[#D4AF37]/45 bg-[#053B38] object-cover shrink-0"
              />
              <div>
                <p className="text-sm font-medium text-[#E5C76B]">Visit Us in Benin City</p>
                <h2 className="mt-1 font-serif text-3xl font-medium tracking-tight text-[#FAF5E8] sm:text-4xl">
                  {HOTEL_CONTACT.brandName}
                </h2>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#CFE0DC]">
              {HOTEL_CONTACT.tagline}. Quietly situated off Ogunmwenyi Road between Irhirhi and
              Oka, offering serene hospitality, fine dining, and uninterrupted comfort in Edo State.
            </p>

            <div className="mt-7 space-y-4 border-t border-[#D4AF37]/20 pt-6">
              <div className="flex items-start gap-3 text-sm text-[#EFE8D6]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <div className="space-y-1">
                  <p>{HOTEL_CONTACT.streetAddress}</p>
                  <p className="text-[#B8CEC9]">{HOTEL_CONTACT.postalAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#EFE8D6]">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <p className="tabular-nums">
                  Check-in / Check-out:{' '}
                  <span className="font-semibold text-[#FAF5E8]">
                    {HOTEL_CONTACT.checkInOutTime}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                <a
                  href={`tel:${HOTEL_CONTACT.phoneDisplay.replace(/\s+/g, '')}`}
                  className="inline-flex min-h-[40px] items-center gap-2.5 text-sm text-[#EFE8D6] transition-colors hover:text-[#E5C76B] tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{HOTEL_CONTACT.phoneDisplay}</span>
                </a>

                <a
                  href={`mailto:${HOTEL_CONTACT.email}`}
                  className="inline-flex min-h-[40px] items-center gap-2.5 text-sm text-[#EFE8D6] transition-colors hover:text-[#E5C76B]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{HOTEL_CONTACT.email}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Embedded Rectangular Interactive Google Map */}
          <motion.div
            initial={{opacity: 0, x: 24, scale: 0.98}}
            whileInView={{opacity: 1, x: 0, scale: 1}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <HotelLocationMap />
          </motion.div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-[#9DB8B2] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {HOTEL_CONTACT.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#rooms" className="hover:text-[#E5C76B] transition-colors">
              Suites &amp; Rooms
            </a>
            <a href="#story" className="hover:text-[#E5C76B] transition-colors">
              Experience
            </a>
            <a href="#amenities" className="hover:text-[#E5C76B] transition-colors">
              Amenities
            </a>
            <a href="#reserve" className="hover:text-[#E5C76B] transition-colors">
              Reserve
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
