import {ArrowDownRight, ChevronDown, ChevronRight} from 'lucide-react';
import {motion, useScroll, useTransform} from 'motion/react';
import React, {useRef} from 'react';
import {HERO_IMAGE} from '../data/hotelData';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  onQuickReserve: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({onQuickReserve}) => {
  const heroRef = useRef<HTMLElement>(null);
  const {scrollYProgress} = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '24%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.18]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0px', '96px']);
  const ruleScaleX = useTransform(scrollYProgress, [0, 0.5], [1, 0.35]);

  return (
    <section id="top" ref={heroRef} className="relative bg-[#042B28] text-[#FAF5E8]">
      {/* Full-Viewport Cinematic Parallax Arrival */}
      <div className="relative flex min-h-[92vh] items-end overflow-hidden pt-32 pb-20 lg:pb-24">
        <motion.div
          style={{y: imageY, scale: imageScale}}
          className="absolute inset-0 will-change-transform"
        >
          <ResilientImage
            src={HERO_IMAGE}
            alt="Cavan Hotels contemporary brick and glass facade and courtyard in Benin City"
            loading="eager"
            fallbackTitle="Cavan Hotels"
            fallbackSubtitle="Irhirhi · Benin City"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* Emerald Teal Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#042B28]/95 via-[#042B28]/60 to-[#053B38]/35"
        />

        <motion.div
          style={{opacity: contentOpacity, y: contentY}}
          className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10"
        >
          <div className="max-w-3xl">
            <motion.p
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
              className="text-sm font-medium tracking-wide text-[#E5C76B]"
            >
              Irhirhi &amp; Oka · Benin City, Edo State
            </motion.p>

            <motion.h1
              initial={{opacity: 0, y: 24}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
              className="mt-4 font-serif text-[clamp(2.85rem,6vw,5.25rem)] font-medium leading-[1.02] tracking-tight text-[#FAF5E8]"
            >
              Where comfort meets luxury
            </motion.h1>

            <motion.div
              style={{scaleX: ruleScaleX, transformOrigin: '0% 50%'}}
              initial={{scaleX: 0}}
              animate={{scaleX: 1}}
              transition={{duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
              className="mt-6 h-px w-28 bg-[#D4AF37]"
            />

            <motion.p
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#E9E4D6]/95 sm:text-lg"
            >
              A beautiful and exquisitely furnished boutique hotel in the heart of Benin City.
            </motion.p>

            <motion.div
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1]}}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onQuickReserve}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#042B28] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E2BD53] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5E8]"
              >
                <span>Reserve Your Stay</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <a
                href="#rooms"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#D4AF37]/45 bg-[#053B38]/60 px-6 py-3 text-sm font-medium text-[#FAF5E8] whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-150 hover:bg-[#074A45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <span>Explore Suites</span>
                <ChevronRight className="h-4 w-4 text-[#E5C76B]" />
              </a>
            </motion.div>
          </div>

          {/* Scroll Discovery Cue */}
          <motion.a
            href="#story"
            aria-label="Scroll to discover Cavan Hotels"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{delay: 0.55, duration: 0.6}}
            className="mt-12 inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#E5C76B]/90 hover:text-[#E5C76B]"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{y: [0, 5, 0]}}
              transition={{repeat: Infinity, duration: 1.8, ease: 'easeInOut'}}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
