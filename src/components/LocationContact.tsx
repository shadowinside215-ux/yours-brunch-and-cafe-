import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowUpRight, Phone, MapPin, Clock } from 'lucide-react';
import { Scroll3DPlane, Scroll3DReveal } from './Scroll3D';

export const LocationContact: React.FC = () => {
  const { businessSettings, t } = useApp();

  const phone = businessSettings.telephone || '+212 537-536666';
  const cleanPhone = phone.replace(/[^0-9+]/g, '');
  const plusCode = businessSettings.plusCode || 'X7X8+FF, Salé El Jadida, Morocco';
  const closingTime = businessSettings.closingTime || '11:00 PM';

  const mapsUrl =
    businessSettings.mapsUrl ||
    'https://www.google.com/maps/search/?api=1&query=Yours+Brunch+and+Cafe';

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#090909] border-b border-[#27241D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Scroll3DReveal className="mb-12 lg:mb-16 text-start max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#E8CF8A] mb-3">
            {t.contact.label}
          </p>
          <h2
            className="font-serif font-semibold text-[#F5E2AC] gold-text-glow tracking-[-0.02em] leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 3.6vw, 3.4rem)' }}
          >
            {t.contact.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B5AD9B] leading-relaxed">
            {t.contact.subtitle}
          </p>
        </Scroll3DReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Business Directory (Instagram now lives exclusively at the bottom in Footer) */}
          <div className="lg:col-span-5 flex flex-col justify-between text-start space-y-8">
            <div className="divide-y divide-[#27241D] border-y border-[#27241D]">
              {/* Address */}
              <div className="py-5 flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#E8CF8A] mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-[#B5AD9B]">{t.contact.locationLabel}</p>
                  <p dir="ltr" className="text-base font-medium text-[#F4EFE3] mt-1 text-start">
                    {plusCode}
                  </p>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#E8CF8A] hover:text-[#F5E2AC] hover:underline mt-2"
                  >
                    <span>{t.contact.directMaps}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Opening Hours & Notice */}
              <div className="py-5 flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#E8CF8A] mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-[#B5AD9B]">{t.contact.hoursLabel}</p>
                  <p className="text-base font-medium text-[#F4EFE3] mt-1">
                    {t.contact.openDailyPrefix}{' '}
                    <span dir="ltr" className="text-[#F5E2AC]">
                      {closingTime}
                    </span>
                  </p>
                  <p className="text-xs text-[#B5AD9B]/85 mt-1 leading-relaxed">
                    {t.contact.hoursNotice}
                  </p>
                </div>
              </div>

              {/* Telephone */}
              <div className="py-5 flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#E8CF8A] mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-[#B5AD9B]">{t.contact.phoneLabel}</p>
                  <a
                    href={`tel:${cleanPhone}`}
                    dir="ltr"
                    className="inline-block text-base font-medium text-[#F4EFE3] hover:text-[#F5E2AC] transition-colors mt-1 tabular-nums"
                  >
                    {phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#E8CF8A] hover:bg-[#F5E2AC] text-[#090909] text-xs sm:text-sm font-semibold rounded-md transition-all whitespace-nowrap gold-glow-soft"
              >
                <span>{t.contact.openMaps}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#171613] hover:bg-[#22201A] text-[#F4EFE3] border border-[#E8CF8A]/35 hover:border-[#E8CF8A] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#E8CF8A] shrink-0" />
                <span>{t.contact.callNow}</span>
              </a>
            </div>
          </div>

          {/* Right Column: 3D Scroll-Framed Interactive Map */}
          <div className="lg:col-span-7">
            <Scroll3DPlane
              rotateXRange={[8, -3]}
              rotateYRange={[3, -3]}
              yRange={[28, -16]}
              scaleRange={[0.97, 1]}
              className="h-full"
            >
              <div className="h-full min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden border border-[#E8CF8A]/35 bg-[#141310] flex flex-col gold-glow-soft">
                <div className="px-5 py-3.5 bg-[#141310] text-[#F4EFE3] border-b border-[#27241D] flex items-center justify-between gap-4 text-start">
                  <span dir="ltr" className="text-xs font-medium text-[#F4EFE3] truncate">
                    Yours Brunch and Cafe · Salé El Jadida (X7X8+FF)
                  </span>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#F5E2AC] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>{t.contact.googleMapsShort}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>

                <div className="relative flex-1 min-h-[340px]">
                  <iframe
                    title="Yours Brunch and Cafe Salé El Jadida Map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-6.8350%2C34.0200%2C-6.7950%2C34.0450&amp;layer=mapnik&amp;marker=34.0333%2C-6.8166"
                    className="w-full h-full min-h-[340px] border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            </Scroll3DPlane>
          </div>
        </div>
      </div>
    </section>
  );
};
