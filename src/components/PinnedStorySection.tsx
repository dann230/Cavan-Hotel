import {AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform} from 'motion/react';
import React, {useRef, useState} from 'react';
import {STORY_CHAPTERS, StoryChapter} from '../data/hotelData';
import {ResilientImage} from './ResilientImage';

interface ChapterBlockProps {
  chapter: StoryChapter;
  index: number;
  isActive: boolean;
  onActivate: () => void;
}

const ChapterBlock: React.FC<ChapterBlockProps> = ({chapter, index, isActive, onActivate}) => {
  return (
    <motion.article
      initial={{opacity: 0, x: -28}}
      whileInView={{opacity: isActive ? 1 : 0.6, x: 0}}
      viewport={{once: false, amount: 0.4}}
      transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
      onViewportEnter={onActivate}
      onClick={onActivate}
      className={`cursor-pointer border-t border-[#D4AF37]/25 py-12 lg:py-20 transition-opacity duration-300 ${
        isActive ? 'opacity-100' : 'opacity-45 hover:opacity-80'
      }`}
    >
      <div className="flex items-baseline gap-4">
        <span className="font-serif text-lg text-[#E5C76B] tabular-nums">{chapter.index}.</span>
        <h3 className="font-serif text-3xl font-medium tracking-tight text-[#FAF5E8] sm:text-4xl">
          {chapter.title}
        </h3>
      </div>

      <p className="mt-3 text-sm font-medium tracking-wide text-[#E5C76B]">{chapter.subtitle}</p>

      <p className="mt-4 max-w-xl text-base leading-relaxed text-[#D7E4E1]">
        {chapter.description}
      </p>

      {/* Mobile inline reveal photograph with varied transitions per chapter */}
      <motion.div
        initial={
          index === 0
            ? {opacity: 0, y: 28, scale: 0.96}
            : index === 1
              ? {opacity: 0, x: 32}
              : {opacity: 0, scale: 1.06}
        }
        whileInView={{opacity: 1, y: 0, x: 0, scale: 1}}
        viewport={{once: true, amount: 0.25}}
        transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
        className="mt-6 overflow-hidden rounded-lg border border-[#D4AF37]/30 lg:hidden"
      >
        <div className="aspect-[16/10] w-full overflow-hidden">
          <ResilientImage
            src={chapter.image}
            alt={chapter.imageAlt}
            fallbackTitle={chapter.title}
            fallbackSubtitle={chapter.detailLabel}
            className="h-full w-full object-cover"
          />
        </div>
        <p className="bg-[#053B38] px-4 py-2.5 text-xs text-[#CFE0DC]">{chapter.detailLabel}</p>
      </motion.div>
    </motion.article>
  );
};

export const PinnedStorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.33) {
      setActiveIndex(0);
    } else if (latest < 0.67) {
      setActiveIndex(1);
    } else {
      setActiveIndex(2);
    }
  });

  const frameParallaxY = useTransform(scrollYProgress, [0, 1], ['18px', '-18px']);
  const frameTilt = useTransform(scrollYProgress, [0, 0.5, 1], ['-1.2deg', '0deg', '1.2deg']);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  const activeChapter = STORY_CHAPTERS[activeIndex] ?? STORY_CHAPTERS[0];

  const getTransitionVariants = (index: number) => {
    if (index === 0) {
      return {
        initial: {opacity: 0, clipPath: 'inset(12% 0% 0% 0%)', scale: 1.07},
        animate: {opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1},
        exit: {opacity: 0, clipPath: 'inset(0% 0% 10% 0%)', scale: 0.98},
      };
    }
    if (index === 1) {
      return {
        initial: {opacity: 0, x: 48, scale: 1.03},
        animate: {opacity: 1, x: 0, scale: 1},
        exit: {opacity: 0, x: -48, scale: 0.98},
      };
    }
    return {
      initial: {opacity: 0, y: 36, scale: 1.08},
      animate: {opacity: 1, y: 0, scale: 1},
      exit: {opacity: 0, y: -32, scale: 0.98},
    };
  };

  const transitionState = getTransitionVariants(activeIndex);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative bg-[#042B28] text-[#FAF5E8] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-2xl pb-10 lg:pb-14"
        >
          <p className="text-sm font-medium text-[#E5C76B]">The Cavan Experience</p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-tight text-[#FAF5E8] sm:text-5xl">
            Designed for quiet luxury from arrival to departure
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Narrative Chapters */}
          <div className="lg:col-span-5">
            {STORY_CHAPTERS.map((chapter, index) => (
              <ChapterBlock
                key={chapter.id}
                chapter={chapter}
                index={index}
                isActive={activeIndex === index}
                onActivate={() => setActiveIndex(index)}
              />
            ))}
          </div>

          {/* Right Column: Pinned Sticky Architectural Viewport (Desktop) */}
          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-24">
            <motion.div
              style={{y: frameParallaxY, rotateZ: frameTilt}}
              className="relative overflow-hidden rounded-xl border border-[#D4AF37]/30 bg-[#053B38] shadow-2xl"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChapter.id}
                    initial={transitionState.initial}
                    animate={transitionState.animate}
                    exit={transitionState.exit}
                    transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
                    className="absolute inset-0"
                  >
                    <ResilientImage
                      src={activeChapter.image}
                      alt={activeChapter.imageAlt}
                      fallbackTitle={activeChapter.title}
                      fallbackSubtitle={activeChapter.detailLabel}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#042B28]/90 via-[#042B28]/25 to-transparent"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute bottom-0 left-0 right-0 z-10 flex items-end justify-between gap-6 p-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeChapter.id}
                      initial={{opacity: 0, y: 14}}
                      animate={{opacity: 1, y: 0}}
                      exit={{opacity: 0, y: -10}}
                      transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                    >
                      <p className="text-xs font-medium text-[#E5C76B] tabular-nums">
                        Chapter {activeChapter.index} of 03
                      </p>
                      <p className="mt-1 font-serif text-2xl font-medium text-[#FAF5E8]">
                        {activeChapter.title}
                      </p>
                      <p className="mt-1 text-sm text-[#D7E4E1]">{activeChapter.detailLabel}</p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Interactive Chapter Selector Controls */}
                  <div className="flex items-center gap-2 shrink-0">
                    {STORY_CHAPTERS.map((chap, idx) => (
                      <button
                        key={chap.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View chapter ${chap.index}: ${chap.title}`}
                        className={`min-h-[40px] min-w-[40px] rounded-md border px-3 text-xs font-semibold tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                          activeIndex === idx
                            ? 'border-[#D4AF37] bg-[#D4AF37] text-[#042B28]'
                            : 'border-[#D4AF37]/35 bg-[#042B28]/80 text-[#FAF5E8] hover:border-[#D4AF37]'
                        }`}
                      >
                        {chap.index}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subtle Gold Scroll Progress Hairline */}
              <div className="h-0.5 w-full bg-white/10">
                <motion.div
                  style={{scaleX: progressScale, transformOrigin: '0% 50%'}}
                  className="h-full bg-[#D4AF37]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
