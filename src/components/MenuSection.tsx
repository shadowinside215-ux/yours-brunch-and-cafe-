import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Search, ArrowUpRight } from 'lucide-react';
import { Tilt3DCard, Scroll3DReveal } from './Scroll3D';

export const MenuSection: React.FC = () => {
  const { categories, menuItems, setSelectedDishModal, t } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const getCategoryLabel = (catId: string, fallback: string) =>
    t.menu.categoryNames[catId] || fallback;

  const getItemDescription = (itemId: string, fallback: string) =>
    t.menu.itemDescriptions[itemId] || fallback;

  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return menuItems.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const localizedDesc = getItemDescription(item.id, item.description);
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        localizedDesc.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [menuItems, activeCategory, searchQuery, t]);

  return (
    <section id="menu" className="py-20 lg:py-28 bg-[#121210] border-b border-[#27241D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Clean Minimal Menu Bar */}
        <Scroll3DReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-[#27241D]">
          <div className="text-start">
            <h2
              className="font-serif font-semibold text-[#F5E2AC] gold-text-glow tracking-[-0.02em] leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 3.6vw, 3.4rem)' }}
            >
              {t.menu.title}
            </h2>
            <p className="mt-2 text-xs text-[#B5AD9B] tabular-nums">
              {t.menu.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Filter Bar: All Only */}
            <div
              className="inline-flex items-center p-1 bg-[#090909] border border-[#27241D] rounded-lg"
              role="tablist"
              aria-label="Menu filter"
            >
              <button
                role="tab"
                aria-selected={true}
                onClick={() => setActiveCategory('all')}
                className="px-3.5 py-2 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 bg-[#E8CF8A] text-[#090909] font-semibold"
              >
                {t.menu.all} ({menuItems.length})
              </button>
            </div>

            {/* Minimal Search */}
            <div className="relative w-full sm:w-56">
              <Search className="w-4 h-4 text-[#B5AD9B] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder={t.menu.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#090909] border border-[#27241D] rounded-lg ps-10 pe-4 py-2 text-sm text-[#F4EFE3] placeholder:text-[#B5AD9B]/60 focus:outline-none focus:border-[#E8CF8A] transition-colors"
              />
            </div>
          </div>
        </Scroll3DReveal>

        {/* Single Unified 3D Interactive Menu Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => {
              const catObj = categories.find((c) => c.id === item.category);
              const categoryName = getCategoryLabel(
                item.category,
                catObj?.name || item.category
              );
              const dishIndex = String(idx + 1).padStart(2, '0');
              const description = getItemDescription(item.id, item.description);

              return (
                <Tilt3DCard
                  key={item.id}
                  index={idx}
                  onClick={() => setSelectedDishModal(item)}
                  className="bg-[#171613] hover:bg-[#1C1A15] rounded-xl border border-[#27241D] hover:border-[#E8CF8A]/70 hover:shadow-[0_14px_38px_-12px_rgba(232,207,138,0.28)] flex flex-col justify-between cursor-pointer group overflow-hidden text-start transition-all duration-200"
                >
                  {/* Only show photo if explicitly uploaded by owner */}
                  {item.imageUrl && (
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#090909] border-b border-[#27241D]">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-[#B5AD9B]">
                        <span className="tabular-nums font-semibold text-[#E8CF8A]">{dishIndex}</span>
                        <span className="truncate">{categoryName}</span>
                      </div>

                      <div className="mt-4 flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-2xl font-semibold text-[#F4EFE3] group-hover:text-[#F5E2AC] transition-colors leading-snug">
                          {item.name}
                        </h3>
                        <span
                          dir="ltr"
                          className="text-base font-semibold text-[#F5E2AC] gold-text-glow tabular-nums whitespace-nowrap shrink-0"
                        >
                          {item.priceMAD !== null ? `${item.priceMAD} DH` : t.menu.askServer}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-[#B5AD9B] leading-relaxed tracking-[0.01em]">
                        {description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#27241D] flex items-center justify-between text-xs">
                      <span className="text-[#B5AD9B]">
                        {item.isAvailable ? t.menu.available : t.menu.unavailable}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#E8CF8A] group-hover:text-[#F5E2AC] transition-colors">
                        <span>{t.menu.details}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        ) : (
          <div className="py-16 px-6 text-center bg-[#171613] rounded-xl border border-[#27241D]">
            <p className="font-serif text-2xl font-medium text-[#F4EFE3]">
              {t.menu.noMatchTitle}
            </p>
            <p className="text-sm text-[#B5AD9B] mt-2">
              {t.menu.noMatchPrefix} “{searchQuery}”.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-5 px-5 py-2.5 bg-[#E8CF8A] text-[#090909] text-xs font-semibold rounded-md hover:bg-[#F5E2AC] transition-colors cursor-pointer"
            >
              {t.menu.resetFilter}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
