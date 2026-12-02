'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  BookOpen, Clock, Eye, Sparkles, AlertCircle, 
  ArrowRight, Compass, Image as ImageIcon, ChevronRight 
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

  const categories = ['All', 'Waterfalls', 'Trekking', 'Rainforest Tips', 'Village Culture'];

  const filteredPosts = blogs.filter(post => {
    if (selectedCategory === 'All') return true;
    return post.category === selectedCategory;
  });

  const guideWaUrl = getWhatsAppLink(
    'Hello The Sinharaja Collection! I would like to reserve a certified local guide for waterfall trekking.'
  );

  return (
    <section id="blogs" className="py-24 bg-[#16271E] text-[#F5F2EB] border-y border-[#2C3E33] relative scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E2A22] border border-[#3B5244] text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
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

          <p className="mt-4 text-sm sm:text-base text-[#C2BCB0] leading-relaxed font-normal">
            {t('blogs.desc', isSi
              ? 'නොමියෙන වැසි වනාන්තර මතකයන් සඳහා අවශ්‍ය සියල්ල: මනරම් දියඇලි මාර්ග, ගමන් මලු සූදානම, කූඩැලු ආරක්ෂාව සහ ලංකාගම පාරම්පරික උරුමයන්.'
              : 'Everything you need for an unforgettable rainforest expedition: waterfall guides, trekking safety, leech defense, and authentic village heritage in Lankagama.'
            )}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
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
              <div key={i} className="bg-[#1E2A22] rounded-3xl overflow-hidden border border-[#3B5244] h-[380px] animate-pulse">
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
          /* Blog Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                <article
                  key={post.id}
                  onClick={() => onViewDetails(post)}
                  className="bg-[#1E2A22] rounded-3xl overflow-hidden border border-[#3B5244] hover:border-[#D4AF37] transition-all duration-300 shadow-xl hover:shadow-2xl flex flex-col justify-between group cursor-pointer"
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
                      
                      <div className="absolute top-4 left-4 flex items-center gap-2">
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
                  <div className="p-6 pt-0 border-t border-[#2C3E33]/60 flex items-center justify-between mt-4">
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
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center space-y-3 bg-[#1E2A22] rounded-3xl border border-[#3B5244] max-w-xl mx-auto p-8">
            <Compass className="w-10 h-10 text-[#D4AF37] mx-auto opacity-75" />
            <p className="text-sm text-[#C2BCB0]">
              {isSi ? 'මෙම කාණ්ඩය යටතේ දැනට ලිපි නොමැත.' : 'No field guides published in this category yet.'}
            </p>
            <button
              onClick={() => setSelectedCategory('All')}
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
