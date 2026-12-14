import {ArrowUpRight, Check, X} from 'lucide-react';
import {AnimatePresence, motion, useScroll, useTransform} from 'motion/react';
import React, {useEffect, useRef, useState} from 'react';
import {
  HOTEL_CONTACT,
  HOTEL_ROOMS,
  HotelRoom,
  RoomCategory,
  formatNaira,
} from '../data/hotelData';
import {ResilientImage} from './ResilientImage';

interface RoomsShowcaseProps {
  selectedRoomId: HotelRoom['id'];
  onSelectRoom: (roomId: HotelRoom['id']) => void;
}

type FilterValue = 'all' | RoomCategory;

interface RoomSlideshowProps {
  room: HotelRoom;
  className?: string;
}

const RoomSlideshow: React.FC<RoomSlideshowProps> = ({room, className = ''}) => {
  const slides = room.images && room.images.length > 0 ? room.images : [room.image];
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
    if (slides.length <= 1) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 3600);

    return () => window.clearInterval(timer);
  }, [room.id, slides.length]);

  const currentSrc = slides[slideIndex % slides.length] ?? room.image;

  const imgClasses = [className, room.imageClassName].filter(Boolean).join(' ');

  if (slides.length === 1) {
    return (
      <ResilientImage
        src={currentSrc}
        alt={`${room.name} interior at Cavan Hotels`}
        fallbackTitle={room.name}
        fallbackSubtitle={`${formatNaira(room.pricePerNight)} / night`}
        className={imgClasses}
      />
    );
  }

  if (room.transitionMode === 'blend') {
    const activeSlide = slideIndex % slides.length;
    return (
      <div className="relative h-full w-full overflow-hidden">
        {slides.map((src, idx) => {
          const isCurrent = idx === activeSlide;
          return (
            <motion.div
              key={src}
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: isCurrent ? 1 : 1.04,
                filter: isCurrent ? 'blur(0px)' : 'blur(2px)',
              }}
              transition={{
                opacity: {duration: 1.25, ease: [0.4, 0, 0.2, 1]},
                scale: {duration: 1.4, ease: [0.16, 1, 0.3, 1]},
                filter: {duration: 1.1, ease: 'easeInOut'},
              }}
              style={{zIndex: isCurrent ? 2 : 1}}
              className="absolute inset-0 will-change-transform"
            >
              <ResilientImage
                src={src}
                alt={`${room.name} view ${idx + 1} at Cavan Hotels`}
                fallbackTitle={room.name}
                fallbackSubtitle={`${formatNaira(room.pricePerNight)} / night`}
                className={imgClasses}
              />
            </motion.div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSrc}
          initial={{opacity: 0, scale: 1.04}}
          animate={{opacity: 1, scale: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
          className="absolute inset-0"
        >
          <ResilientImage
            src={currentSrc}
            alt={`${room.name} view ${slideIndex + 1} at Cavan Hotels`}
            fallbackTitle={room.name}
            fallbackSubtitle={`${formatNaira(room.pricePerNight)} / night`}
            className={imgClasses}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

interface RoomCardProps {
  room: HotelRoom;
  index: number;
  isSelected: boolean;
  onInspect: () => void;
  onSelect: () => void;
}

const RoomCard: React.FC<RoomCardProps> = ({room, index, isSelected, onInspect, onSelect}) => {
  const cardRef = useRef<HTMLElement>(null);
  const {scrollYProgress} = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const isLeftCol = index % 2 === 0;

  return (
    <motion.article
      ref={cardRef}
      initial={{opacity: 0, x: isLeftCol ? -32 : 32, y: 24}}
      whileInView={{opacity: 1, x: 0, y: 0}}
      viewport={{once: true, amount: 0.18}}
      transition={{duration: 0.6, delay: (index % 2) * 0.08, ease: [0.16, 1, 0.3, 1]}}
      className={`group flex flex-col overflow-hidden rounded-xl border bg-[#FBF8F1] transition-transform duration-200 hover:-translate-y-1 ${
        isSelected ? 'border-[#D4AF37] shadow-md' : 'border-[#D9CEB8]'
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE3D2]">
        <motion.div style={{y: imageY}} className="h-[112%] w-full -mt-[6%] will-change-transform">
          <RoomSlideshow
            room={room}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </motion.div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 lg:p-8">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-2xl font-semibold tracking-tight text-[#042B28] sm:text-3xl">
              {room.name}
            </h3>
            <p className="text-lg font-semibold text-[#053B38] tabular-nums">
              {formatNaira(room.pricePerNight)}
              <span className="text-xs font-normal text-[#4F6B67]"> / night</span>
            </p>
          </div>

          <p className="mt-2 text-xs font-medium text-[#8E6B1E] tabular-nums">
            {room.bedType}
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            {room.sizeSqm} m²
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            Up to {room.maxGuests} Guests
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#365552]">{room.description}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3D9C4] pt-5">
          <button
            type="button"
            onClick={onInspect}
            className="min-h-[40px] text-sm font-medium text-[#053B38] underline decoration-[#D4AF37] underline-offset-4 transition-colors hover:text-[#8E6B1E] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            Room details
          </button>

          <button
            type="button"
            onClick={onSelect}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
              isSelected
                ? 'bg-[#D4AF37] text-[#042B28] hover:bg-[#E2BD53]'
                : 'bg-[#053B38] text-[#FAF5E8] hover:bg-[#074B46]'
            }`}
          >
            <span>{isSelected ? 'Selected for Stay' : 'Book This Room'}</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export const RoomsShowcase: React.FC<RoomsShowcaseProps> = ({selectedRoomId, onSelectRoom}) => {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [inspectingRoom, setInspectingRoom] = useState<HotelRoom | null>(null);

  const visibleRooms =
    filter === 'all' ? HOTEL_ROOMS : HOTEL_ROOMS.filter((room) => room.category === filter);

  return (
    <section id="rooms" className="bg-[#F6F1E6] py-20 lg:py-28 text-[#053B38] overflow-x-clip">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Interactive Filter Controls */}
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col gap-6 border-b border-[#D5C9B0] pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#8E6B1E]">Our Accommodations</p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#042B28] sm:text-5xl">
              Suites &amp; Rooms tailored for rest
            </h2>
            <p className="mt-3 text-base text-[#365552]">
              Check-in and check-out are observed at {HOTEL_CONTACT.checkInOutTime} daily. Every
              tier includes 24/7 power, fiber WiFi, and gated security.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter room categories"
            className="inline-flex items-center gap-1 self-start rounded-lg border border-[#D5C9B0] bg-[#EAE3D2] p-1 md:self-auto"
          >
            {[
              {id: 'all' as FilterValue, label: 'All Rooms'},
              {id: 'suite' as FilterValue, label: 'Suites'},
              {id: 'room' as FilterValue, label: 'Deluxe & Standard'},
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  filter === tab.id
                    ? 'bg-[#053B38] text-[#FAF5E8] shadow-sm'
                    : 'text-[#365552] hover:text-[#042B28]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Uniform 2-Column Editorial Grid with Alternating Parallax Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {visibleRooms.map((room, idx) => (
            <RoomCard
              key={room.id}
              room={room}
              index={idx}
              isSelected={room.id === selectedRoomId}
              onInspect={() => setInspectingRoom(room)}
              onSelect={() => onSelectRoom(room.id)}
            />
          ))}
        </div>
      </div>

      {/* Room Inspection Drawer Modal */}
      <AnimatePresence>
        {inspectingRoom && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#042B28]/75 p-4 backdrop-blur-xs"
            onClick={() => setInspectingRoom(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="room-modal-title"
              initial={{opacity: 0, y: 16, scale: 0.97}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: 12, scale: 0.97}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#D4AF37]/40 bg-[#FBF8F1] text-[#053B38] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close room details"
                onClick={() => setInspectingRoom(null)}
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#042B28]/85 text-[#FAF5E8] transition-colors hover:bg-[#042B28] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE3D2]">
                <RoomSlideshow room={inspectingRoom} className="h-full w-full object-cover" />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 id="room-modal-title" className="font-serif text-3xl font-semibold text-[#042B28]">
                    {inspectingRoom.name}
                  </h3>
                  <p className="text-xl font-semibold text-[#053B38] tabular-nums">
                    {formatNaira(inspectingRoom.pricePerNight)}
                    <span className="text-xs font-normal text-[#4F6B67]"> / night</span>
                  </p>
                </div>

                <p className="mt-2 text-xs font-medium text-[#8E6B1E] tabular-nums">
                  {inspectingRoom.bedType} · {inspectingRoom.sizeSqm} m² · Check-in/out{' '}
                  {HOTEL_CONTACT.checkInOutTime}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#365552]">
                  {inspectingRoom.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {inspectingRoom.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-[#042B28]">
                      <Check className="h-4 w-4 shrink-0 text-[#8E6B1E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex justify-end gap-3 border-t border-[#E3D9C4] pt-5">
                  <button
                    type="button"
                    onClick={() => setInspectingRoom(null)}
                    className="min-h-[44px] rounded-md border border-[#D5C9B0] px-5 py-2.5 text-sm font-medium text-[#053B38] hover:bg-[#EAE3D2] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = inspectingRoom.id;
                      setInspectingRoom(null);
                      onSelectRoom(targetId);
                    }}
                    className="min-h-[44px] rounded-md bg-[#053B38] px-6 py-2.5 text-sm font-semibold text-[#FAF5E8] hover:bg-[#074B46] cursor-pointer"
                  >
                    Reserve {inspectingRoom.name}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
