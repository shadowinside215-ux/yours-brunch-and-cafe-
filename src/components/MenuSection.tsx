import React, { useState, useMemo, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { Search, X } from 'lucide-react';
import { Scroll3DReveal, Scroll3DMenuStage } from './Scroll3D';
import { FlipMenuBook } from './FlipMenuBook';

export const MenuSection: React.FC = () => {
  const { categories, menuItems, businessSettings, setSelectedDishModal, t } = useApp();

  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [activeCatIds, setActiveCatIds] = useState<string[]>([]);
  const [isBookClosed, setIsBookClosed] = useState<boolean>(true);
  const [jumpRequest, setJumpRequest] = useState<{ categoryId: string; nonce: number } | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState<string>('');

  const sortedCategories = useMemo(() => {
    return [...categories]
      .sort((a, b) => a.order - b.order)
      .map((cat) => ({
        category: cat,
        displayName: t.menu.categoryNames[cat.id] || cat.name,
        count: menuItems.filter((item) => item.category === cat.id).length,
      }))
      .filter((entry) => entry.count > 0);
  }, [categories, menuItems, t.menu.categoryNames]);

  const handleActiveCategoriesChange = useCallback((ids: string[], closed: boolean) => {
    setActiveCatIds(ids);
    setIsBookClosed(closed);
    if (closed) {
      setSelectedCategoryId('');
    }
  }, []);

  const handleCategoryTabClick = (catId: string) => {
    setSearchQuery('');
    setSelectedCategoryId(catId);
    setJumpRequest({ categoryId: catId, nonce: Date.now() });
  };

  // Live search results across all menu items
  const searchResults = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return [];
    return menuItems.filter((item) => {
      const catName =
        t.menu.categoryNames[item.category] ||
        categories.find((c) => c.id === item.category)?.name ||
        '';
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        catName.toLowerCase().includes(q)
      );
    });
  }, [menuItems, categories, searchQuery, t.menu.categoryNames]);

  const activeSet = useMemo(() => new Set(activeCatIds), [activeCatIds]);

  return (
    <section
      id="menu"
      className="scroll-mt-24 py-12 sm:py-14 lg:py-16 bg-[#F3ECE1] text-[#1F140E] border-b border-[#E2D4BF] overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Compact Section Header + Search so the 3D Menu Book sits cleanly within the viewport */}
        <Scroll3DReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#DECDB6]">
          <div className="text-start">
            <p className="text-xs font-semibold tracking-wide text-[#C26A3E] mb-1.5">
              {t.menu.eyebrow}
            </p>
            <h2
              className="font-serif font-semibold text-[#1F140E] tracking-[-0.02em] leading-[1.06] text-balance"
              style={{ fontSize: 'clamp(2.1rem, 3.4vw, 3.15rem)' }}
            >
              {t.menu.title}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#6C5A4D] tabular-nums">
              {t.menu.subtitle}
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-76 shrink-0">
            <Search className="w-4 h-4 text-[#6C5A4D] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder={t.menu.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FAF6F0] border border-[#D9C7AE] rounded-lg ps-10 pe-9 py-2.5 text-sm text-[#1F140E] placeholder:text-[#6C5A4D]/70 focus:outline-none focus:border-[#C26A3E] focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute end-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6C5A4D] hover:text-[#1F140E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </Scroll3DReveal>

        {/* Filterable Category Tabs (Click any tab to open the menu & flip straight to that chapter) */}
        <div
          className="mt-4 mb-7 flex items-center gap-2 overflow-x-auto pb-1.5"
          role="tablist"
          aria-label="Jump to menu category page"
        >
          {sortedCategories.map(({ category, displayName, count }) => {
            const isOpenOnBook = !searchQuery.trim() && !isBookClosed && activeSet.has(category.id);
            const isDirectPick =
              !searchQuery.trim() && !isBookClosed && selectedCategoryId === category.id && activeSet.has(category.id);
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isOpenOnBook}
                onClick={() => handleCategoryTabClick(category.id)}
                className={`px-3.5 py-1.5 text-xs sm:text-[13px] font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26A3E] ${
                  isDirectPick
                    ? 'bg-[#C26A3E] text-[#FAF6F0] border-[#A8532B] shadow-md'
                    : isOpenOnBook
                    ? 'bg-[#241812] text-[#FAF4EB] border-[#241812] shadow-sm'
                    : 'bg-[#FAF6F0] text-[#5A483C] border-[#DFD0B9] hover:border-[#C26A3E]/60 hover:text-[#1F140E]'
                }`}
              >
                <span>{displayName}</span>
                <span
                  className={`ms-1.5 text-[11px] tabular-nums ${
                    isDirectPick || isOpenOnBook ? 'text-[#E8CF9C]' : 'text-[#8C7765]'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* PHYSICAL 3D HARDCOVER MENU BOOK OR LIVE SEARCH SHEET */}
        <Scroll3DMenuStage>
          {searchQuery.trim() ? (
            <div className="max-w-[1040px] mx-auto rounded-2xl bg-gradient-to-br from-[#2E1D14] via-[#1C120C] to-[#261710] p-3 sm:p-4 shadow-[0_28px_60px_-20px_rgba(26,17,12,0.5)] border border-[#D4AF6A]/45">
              <div className="min-h-[520px] bg-[#FBF7F0] rounded-xl p-6 sm:p-9 text-start border border-[#E2D4BF]">
                <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#DFD0B9]">
                  <div>
                    <p className="text-xs font-semibold text-[#C26A3E]">
                      {t.menu.searchResultsTitle}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F140E]">
                      “{searchQuery}” ({searchResults.length})
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="px-4 py-2 bg-[#241812] hover:bg-[#C26A3E] text-[#FAF4EB] text-xs font-semibold rounded-lg transition-colors cursor-pointer shrink-0"
                  >
                    {t.menu.resetFilter}
                  </button>
                </div>

                {searchResults.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3.5">
                    {searchResults.map((item) => {
                      const catName =
                        t.menu.categoryNames[item.category] ||
                        categories.find((c) => c.id === item.category)?.name ||
                        '';
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedDishModal(item)}
                          className="w-full text-start group rounded-lg px-2.5 py-2 -mx-2.5 hover:bg-[#F3E9D8] transition-colors cursor-pointer"
                        >
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-serif text-xl font-semibold text-[#1F140E] group-hover:text-[#A8532B]">
                              {item.name}
                            </span>
                            <span className="flex-1 border-b border-dotted border-[#CBBBA3] mb-1.5" />
                            <span
                              dir="ltr"
                              className="text-sm font-bold text-[#A8532B] tabular-nums whitespace-nowrap"
                            >
                              {item.priceMAD !== null ? `${item.priceMAD} DH` : t.menu.askServer}
                            </span>
                          </div>
                          <p className="text-[11px] font-medium text-[#8C7765] mt-0.5">{catName}</p>
                          {item.description && item.description.trim().length > 0 && (
                            <p className="mt-1 text-xs text-[#5F4D40] leading-relaxed">
                              {item.description}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="py-20 text-center">
                    <p className="font-serif text-2xl font-semibold text-[#1F140E]">
                      {t.menu.noMatchTitle}
                    </p>
                    <p className="text-sm text-[#6C5A4D] mt-2">
                      {t.menu.noMatchPrefix} “{searchQuery}”.
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <FlipMenuBook
              categories={categories}
              menuItems={menuItems}
              business={businessSettings}
              t={t}
              onSelectDish={setSelectedDishModal}
              highlightedCategoryId={selectedCategoryId}
              onActiveCategoriesChange={handleActiveCategoriesChange}
              jumpRequest={jumpRequest}
            />
          )}
        </Scroll3DMenuStage>
      </div>
    </section>
  );
};
