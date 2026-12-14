import {ChevronLeft, ChevronRight, Search, Star} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import React, {useEffect, useMemo, useState} from 'react';
import {GUEST_REVIEWS, REVIEW_SUMMARY} from '../data/hotelData';

type RatingFilter = 'all' | '5' | 'other';

export const TestimonialsSection: React.FC = () => {
  const [ratingFilter, setRatingFilter] = useState<RatingFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStartIndex, setActiveStartIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateViewportCount = () => {
      if (window.innerWidth >= 1024) {
        setCardsPerView(3);
      } else if (window.innerWidth >= 768) {
        setCardsPerView(2);
      } else {
        setCardsPerView(1);
      }
    };
    updateViewportCount();
    window.addEventListener('resize', updateViewportCount);
    return () => window.removeEventListener('resize', updateViewportCount);
  }, []);

  const filteredReviews = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return GUEST_REVIEWS.filter((review) => {
      if (ratingFilter === '5' && review.rating !== 5) return false;
      if (ratingFilter === 'other' && review.rating === 5) return false;
      if (!query) return true;
      return (
        review.author.toLowerCase().includes(query) ||
        review.quote.toLowerCase().includes(query) ||
        review.source.toLowerCase().includes(query) ||
        (review.details && review.details.toLowerCase().includes(query))
      );
    });
  }, [ratingFilter, searchQuery]);

  useEffect(() => {
    setActiveStartIndex(0);
  }, [ratingFilter, searchQuery]);

  useEffect(() => {
    if (isPaused || filteredReviews.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveStartIndex((prev) => (prev + 1) % filteredReviews.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, filteredReviews.length]);

  const visibleReviews = useMemo(() => {
    if (filteredReviews.length === 0) return [];
    const count = Math.min(cardsPerView, filteredReviews.length);
    return Array.from({length: count}, (_, offset) => {
      const idx = (activeStartIndex + offset) % filteredReviews.length;
      return filteredReviews[idx];
    });
  }, [filteredReviews, cardsPerView, activeStartIndex]);

  const handlePrev = () => {
    if (filteredReviews.length <= 1) return;
    setActiveStartIndex((prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  const handleNext = () => {
    if (filteredReviews.length <= 1) return;
    setActiveStartIndex((prev) => (prev + 1) % filteredReviews.length);
  };

  return (
    <section id="reviews" className="bg-[#F6F1E6] pt-20 pb-8 lg:pt-24 lg:pb-10 text-[#053B38]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header + Google Review Summary */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#D5C9B0] pb-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6"
          >
            <p className="text-sm font-semibold text-[#8E6B1E]">Testimonials &amp; Reviews</p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#042B28] sm:text-5xl">
              Trusted by guests in Benin City
            </h2>
            <p className="mt-3 max-w-lg text-base text-[#365552]">
              Verified impressions from travelers across Google and Tripadvisor who stayed at Cavan
              Hotels.
            </p>
          </motion.div>

          {/* Rating Summary Card (5..1 Breakdown) */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col gap-5 rounded-xl border border-[#D4AF37]/40 bg-[#042B28] p-6 text-[#FAF5E8] sm:flex-row sm:items-center sm:justify-between lg:col-span-6"
          >
            <div className="shrink-0">
              <p className="text-xs font-medium text-[#E5C76B]">Google Review Summary</p>
              <div className="mt-1 flex items-baseline gap-2.5">
                <span className="font-serif text-5xl font-semibold text-[#FAF5E8] tabular-nums">
                  {REVIEW_SUMMARY.averageRating.toFixed(1)}
                </span>
                <div className="flex flex-col">
                  <div className="flex items-center gap-0.5 text-[#D4AF37]" aria-label="4.5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${
                          star <= 4 ? 'fill-[#D4AF37] text-[#D4AF37]' : 'fill-[#D4AF37]/45 text-[#D4AF37]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="mt-1 text-xs text-[#CFE0DC] tabular-nums">
                    {REVIEW_SUMMARY.totalReviews} reviews
                  </span>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-1.5 sm:max-w-xs">
              {REVIEW_SUMMARY.breakdown.map((row) => (
                <div key={row.stars} className="flex items-center gap-2.5 text-xs">
                  <span className="w-3 text-right font-medium text-[#EFE8D6] tabular-nums">
                    {row.stars}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#074A45]">
                    <div
                      className="h-full rounded-full bg-[#D4AF37]"
                      style={{width: `${row.percentage}%`}}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Filter, Search & Slide Controls */}
        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Filter guest reviews"
            className="inline-flex items-center gap-1 self-start rounded-lg border border-[#D5C9B0] bg-[#EAE3D2] p-1"
          >
            {[
              {id: 'all' as RatingFilter, label: 'All reviews'},
              {id: '5' as RatingFilter, label: '5-Star stays'},
              {id: 'other' as RatingFilter, label: '4 & 3 Stars'},
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={ratingFilter === tab.id}
                onClick={() => setRatingFilter(tab.id)}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  ratingFilter === tab.id
                    ? 'bg-[#053B38] text-[#FAF5E8] shadow-sm'
                    : 'text-[#365552] hover:text-[#042B28]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex flex-1 items-center sm:w-64 sm:flex-initial">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#4F6B67]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search reviews…"
                aria-label="Search guest reviews"
                className="min-h-[40px] w-full rounded-md border border-[#D5C9B0] bg-[#FBF8F1] pl-9 pr-3.5 text-sm text-[#042B28] placeholder:text-[#6B807C] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
              />
            </label>

            {filteredReviews.length > 1 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous review slide"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-[#D5C9B0] bg-[#FBF8F1] text-[#053B38] transition-colors hover:border-[#D4AF37] hover:bg-[#EAE3D2] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="min-w-[44px] text-center text-xs font-medium text-[#4F6B67] tabular-nums">
                  {activeStartIndex + 1} / {filteredReviews.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next review slide"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-[#D5C9B0] bg-[#FBF8F1] text-[#053B38] transition-colors hover:border-[#D4AF37] hover:bg-[#EAE3D2] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Automatic Right-to-Left Sliding Carousel */}
        {visibleReviews.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[#D9CEB8] bg-[#FBF8F1] p-8 text-center text-sm text-[#365552]">
            No reviews matched your search. Clear the filter to read all guest feedback.
          </div>
        ) : (
          <div
            className="mt-8 overflow-hidden py-1"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {visibleReviews.map((review) => (
                  <motion.article
                    key={review.id}
                    layout
                    initial={{opacity: 0, x: 90}}
                    animate={{opacity: 1, x: 0}}
                    exit={{opacity: 0, x: -90}}
                    transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
                    className="flex min-h-[220px] flex-col justify-between rounded-xl border border-[#D9CEB8] bg-[#FBF8F1] p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-base font-semibold text-[#042B28]">{review.author}</h3>
                          <p className="mt-0.5 text-xs text-[#4F6B67]">{review.source}</p>
                        </div>
                        <div
                          className="flex items-center gap-1 text-xs font-semibold text-[#8E6B1E] tabular-nums shrink-0"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                          <span>{review.rating}/5</span>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#365552]">“{review.quote}”</p>

                      {review.details && (
                        <p className="mt-3 text-xs text-[#4F6B67] tabular-nums">{review.details}</p>
                      )}
                    </div>

                    {review.ownerReply && (
                      <div className="mt-4 border-t border-[#E3D9C4] pt-3">
                        <p className="text-[11px] font-semibold text-[#053B38]">
                          Response from Cavan Hotels
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#4F6B67]">
                          {review.ownerReply}
                        </p>
                      </div>
                    )}
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
