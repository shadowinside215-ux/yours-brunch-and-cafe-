import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowUpRight, Star } from 'lucide-react';
import { Scroll3DReveal } from './Scroll3D';

export const ReviewsSection: React.FC = () => {
  const { businessSettings, t } = useApp();

  const rating = businessSettings.rating || 3.7;
  const reviewCount = businessSettings.reviewCount || 122;
  const fullStars = Math.floor(rating);
  const remainder = rating - fullStars;

  const mapsUrl =
    businessSettings.mapsUrl ||
    'https://www.google.com/maps/search/?api=1&query=Yours+Brunch+and+Cafe';

  return (
    <section
      id="reviews"
      className="py-20 lg:py-28 bg-[#121210] text-[#F4EFE3] border-b border-[#27241D] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/3 w-[520px] h-[260px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(245, 226, 172, 0.1) 0%, rgba(18, 18, 16, 0) 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <Scroll3DReveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start text-start">
          {/* Left Column: Glowing Light-Gold Quantitative Rating */}
          <div className="lg:col-span-4 lg:border-e lg:border-[#27241D] lg:pe-10">
            <p className="text-xs font-medium tracking-wide text-[#E8CF8A]">
              {t.reviews.label}
            </p>
            <div dir="ltr" className="mt-4 flex items-baseline gap-2">
              <span className="font-serif text-6xl sm:text-7xl font-medium tracking-tight tabular-nums text-[#F5E2AC] gold-text-glow">
                {rating.toFixed(1)}
              </span>
              <span className="text-lg text-[#B5AD9B] tabular-nums">/ 5.0</span>
            </div>

            <div className="flex items-center gap-1 mt-3 text-[#E8CF8A]" aria-label={`${rating} out of 5 stars`}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-4 h-4 ${
                    s <= fullStars
                      ? 'fill-[#E8CF8A] text-[#E8CF8A]'
                      : s === fullStars + 1 && remainder >= 0.5
                      ? 'fill-[#E8CF8A]/60 text-[#E8CF8A]'
                      : 'text-[#3A352A]'
                  }`}
                />
              ))}
            </div>

            <p className="mt-3 text-sm text-[#B5AD9B] tabular-nums">
              {t.reviews.basedOnPrefix} {reviewCount} {t.reviews.basedOnSuffix}
            </p>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[#F5E2AC] border-b border-[#E8CF8A]/50 hover:border-[#F5E2AC] pb-1 transition-colors"
            >
              <span>
                {t.reviews.readAllPrefix} {reviewCount} {t.reviews.readAllSuffix}
              </span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* Right Column: Verified Quote & All Guest Themes */}
          <div className="lg:col-span-8 space-y-8">
            <blockquote
              className="font-serif font-normal italic text-[#F4EFE3] leading-[1.35] text-balance"
              style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.45rem)' }}
            >
              {t.reviews.quote}
            </blockquote>

            <div className="pt-6 border-t border-[#27241D] space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#E8CF8A]">
                {t.reviews.mentionedBy}
              </p>
              <p className="text-sm text-[#B5AD9B] leading-relaxed">
                {t.reviews.themes.join(' · ')}
              </p>
            </div>
          </div>
        </Scroll3DReveal>
      </div>
    </section>
  );
};
