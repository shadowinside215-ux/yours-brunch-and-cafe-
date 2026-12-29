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
    <section
      id="contact"
      className="relative py-20 lg:py-28 bg-[#1A110C] text-[#FAF4EB] border-b border-[#332219] overflow-hidden"
    >
      {/* Warm Espresso & Brushed Brass Studio Glow behind Frosted Glass Panels */}
      <div
        aria-hidden="true"
        className="absolute top-12 left-1/4 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(194, 106, 62, 0.18) 0%, rgba(212, 175, 106, 0.06) 45%, rgba(26, 17, 12, 0) 74%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <Scroll3DReveal className="mb-12 lg:mb-16 text-start max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#D4AF6A] mb-3">
            {t.contact.label}
          </p>
          <h2
            className="font-serif font-semibold text-[#FAF4EB] tracking-[-0.02em] leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)' }}
          >
            {t.contact.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#CFC2B2] leading-relaxed">
            {t.contact.subtitle}
          </p>
        </Scroll3DReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Panel: Frosted Glassmorphic Hours & Contact Card */}
          <div className="lg:col-span-5">
            <Scroll3DPlane
              rotateXRange={[8, -6]}
              rotateYRange={[-4, 3]}
              yRange={[30, -24]}
              scaleRange={[0.94, 0.96]}
              className="h-full"
            >
              <div className="glass-espresso rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between gap-8 text-start">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF4EB] pb-4 border-b border-[#D4AF6A]/20">
                    {t.contact.infoTitle}
                  </h3>

                  <div className="divide-y divide-[#D4AF6A]/18">
                    {/* Address */}
                    <div className="py-5 flex items-start gap-3.5">
                      <MapPin className="w-4 h-4 text-[#D4AF6A] mt-1 shrink-0" />
                      <div>
                        <p className="text-xs text-[#BFAEA0]">{t.contact.locationLabel}</p>
                        <p dir="ltr" className="text-base font-medium text-[#FAF4EB] mt-1 text-start">
                          {plusCode}
                        </p>
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#E8CF9C] hover:underline mt-2"
                        >
                          <span>{t.contact.directMaps}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      </div>
                    </div>

                    {/* Hours */}
                    <div className="py-5 flex items-start gap-3.5">
                      <Clock className="w-4 h-4 text-[#D4AF6A] mt-1 shrink-0" />
                      <div>
                        <p className="text-xs text-[#BFAEA0]">{t.contact.hoursLabel}</p>
                        <p className="text-base font-medium text-[#FAF4EB] mt-1">
                          {t.contact.openDailyPrefix}{' '}
                          <span dir="ltr" className="text-[#E8CF9C]">
                            {closingTime}
                          </span>
                        </p>
                        <p className="text-xs text-[#CFC2B2]/85 mt-1 leading-relaxed">
                          {t.contact.hoursNotice}
                        </p>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="py-5 flex items-start gap-3.5">
                      <Phone className="w-4 h-4 text-[#D4AF6A] mt-1 shrink-0" />
                      <div>
                        <p className="text-xs text-[#BFAEA0]">{t.contact.phoneLabel}</p>
                        <a
                          href={`tel:${cleanPhone}`}
                          dir="ltr"
                          className="inline-block text-base font-semibold text-[#E8CF9C] hover:underline mt-1 tabular-nums"
                        >
                          {phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tactile 3D Map & Call Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-3d-primary inline-flex items-center gap-2 px-5 py-3 text-[#FAF6F0] text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap"
                  >
                    <span>{t.contact.openMaps}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href={`tel:${cleanPhone}`}
                    className="btn-3d-brass inline-flex items-center gap-2 px-5 py-3 text-[#FAF4EB] border border-[#D4AF6A]/40 hover:border-[#E8CF9C] text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D4AF6A] shrink-0" />
                    <span>{t.contact.callNow}</span>
                  </a>
                </div>
              </div>
            </Scroll3DPlane>
          </div>

          {/* Right Panel: 3D Scroll-Framed Interactive Map */}
          <div className="lg:col-span-7">
            <Scroll3DPlane
              rotateXRange={[8, -6]}
              rotateYRange={[4, -3]}
              yRange={[42, -30]}
              scaleRange={[0.94, 0.96]}
              className="h-full"
            >
              <div className="glass-espresso rounded-2xl overflow-hidden h-full min-h-[380px] lg:min-h-[460px] flex flex-col">
                <div className="px-5 py-3.5 bg-[#160E0A]/90 border-b border-[#D4AF6A]/20 flex items-center justify-between gap-4 text-start">
                  <span dir="ltr" className="text-xs font-medium text-[#FAF4EB] truncate">
                    Yours Brunch · Salé El Jadida (X7X8+FF)
                  </span>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8CF9C] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>{t.contact.googleMapsShort}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>

                <div className="relative flex-1 min-h-[340px]">
                  <iframe
                    title="Yours Brunch Salé El Jadida Map"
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
