/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {MotionConfig} from 'motion/react';
import {useEffect, useState} from 'react';
import {AmenitiesBento} from './components/AmenitiesBento';
import {BookingSection} from './components/BookingSection';
import {HeroSection} from './components/HeroSection';
import {LocationFooter} from './components/LocationFooter';
import {Navbar} from './components/Navbar';
import {PinnedStorySection} from './components/PinnedStorySection';
import {RoomsShowcase} from './components/RoomsShowcase';
import {TestimonialsSection} from './components/TestimonialsSection';
import {WhatsAppChatWidget} from './components/WhatsAppChatWidget';
import {HotelRoom, getTomorrowIsoDate} from './data/hotelData';

export default function App() {
  const [checkInDate, setCheckInDate] = useState<string>(getTomorrowIsoDate);
  const [nights, setNights] = useState<number>(2);
  const [selectedRoomId, setSelectedRoomId] = useState<HotelRoom['id']>('executive-suite');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const scrollToReservation = () => {
    const target = document.getElementById('reserve');
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleSelectRoom = (roomId: HotelRoom['id']) => {
    setSelectedRoomId(roomId);
    scrollToReservation();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F1E6] text-[#053B38]">
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar onReserveClick={scrollToReservation} />

        <main>
          <HeroSection onQuickReserve={scrollToReservation} />

          <PinnedStorySection />

          <RoomsShowcase selectedRoomId={selectedRoomId} onSelectRoom={handleSelectRoom} />

          <AmenitiesBento />

          <TestimonialsSection />

          <BookingSection
            checkInDate={checkInDate}
            nights={nights}
            selectedRoomId={selectedRoomId}
            onChangeCheckIn={setCheckInDate}
            onChangeNights={setNights}
            onChangeRoom={setSelectedRoomId}
          />
        </main>

        <LocationFooter />

        <WhatsAppChatWidget />
      </div>
    </MotionConfig>
  );
}
