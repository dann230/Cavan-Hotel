import {motion, useScroll, useTransform} from 'motion/react';
import React, {useRef, useState} from 'react';
import {DINING_BAR_IMAGE, HOTEL_AMENITIES, HOTEL_CONTACT} from '../data/hotelData';
import {ResilientImage} from './ResilientImage';

export const AmenitiesBento: React.FC = () => {
  const mediaRef = useRef<HTMLDivElement>(null);
  const [marqueePaused, setMarqueePaused] = useState(false);

  const {scrollYProgress} = useScroll({
    target: mediaRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.02, 1.08]);

  const marqueeItems = [...HOTEL_AMENITIES, ...HOTEL_AMENITIES];

  return (
    <section id="amenities" className="bg-[#EAE3D2] py-16 lg:py-24 text-[#053B38] overflow-x-clip">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Compact Editorial Dining & Sanctuary Split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <motion.div
            ref={mediaRef}
            initial={{opacity: 0, clipPath: 'inset(6% 0% 6% 0%)'}}
            whileInView={{opacity: 1, clipPath: 'inset(0% 0% 0% 0%)'}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
            className="relative overflow-hidden rounded-xl border border-[#D4AF37]/35 bg-[#042B28] lg:col-span-7"
          >
            <div className="relative h-full min-h-[300px] sm:min-h-[360px] overflow-hidden">
              <motion.div
                style={{y: imageY, scale: imageScale}}
                className="absolute inset-[-8%] will-change-transform"
              >
                <ResilientImage
                  src={DINING_BAR_IMAGE}
                  alt="Cavan Hotels restaurant and bar lounge with plush upholstered seating and warm architectural ceiling lighting"
                  fallbackTitle="Restaurant & Outdoor Bar"
                  fallbackSubtitle="Cavan Hotels · Benin City"
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#042B28]/85 via-[#042B28]/25 to-transparent"
              />
              <motion.div
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.3}}
                transition={{duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1]}}
                className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8"
              >
                <p className="text-xs font-medium text-[#E5C76B]">
                  Dining &amp; Evening Sanctuary
                </p>
                <h2 className="mt-2 max-w-md font-serif text-3xl font-medium leading-tight text-[#FAF5E8] sm:text-4xl">
                  Restaurant, Outdoor Bar &amp; 24-Hour Comfort
                </h2>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, x: 24}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between rounded-xl border border-[#D4AF37]/40 bg-[#FBF8F1] p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <p className="text-sm font-semibold text-[#8E6B1E]">Included With Every Stay</p>
              <h3 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#042B28]">
                Six pillars of effortless comfort
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#365552]">
                Savor freshly prepared Nigerian and continental plates at our in-house restaurant,
                unwind with chilled drinks at the outdoor bar, or order discreetly to your suite.
                Every guest enjoys uninterrupted 24/7 power, fiber WiFi, and round-the-clock
                security.
              </p>
            </div>

            <div className="mt-6 border-t border-[#E3D9C4] pt-4 text-xs text-[#365552] tabular-nums">
              Daily Check-in &amp; Check-out:{' '}
              <strong className="text-[#042B28]">{HOTEL_CONTACT.checkInOutTime}</strong>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width Horizontal Amenities Marquee */}
      <div
        className="relative mt-10 overflow-hidden border-y border-[#D4AF37]/30 bg-[#042B28] py-6"
        onMouseEnter={() => setMarqueePaused(true)}
        onMouseLeave={() => setMarqueePaused(false)}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#042B28] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#042B28] to-transparent"
        />

        <motion.div
          className="flex w-max gap-6 px-3"
          animate={marqueePaused ? undefined : {x: ['0%', '-50%']}}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 28,
              ease: 'linear',
            },
          }}
        >
          {marqueeItems.map((amenity, idx) => {
            const displayIndex = (idx % HOTEL_AMENITIES.length) + 1;
            return (
              <div
                key={`${amenity.id}-${idx}`}
                className="flex w-[290px] sm:w-[320px] shrink-0 flex-col justify-between rounded-lg border border-[#D4AF37]/30 bg-[#053B38] p-5 text-[#FAF5E8]"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xs font-semibold text-[#E5C76B] tabular-nums">
                    0{displayIndex}.
                  </span>
                  <h4 className="font-serif text-xl font-medium text-[#FAF5E8]">
                    {amenity.title}
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#CFE0DC]">{amenity.summary}</p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
