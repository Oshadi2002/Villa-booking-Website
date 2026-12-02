'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { 
  BookOpen, Clock, Eye, Sparkles, AlertCircle, 
  ArrowRight, Compass, Image as ImageIcon, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { BlogPost } from '@/lib/types';
import { useLanguage } from '@/lib/LanguageContext';
import { useWhatsApp } from '@/lib/useWhatsApp';

interface BlogSectionProps {
  blogs?: BlogPost[];
  isLoading?: boolean;
  onViewDetails: (blog: BlogPost) => void;
}

export default function BlogSection({
  blogs = [],
  isLoading = false,
  onViewDetails,
}: BlogSectionProps) {
  const { isSi, t } = useLanguage();
  const { getWhatsAppLink } = useWhatsApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  const categories = ['All', 'Waterfalls', 'Trekking', 'Rainforest Tips', 'Village Culture'];

  const filteredPosts = blogs.filter(post => {
    if (selectedCategory === 'All') return true;
    return post.category === selectedCategory;
  });

  // Update active slide index based on scroll position
  const updateScrollState = useCallback(() => {
    const container = trackRef.current;
    if (!container || filteredPosts.length === 0) return;
    const { scrollLeft, clientWidth } = container;
    const firstCard = container.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard?.clientWidth || clientWidth;
    const gap = 24;
    const index = Math.round(scrollLeft / (cardWidth + gap));
    setActiveIndex(Math.min(Math.max(0, index), filteredPosts.length - 1));
  }, [filteredPosts.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
    return () => el.removeEventListener('scroll', updateScrollState);
  }, [updateScrollState]);

  // Smooth scroll to target card index inside container (never jumps page viewport)
  const scrollToIndex = useCallback((index: number) => {
    const container = trackRef.current;
    if (!container) return;
    const cards = container.children;
    if (cards[index]) {
      const card = cards[index] as HTMLElement;
      container.scrollTo({
        left: card.offsetLeft - container.offsetLeft,
        behavior: 'smooth',
      });
      setActiveIndex(index);
    }
  }, []);

  const handlePrev = useCallback(() => {
    if (filteredPosts.length === 0) return;
    const prevIdx = (activeIndex - 1 + filteredPosts.length) % filteredPosts.length;
    scrollToIndex(prevIdx);
  }, [activeIndex, filteredPosts.length, scrollToIndex]);

  const handleNext = useCallback(() => {
    if (filteredPosts.length === 0) return;
    const container = trackRef.current;
    if (container) {
      const reachedEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - 8;
      if (reachedEnd) {
        scrollToIndex(0);
        return;
      }
    }
    const nextIdx = (activeIndex + 1) % filteredPosts.length;
    scrollToIndex(nextIdx);
  }, [activeIndex, filteredPosts.length, scrollToIndex]);

  // Auto-Slide timer (slides every 4.5 seconds when enabled and not hovered)
  useEffect(() => {
    if (!isAutoPlay || isPausedByHover || filteredPosts.length <= 1) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [isAutoPlay, isPausedByHover, handleNext, filteredPosts.length]);

  // Reset slide position when changing category
  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const guideWaUrl = getWhatsAppLink(
    'Hello The Sinharaja Collection! I would like to reserve a certified local guide for waterfall trekking.'
  );

  return (
    <section id="blogs" className="py-24 bg-[#16271E] text-[#F5F2EB] border-y border-[#2C3E33] relative overflow-hidden scroll-mt-16">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Section Header & Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E2A22] border border-[#3B5244] text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3 shadow-sm">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t('blogs.pill', isSi ? 'සිංහරාජ ක්ෂේත්‍ර සටහන් සහ මඟපෙන්වීම් • ලංකාගම' : 'Rainforest Field Notes & Guides • Sinharaja Buffer Zone')}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F5F2EB] tracking-tight font-medium">
              {isSi ? (
                <>
                  ලංකාගම දියඇලි සහ <span className="italic text-[#D4AF37]">සිංහරාජ ගවේෂණ</span>
                </>
              ) : (
                <>
                  Stories, Waterfalls & <span className="italic text-[#D4AF37]">Sinharaja Guides</span>
                </>
              )}
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#C2BCB0] leading-relaxed font-normal">
              {t('blogs.desc', isSi
                ? 'නොමියෙන වැසි වනාන්තර මතකයන් සඳහා අවශ්‍ය සියල්ල: මනරම් දියඇලි මාර්ග, ගමන් මලු සූදානම, කූඩැලු ආරක්ෂාව සහ ලංකාගම පාරම්පරික උරුමයන්.'
                : 'Everything you need for an unforgettable rainforest expedition: waterfall guides, trekking safety, leech defense, and authentic village heritage in Lankagama.'
              )}
            </p>
          </div>

          {filteredPosts.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {/* Auto-Slide Play/Pause Switch */}
              <button
                onClick={() => setIsAutoPlay(!isAutoPlay)}
                type="button"
                className={`px-3 py-1.5 rounded-full border text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                  isAutoPlay
                    ? 'bg-[#14231B] border-[#D4AF37] text-[#D4AF37]'
                    : 'bg-[#2C3E33] border-[#3B5244] text-[#C2BCB0] hover:text-[#F5F2EB]'
                }`}
                title={isAutoPlay ? 'Auto-Slide Active (Click to pause)' : 'Auto-Slide Paused (Click to play)'}
              >
                <span className={`w-2 h-2 rounded-full ${isAutoPlay ? 'bg-emerald-400 animate-pulse' : 'bg-slate-400'}`} />
                <span>{isAutoPlay ? (isSi ? 'ස්වයංක්‍රීයව මාරුවීම: සක්‍රියයි' : 'Auto-Slide: ON') : (isSi ? 'ස්වයංක්‍රීයව මාරුවීම: අක්‍රියයි' : 'Auto-Slide: OFF')}</span>
              </button>

              <div className="px-3.5 py-1.5 rounded-full bg-[#1E2A22] border border-[#3B5244] text-xs font-mono text-[#D4AF37] flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{isSi ? `ලිපි ${activeIndex + 1} / ${filteredPosts.length}` : `Guide ${activeIndex + 1} of ${filteredPosts.length}`}</span>
              </div>

              <div className="flex items-center gap-1.5 bg-[#14231B] p-1 rounded-2xl border border-[#3B5244]">
                <button
                  onClick={handlePrev}
                  type="button"
                  aria-label="Previous Guide"
                  className="w-10 h-10 rounded-xl bg-[#2C3E33] hover:bg-[#D4AF37] hover:text-[#14231B] text-[#F5F2EB] flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  type="button"
                  aria-label="Next Guide"
                  className="w-10 h-10 rounded-xl bg-[#2C3E33] hover:bg-[#D4AF37] hover:text-[#14231B] text-[#F5F2EB] flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#D4AF37] text-[#14231B] shadow-md scale-102 font-bold'
                  : 'bg-[#1E2A22] text-[#C2BCB0] hover:text-[#F5F2EB] border border-[#3B5244]'
              }`}
            >
              {cat === 'All' ? (isSi ? 'සියල්ල (All)' : 'All Guides') : cat}
            </button>
          ))}
        </div>

        {/* Loading Skeletons */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[#1E2A22] rounded-3xl overflow-hidden border border-[#3B5244] h-[420px] animate-pulse">
                <div className="h-56 bg-[#14231B]" />
                <div className="p-6 space-y-3">
                  <div className="w-1/3 h-3 rounded bg-[#3B5244]" />
                  <div className="w-3/4 h-5 rounded bg-[#2C3E33]" />
                  <div className="w-full h-3 rounded bg-[#26372B]" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredPosts.length > 0 ? (
          <div>
            {/* Blog Carousel Slider Track */}
            <div
              className="relative group/blogs"
              onMouseEnter={() => setIsPausedByHover(true)}
              onMouseLeave={() => setIsPausedByHover(false)}
            >
              {/* Edge Fade Gradients on Desktop */}
              <div className="hidden lg:block absolute left-0 inset-y-0 w-8 bg-gradient-to-r from-[#16271E] to-transparent pointer-events-none z-10" />
              <div className="hidden lg:block absolute right-0 inset-y-0 w-8 bg-gradient-to-l from-[#16271E] to-transparent pointer-events-none z-10" />

              {/* Scrollable Track */}
              <div
                ref={trackRef}
                className="flex gap-6 sm:gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth pb-4 pt-1 px-1"
              >
                {filteredPosts.map((post) => {
                  const cardTitle = isSi && post.sinhalaTitle ? post.sinhalaTitle : post.title;
                  const rawBody = isSi && post.contentSi ? post.contentSi : (post.content || '');
                  const fallbackSnippet = rawBody.replace(/^#+\s.*$/gm, '').replace(/^[-*•]\s.*$/gm, '').trim().slice(0, 140);
                  const cardSummary = (isSi && post.summarySi ? post.summarySi : post.summary) || (fallbackSnippet ? `${fallbackSnippet}...` : '');
                  const cardAuthor = isSi && post.authorSi ? post.authorSi : post.author;
                  const rawHighlights = isSi && post.highlightsSi && post.highlightsSi.length > 0 
                    ? post.highlightsSi 
                    : post.highlights;
                  const cardHighlights = (rawHighlights || []).filter(h => h && h.trim().length > 0);

                  return (
                    <div
                      key={post.id}
                      className="w-[85vw] sm:w-[380px] lg:w-[calc(33.333%-21.333px)] shrink-0 snap-start"
                    >
                      <article
                        onClick={() => onViewDetails(post)}
                        className="h-full bg-[#1E2A22] rounded-3xl overflow-hidden border border-[#3B5244] hover:border-[#D4AF37] transition-all duration-300 shadow-xl hover:shadow-2xl flex flex-col justify-between group cursor-pointer"
                      >
                        <div>
                          {/* Article Image Stage */}
                          <div className="relative h-56 overflow-hidden bg-[#14231B]">
                            <img
                              src={post.imageUrl}
                              alt={cardTitle}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1E2A22] via-transparent to-transparent opacity-80" />
                            
                            <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2 max-w-[90%]">
                              <span className="px-3 py-1 rounded-full bg-[#14231B]/90 backdrop-blur-md text-[#D4AF37] border border-[#3B5244] text-[10px] font-bold uppercase tracking-wider">
                                {post.category}
                              </span>
                              {post.readTime && post.readTime.trim().length > 0 && (
                                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#F5F2EB] text-[10px] font-medium flex items-center gap-1">
                                  <Clock className="w-3 h-3 text-[#D4AF37]" />
                                  {post.readTime}
                                </span>
                              )}
                              {post.images && post.images.length > 1 && (
                                <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-[#D4AF37] text-[10px] font-semibold border border-white/10 flex items-center gap-1">
                                  <ImageIcon className="w-3 h-3 text-[#D4AF37]" />
                                  <span>{post.images.length} {isSi ? 'ඡායාරූප' : 'Photos'}</span>
                                </span>
                              )}
                            </div>

                            {/* Hover Indicator */}
                            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-[#D4AF37] text-[#14231B] text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                              <Eye className="w-3.5 h-3.5" />
                              <span>{isSi ? 'විස්තර බලන්න' : 'View Details'}</span>
                            </div>
                          </div>

                          {/* Content */}
                          <div className="p-6 sm:p-7 space-y-4">
                            <div className="space-y-1.5">
                              <h3 className="text-xl font-serif font-semibold text-[#F5F2EB] group-hover:text-[#D4AF37] transition-colors leading-snug line-clamp-2">
                                {cardTitle}
                              </h3>
                              {isSi && post.title && (
                                <p className="text-xs text-[#D4AF37] font-medium italic line-clamp-1">
                                  {post.title}
                                </p>
                              )}
                              {!isSi && post.sinhalaTitle && (
                                <p className="text-xs text-[#D4AF37] font-medium line-clamp-1">
                                  {post.sinhalaTitle}
                                </p>
                              )}
                            </div>

                            <p className="text-xs sm:text-sm text-[#C2BCB0] leading-relaxed line-clamp-3">
                              {cardSummary}
                            </p>

                            {/* Highlights */}
                            {cardHighlights && cardHighlights.length > 0 && (
                              <div className="pt-2 space-y-1.5 border-t border-[#2C3E33]">
                                {cardHighlights.slice(0, 3).map((h, i) => (
                                  <div key={i} className="flex items-center gap-2 text-[11px] text-[#A6B2A8] truncate">
                                    <Sparkles className="w-3 h-3 text-[#D4AF37] shrink-0" />
                                    <span className="truncate">{h}</span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Safety Caution Notice */}
                            {(isSi ? post.cautionSi || post.caution : post.caution) && (
                              <div className="p-3 rounded-xl bg-[#2A1E1E]/80 border border-red-900/40 text-[11px] text-amber-200/90 flex items-start gap-2">
                                <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                                <span className="line-clamp-2">
                                  <strong>{isSi ? 'උපදෙස්:' : 'Field Advice:'}</strong> {isSi ? (post.cautionSi || post.caution) : post.caution}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Card Bottom / Action */}
                        <div className="p-6 pt-4 border-t border-[#2C3E33]/60 flex items-center justify-between mt-auto">
                          {cardAuthor && cardAuthor.trim().length > 0 ? (
                            <div className="text-[11px] text-[#9EA89F]">
                              <span>{isSi ? 'කර්තෘ:' : 'By'} {cardAuthor}</span>
                            </div>
                          ) : (
                            <div />
                          )}

                          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] group-hover:text-white transition-colors">
                            <span>{isSi ? 'සම්පූර්ණ විස්තරය' : 'Read Guide'}</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>

              {/* Floating Next/Prev Buttons on track sides for desktop */}
              {filteredPosts.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    type="button"
                    aria-label="Previous blog guide"
                    className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#14231B]/95 text-[#F5F2EB] hover:bg-[#D4AF37] hover:text-[#14231B] border border-[#3B5244] shadow-xl items-center justify-center z-20 transition-all opacity-0 group-hover/blogs:opacity-100 hover:scale-105 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    type="button"
                    aria-label="Next blog guide"
                    className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#14231B]/95 text-[#F5F2EB] hover:bg-[#D4AF37] hover:text-[#14231B] border border-[#3B5244] shadow-xl items-center justify-center z-20 transition-all opacity-0 group-hover/blogs:opacity-100 hover:scale-105 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Carousel Pagination Dots */}
            {filteredPosts.length > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                {filteredPosts.map((post, idx) => (
                  <button
                    key={post.id}
                    onClick={() => scrollToIndex(idx)}
                    type="button"
                    aria-label={`Go to Guide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeIndex === idx
                        ? 'w-8 bg-[#D4AF37]'
                        : 'w-2 bg-[#3B5244] hover:bg-[#C2BCB0]'
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Swipe Guidance Cue for Mobile */}
            {filteredPosts.length > 1 && (
              <div className="mt-4 flex sm:hidden items-center justify-center gap-2 text-[11px] text-[#C2BCB0]">
                <span>{isSi ? '👈 අනෙකුත් ලිපි බැලීමට දෙපසට අදින්න 👉' : '👈 Swipe sideways to view more guides 👉'}</span>
              </div>
            )}
          </div>
        ) : (
          <div className="py-16 text-center space-y-3 bg-[#1E2A22] rounded-3xl border border-[#3B5244] max-w-xl mx-auto p-8">
            <Compass className="w-10 h-10 text-[#D4AF37] mx-auto opacity-75" />
            <p className="text-sm text-[#C2BCB0]">
              {isSi ? 'මෙම කාණ්ඩය යටතේ දැනට ලිපි නොමැත.' : 'No field guides published in this category yet.'}
            </p>
            <button
              type="button"
              onClick={() => handleCategoryChange('All')}
              className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#14231B] text-xs font-bold hover:bg-[#C5A880] transition-colors cursor-pointer"
            >
              {isSi ? 'සියලු ලිපි පෙන්වන්න' : 'Show All Guides'}
            </button>
          </div>
        )}

        {/* Section Bottom Actions: View Full Hub & Hire Native Guide */}
        <div className="mt-14 pt-10 border-t border-[#2C3E33] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/blogs"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1E2A22] hover:bg-[#2C3E33] text-[#F5F2EB] border border-[#3B5244] hover:border-[#D4AF37] text-xs font-semibold transition-all group"
          >
            <span>{isSi ? 'සියලුම ලිපි සහ සෙවුම් පිටුව (Full Hub)' : 'Explore All Guides in Full Archive'}</span>
            <ChevronRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href={guideWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#C5A880] text-[#14231B] font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#14231B]" />
            <span>{isSi ? 'මඟපෙන්වන්නෙකු වෙන්කරවා ගන්න (දිනකට රු. 4,000)' : 'Hire a Native Naturalist Guide (Rs. 4,000/day)'}</span>
          </a>
        </div>

      </div>
    </section>
  );
}
