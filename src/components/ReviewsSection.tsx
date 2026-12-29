import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowUpRight, Star } from 'lucide-react';
import { Scroll3DPlane } from './Scroll3D';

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
      className="py-20 lg:py-24 bg-[#F3ECE1] text-[#1F140E] border-b border-[#E5DAC8] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start text-start">
          {/* Left Column: Verified Google Rating */}
          <div className="lg:col-span-4 lg:border-e lg:border-[#DFD2BE] lg:pe-10">
            <Scroll3DPlane
              rotateXRange={[8, -6]}
              rotateYRange={[-4, 3]}
              yRange={[30, -24]}
              scaleRange={[0.94, 0.96]}
            >
              <p className="text-xs font-semibold tracking-wide text-[#C26A3E]">
                {t.reviews.label}
              </p>
              <div dir="ltr" className="mt-4 flex items-baseline gap-2">
                <span className="font-serif text-6xl sm:text-7xl font-semibold tracking-tight tabular-nums text-[#1F140E]">
                  {rating.toFixed(1)}
                </span>
                <span className="text-lg text-[#6C5A4D] tabular-nums">/ 5.0</span>
              </div>

              <div className="flex items-center gap-1 mt-3 text-[#C26A3E]" aria-label={`${rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${
                      s <= fullStars
                        ? 'fill-[#C26A3E] text-[#C26A3E]'
                        : s === fullStars + 1 && remainder >= 0.5
                        ? 'fill-[#C26A3E]/55 text-[#C26A3E]'
                        : 'text-[#D6C6B2]'
                    }`}
                  />
                ))}
              </div>

              <p className="mt-3 text-sm text-[#5E4D41] tabular-nums">
                {t.reviews.basedOnPrefix} {reviewCount} {t.reviews.basedOnSuffix}
              </p>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#A8532B] border-b border-[#C26A3E]/55 hover:border-[#A8532B] pb-1 transition-colors"
              >
                <span>
                  {t.reviews.readAllPrefix} {reviewCount} {t.reviews.readAllSuffix}
                </span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </Scroll3DPlane>
          </div>

          {/* Right Column: Verified Quote & Guest Themes */}
          <div className="lg:col-span-8">
            <Scroll3DPlane
              rotateXRange={[8, -6]}
              rotateYRange={[3, -3]}
              yRange={[42, -30]}
              scaleRange={[0.94, 0.96]}
            >
              <div className="space-y-7">
                <blockquote
                  className="font-serif font-medium italic text-[#1F140E] leading-[1.32] text-balance"
                  style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.45rem)' }}
                >
                  {t.reviews.quote}
                </blockquote>

                <div className="pt-6 border-t border-[#DFD2BE] space-y-2.5">
                  <p className="text-xs font-semibold tracking-wide text-[#C26A3E]">
                    {t.reviews.mentionedBy}
                  </p>
                  <p className="text-sm text-[#5E4D41] leading-relaxed">
                    {t.reviews.themes.join(' · ')}
                  </p>
                </div>
              </div>
            </Scroll3DPlane>
          </div>
        </div>
      </div>
    </section>
  );
};
