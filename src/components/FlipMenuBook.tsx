import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { MenuCategory, MenuItem, BusinessSettings } from '../types';
import { TranslationDictionary } from '../i18n/translations';
import { ChevronLeft, ChevronRight, BookOpen, BookMarked, Hand, Sparkles } from 'lucide-react';

export interface MenuPageData {
  kind: 'menu';
  id: string;
  category: MenuCategory;
  categoryDisplayName: string;
  items: MenuItem[];
  pageNumber: number;
  isContinuation: boolean;
}

export interface FrontCoverPageData {
  kind: 'front-cover';
  id: 'front-cover';
}

export interface WelcomePageData {
  kind: 'welcome';
  id: 'welcome';
  chapters: Array<{
    categoryId: string;
    name: string;
    count: number;
    firstPageNumber: number;
  }>;
}

export interface ColophonPageData {
  kind: 'colophon';
  id: 'colophon';
}

export interface BackCoverPageData {
  kind: 'back-cover';
  id: 'back-cover';
}

export type BookFace =
  | FrontCoverPageData
  | WelcomePageData
  | MenuPageData
  | ColophonPageData
  | BackCoverPageData;

interface PhysicalLeaf {
  index: number;
  front: BookFace; // visible on the RIGHT side when angle = 0deg
  back: BookFace; // visible on the LEFT side when angle = -180deg
  isCoverFront?: boolean;
  isCoverBack?: boolean;
}

interface FlipMenuBookProps {
  categories: MenuCategory[];
  menuItems: MenuItem[];
  business: BusinessSettings;
  t: TranslationDictionary;
  onSelectDish: (item: MenuItem) => void;
  highlightedCategoryId: string;
  onActiveCategoriesChange?: (catIds: string[], isClosed: boolean) => void;
  jumpRequest: { categoryId: string; nonce: number } | null;
}

function getItemVisualWeight(item: MenuItem): number {
  const desc = (item.description || '').trim();
  const hasPhoto = Boolean(item.imageUrl);
  if (!desc) return hasPhoto ? 1.35 : 1.0;
  if (desc.length <= 58) return hasPhoto ? 1.95 : 1.78;
  return hasPhoto ? 2.45 : 2.3;
}

/**
 * Splits each category into balanced, clip-free pages based on vertical weight budget.
 * Ensures categories with many items or long ingredient lists flow gracefully onto a continuation page.
 */
function buildAutoPaginatedMenuPages(
  categories: MenuCategory[],
  menuItems: MenuItem[],
  categoryNames: Record<string, string>,
  maxWeight: number
): MenuPageData[] {
  const sortedCats = [...categories].sort((a, b) => a.order - b.order);
  const result: MenuPageData[] = [];
  let pageNumber = 1;

  for (const cat of sortedCats) {
    const items = menuItems
      .filter((item) => item.category === cat.id)
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

    if (items.length === 0) continue;

    const displayName = categoryNames[cat.id] || cat.name;
    const totalWeight = items.reduce((sum, item) => sum + getItemVisualWeight(item), 0);

    // Compute minimum chunks needed, then balance weight across chunks so pages look evenly typeset
    const chunkCount = Math.max(1, Math.ceil(totalWeight / maxWeight));
    const targetWeight = totalWeight / chunkCount;

    const chunks: MenuItem[][] = [];
    let currentChunk: MenuItem[] = [];
    let currentWeight = 0;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const w = getItemVisualWeight(item);
      const remainingChunks = chunkCount - chunks.length;

      const exceedsMax = currentChunk.length > 0 && currentWeight + w > maxWeight;
      const shouldBalanceSplit =
        remainingChunks > 1 &&
        currentChunk.length > 0 &&
        currentWeight >= targetWeight * 0.88 &&
        currentWeight + w > targetWeight * 1.12;

      if (exceedsMax || shouldBalanceSplit) {
        chunks.push(currentChunk);
        currentChunk = [item];
        currentWeight = w;
      } else {
        currentChunk.push(item);
        currentWeight += w;
      }
    }

    if (currentChunk.length > 0) {
      chunks.push(currentChunk);
    }

    chunks.forEach((chunkItems, idx) => {
      result.push({
        kind: 'menu',
        id: `${cat.id}-p${idx + 1}`,
        category: cat,
        categoryDisplayName: displayName,
        items: chunkItems,
        pageNumber,
        isContinuation: idx > 0,
      });
      pageNumber += 1;
    });
  }

  return result;
}

/* ============================================================================
   RENDERERS FOR HARDCOVER, WELCOME, MENU PAGE, COLOPHON & BACK COVER
   ============================================================================ */

const LeatherCoverSurface: React.FC<{
  children: React.ReactNode;
  side: 'front' | 'back' | 'mobile';
}> = ({ children, side }) => {
  const radiusClass =
    side === 'front'
      ? 'rounded-r-2xl rounded-l-[4px]'
      : side === 'back'
      ? 'rounded-l-2xl rounded-r-[4px]'
      : 'rounded-2xl';

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-gradient-to-br from-[#2B1B13] via-[#1C110C] to-[#130B07] text-[#FAF4EB] border border-[#D4AF6A]/45 ${radiusClass}`}
      style={{
        boxShadow:
          side === 'front'
            ? 'inset 16px 0 28px -12px rgba(0, 0, 0, 0.72), inset -2px 0 8px rgba(212, 175, 106, 0.16), 0 26px 55px -16px rgba(18, 10, 6, 0.65)'
            : side === 'back'
            ? 'inset -16px 0 28px -12px rgba(0, 0, 0, 0.72), inset 2px 0 8px rgba(212, 175, 106, 0.16), 0 26px 55px -16px rgba(18, 10, 6, 0.65)'
            : 'inset 12px 0 24px -10px rgba(0, 0, 0, 0.7), 0 22px 48px -14px rgba(18, 10, 6, 0.62)',
      }}
    >
      {/* Fine dark leather / woven linen grain overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(rgba(232, 207, 156, 0.16) 0.75px, transparent 0.75px), radial-gradient(circle at 28% 20%, rgba(212, 175, 106, 0.18), transparent 55%), radial-gradient(circle at 75% 82%, rgba(194, 106, 62, 0.14), transparent 50%)',
          backgroundSize: '12px 12px, 100% 100%, 100% 100%',
        }}
      />

      {/* Embossed Leather Spine Crease Groove */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 w-7 ${
          side === 'back' ? 'right-0' : 'left-0'
        }`}
        style={{
          background:
            side === 'back'
              ? 'linear-gradient(270deg, rgba(0,0,0,0.52) 0%, rgba(212,175,106,0.12) 48%, rgba(0,0,0,0.34) 64%, transparent 100%)'
              : 'linear-gradient(90deg, rgba(0,0,0,0.52) 0%, rgba(212,175,106,0.12) 48%, rgba(0,0,0,0.34) 64%, transparent 100%)',
        }}
      />

      {/* Double Embossed Gold Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-5 rounded-lg border border-[#D4AF6A]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[22px] sm:inset-[27px] rounded-md border border-[#D4AF6A]/22"
      />

      {/* Brass Corner Filigree Brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 left-3.5 sm:top-4 sm:left-4 w-5 h-5 border-t-2 border-l-2 border-[#E8CF9C]/75 rounded-tl-sm"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 right-3.5 sm:top-4 sm:right-4 w-5 h-5 border-t-2 border-r-2 border-[#E8CF9C]/75 rounded-tr-sm"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 left-3.5 sm:bottom-4 sm:left-4 w-5 h-5 border-b-2 border-l-2 border-[#E8CF9C]/75 rounded-bl-sm"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 w-5 h-5 border-b-2 border-r-2 border-[#E8CF9C]/75 rounded-br-sm"
      />

      <div className="relative z-10 h-full w-full flex flex-col items-center justify-between px-8 py-10 sm:px-11 sm:py-12 text-center">
        {children}
      </div>
    </div>
  );
};

const PageFaceView: React.FC<{
  face: BookFace;
  side: 'left' | 'right' | 'single';
  business: BusinessSettings;
  t: TranslationDictionary;
  onSelectDish: (item: MenuItem) => void;
  onJumpToCategory: (catId: string) => void;
  onOpenFromFrontCover: () => void;
  onReopenFromBackCover: () => void;
  highlightedCategoryId: string;
}> = ({
  face,
  side,
  business,
  t,
  onSelectDish,
  onJumpToCategory,
  onOpenFromFrontCover,
  onReopenFromBackCover,
  highlightedCategoryId,
}) => {
  /* ---- FRONT HARDCOVER ---- */
  if (face.kind === 'front-cover') {
    const logoSrc = business.logoUrl || '/yours-logo.png';
    return (
      <LeatherCoverSurface side={side === 'single' ? 'mobile' : 'front'}>
        <div className="flex items-center gap-2.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#E8CF9C]/85">
          <span className="h-[1px] w-7 bg-[#D4AF6A]/60" />
          <span>Salé El Jadida</span>
          <span className="h-[1px] w-7 bg-[#D4AF6A]/60" />
        </div>

        <div className="flex flex-col items-center">
          {/* Official Emblem Medallion */}
          <div className="relative mb-6 sm:mb-7">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full bg-[#D4AF6A]/18 blur-xl pointer-events-none"
            />
            <div className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-full bg-[#FAF6F0] border-2 border-[#E8CF9C] p-2.5 flex items-center justify-center shadow-[0_14px_34px_-8px_rgba(0,0,0,0.75),0_0_24px_rgba(232,207,156,0.3)]">
              <img
                src={logoSrc}
                alt={business.name}
                className="h-full w-full object-contain"
                draggable={false}
              />
            </div>
          </div>

          <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#D4AF6A]">
            {t.hero.eyebrow}
          </p>

          <h3 className="mt-2.5 font-serif text-4xl sm:text-[46px] font-semibold tracking-[-0.015em] leading-[1.06] text-[#FAF4EB] brass-text-glow">
            Yours Brunch Menu
          </h3>

          <div className="mt-4 flex items-center justify-center gap-2.5" aria-hidden="true">
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4AF6A]" />
            <span className="h-2 w-2 rotate-45 border border-[#E8CF9C] bg-[#C26A3E]" />
            <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4AF6A]" />
          </div>

          <p className="mt-4 max-w-xs text-xs sm:text-[13px] text-[#DFD0BC]/80 leading-relaxed">
            {t.menu.coverSubtitle}
          </p>
        </div>

        {/* Interactive Open Prompt */}
        <div className="flex flex-col items-center gap-2.5">
          <button
            type="button"
            data-menu-interactive="true"
            onClick={(e) => {
              e.stopPropagation();
              onOpenFromFrontCover();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D4AF6A]/14 hover:bg-[#C26A3E] border border-[#E8CF9C]/55 text-[#FAF4EB] text-xs font-semibold tracking-wide transition-all cursor-pointer shadow-[0_10px_24px_-8px_rgba(0,0,0,0.6)]"
          >
            <BookOpen className="w-4 h-4 text-[#E8CF9C]" />
            <span>{t.menu.openMenu}</span>
          </button>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-[#D4AF6A]/85">
            <Hand className="w-3.5 h-3.5" />
            <span>{t.menu.openCoverHint}</span>
          </span>
        </div>
      </LeatherCoverSurface>
    );
  }

  /* ---- BACK HARDCOVER ---- */
  if (face.kind === 'back-cover') {
    const logoSrc = business.logoUrl || '/yours-logo.png';
    return (
      <LeatherCoverSurface side={side === 'single' ? 'mobile' : 'back'}>
        <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.26em] uppercase text-[#D4AF6A]/80">
          <span className="h-[1px] w-6 bg-[#D4AF6A]/50" />
          <span>Yours Brunch</span>
          <span className="h-[1px] w-6 bg-[#D4AF6A]/50" />
        </div>

        <div className="flex flex-col items-center">
          <div className="h-20 w-20 rounded-full bg-[#FAF6F0] border border-[#E8CF9C]/80 p-2 flex items-center justify-center shadow-[0_12px_28px_-8px_rgba(0,0,0,0.7)] mb-5">
            <img
              src={logoSrc}
              alt={business.name}
              className="h-full w-full object-contain"
              draggable={false}
            />
          </div>
          <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF4EB]">
            {t.menu.backCoverTitle}
          </h3>
          <div className="mt-3.5 flex items-center justify-center gap-2" aria-hidden="true">
            <span className="h-[1px] w-10 bg-[#D4AF6A]/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF6A]" />
            <span className="h-[1px] w-10 bg-[#D4AF6A]/60" />
          </div>
          <p className="mt-4 max-w-xs text-xs sm:text-[13px] text-[#DFD0BC]/80 leading-relaxed">
            {t.menu.backCoverSubtitle}
          </p>
          <p dir="ltr" className="mt-2 text-xs font-medium text-[#E8CF9C] tabular-nums">
            {business.telephone}
          </p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            data-menu-interactive="true"
            onClick={(e) => {
              e.stopPropagation();
              onReopenFromBackCover();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D4AF6A]/14 hover:bg-[#C26A3E] border border-[#E8CF9C]/55 text-[#FAF4EB] text-xs font-semibold tracking-wide transition-all cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#E8CF9C]" />
            <span>{t.menu.openMenu}</span>
          </button>
          <span className="text-[11px] text-[#D4AF6A]/80">{t.menu.reopenCoverHint}</span>
        </div>
      </LeatherCoverSurface>
    );
  }

  /* ---- CREAM PAPER SURFACE (Welcome, Menu Page, or Colophon) ---- */
  const spineShadow =
    side === 'left'
      ? 'inset -26px 0 34px -20px rgba(34, 19, 10, 0.28), inset 1px 0 0 rgba(255,255,255,0.6)'
      : side === 'right'
      ? 'inset 26px 0 34px -20px rgba(34, 19, 10, 0.28), inset -1px 0 0 rgba(255,255,255,0.6)'
      : 'inset 16px 0 24px -18px rgba(34, 19, 10, 0.22)';

  const radiusClass =
    side === 'left'
      ? 'rounded-l-lg rounded-r-[2px] border-r border-[#DFCFAF]'
      : side === 'right'
      ? 'rounded-r-lg rounded-l-[2px]'
      : 'rounded-lg';

  return (
    <div
      style={{ boxShadow: spineShadow }}
      className={`relative h-full w-full overflow-hidden bg-[#FBF7F0] text-[#1F140E] flex flex-col justify-between px-6 py-6 sm:px-8 sm:py-7 lg:px-9 lg:py-7 ${radiusClass}`}
    >
      {/* Warm cream linen paper texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 12%, rgba(232, 207, 156, 0.2), transparent 52%), radial-gradient(circle at 82% 88%, rgba(194, 106, 62, 0.08), transparent 52%)',
        }}
      />

      {/* Printed Brass Architectural Double Border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 sm:inset-3.5 rounded-sm border border-[#D4AF6A]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[16px] sm:inset-[18px] rounded-[2px] border border-[#D4AF6A]/20"
      />

      {/* INSIDE FRONT COVER: WELCOME & TABLE OF CONTENTS */}
      {face.kind === 'welcome' && (
        <>
          <div className="relative z-10 flex-1 flex flex-col justify-between py-1">
            <div className="text-center pb-3.5 border-b border-[#E3D4BC]">
              <p className="text-[10px] font-semibold tracking-[0.24em] text-[#C26A3E] uppercase">
                Yours Brunch
              </p>
              <h3 className="mt-1 font-serif text-2xl sm:text-[28px] font-semibold text-[#1F140E] leading-tight">
                {t.menu.welcomeTitle}
              </h3>
              <p className="mt-2 text-xs text-[#655245] leading-relaxed max-w-sm mx-auto">
                {t.menu.welcomeNote}
              </p>
            </div>

            <div className="my-auto py-3">
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8C7765] mb-2.5 text-center">
                {t.menu.contentsTitle}
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {face.chapters.map((chap) => (
                  <button
                    key={chap.categoryId}
                    type="button"
                    data-menu-interactive="true"
                    onClick={(e) => {
                      e.stopPropagation();
                      onJumpToCategory(chap.categoryId);
                    }}
                    className="w-full flex items-baseline gap-2 px-2.5 py-1 rounded-md hover:bg-[#F1E6D4] transition-colors cursor-pointer group text-start"
                  >
                    <span className="font-serif text-[16px] sm:text-[17px] font-semibold text-[#1F140E] group-hover:text-[#A8532B] transition-colors">
                      {chap.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex-1 border-b border-dotted border-[#CBBBA3] mb-1"
                    />
                    <span className="text-[11px] font-semibold text-[#8C7765] group-hover:text-[#C26A3E] tabular-nums shrink-0">
                      p. {String(chap.firstPageNumber).padStart(2, '0')}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-2.5 border-t border-[#E6D9C4] flex items-center justify-between text-[11px] font-medium text-[#8C7765]">
            <span>Salé El Jadida · Morocco</span>
            <span dir="ltr" className="tabular-nums">
              {business.closingTime}
            </span>
          </div>
        </>
      )}

      {/* END COLOPHON PAGE (paired opposite last menu page if odd) */}
      {face.kind === 'colophon' && (
        <>
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4">
            <Sparkles className="w-5 h-5 text-[#C26A3E] mb-4" />
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C26A3E] uppercase">
              Yours Brunch
            </p>
            <h3 className="mt-2 font-serif text-3xl font-semibold text-[#1F140E]">
              {t.menu.backCoverTitle}
            </h3>
            <div className="mt-3.5 flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-[1px] w-10 bg-[#D4AF6A]/70" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#C26A3E]" />
              <span className="h-[1px] w-10 bg-[#D4AF6A]/70" />
            </div>
            <p className="mt-4 text-xs sm:text-sm text-[#655245] leading-relaxed max-w-xs">
              {t.about.philosophyQuote}
            </p>
            <div className="mt-7 pt-5 border-t border-[#E3D4BC] w-full max-w-[260px] space-y-1.5 text-xs text-[#6C5A4D]">
              <p className="font-semibold text-[#1F140E]">{business.plusCode}</p>
              <p>
                {t.footer.openDailyUntil} {business.closingTime}
              </p>
              <p dir="ltr" className="tabular-nums font-medium text-[#A8532B]">
                {business.telephone}
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-2.5 border-t border-[#E6D9C4] flex items-center justify-between text-[11px] font-medium text-[#8C7765]">
            <span>Yours Brunch · Salé El Jadida</span>
            <span>Fin</span>
          </div>
        </>
      )}

      {/* REGULAR MENU PAGE */}
      {face.kind === 'menu' && (
        <>
          <div className="relative z-10 flex-1 flex flex-col min-h-0">
            {/* Chapter Header */}
            <div
              className={`pb-3 mb-3.5 border-b text-center transition-colors shrink-0 ${
                highlightedCategoryId === face.category.id
                  ? 'border-[#C26A3E]/65'
                  : 'border-[#DFD0B9]'
              }`}
            >
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C26A3E] uppercase">
                Yours Brunch
              </p>
              <h3 className="mt-0.5 font-serif text-[26px] sm:text-[30px] font-semibold text-[#1F140E] leading-tight">
                {face.categoryDisplayName}
                {face.isContinuation && (
                  <span className="ms-2 font-sans text-xs font-medium italic text-[#8C7765]">
                    ({t.menu.continuedLabel})
                  </span>
                )}
              </h3>
              <div className="mt-2 flex items-center justify-center gap-2" aria-hidden="true">
                <span className="h-[1px] w-9 bg-[#D4AF6A]/70" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#C26A3E]" />
                <span className="h-[1px] w-9 bg-[#D4AF6A]/70" />
              </div>
            </div>

            {/* Menu Dish List — Balanced & Clip-Free */}
            <div className="space-y-1 sm:space-y-1.5 flex-1">
              {face.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-menu-interactive="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectDish(item);
                  }}
                  className="w-full text-start group rounded-lg px-2 py-1 -mx-2 hover:bg-[#F3E9D8]/85 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26A3E]"
                >
                  <div className="flex items-start gap-2.5">
                    {item.imageUrl && (
                      <div className="h-10 w-10 rounded-md overflow-hidden border border-[#DFD0B9] shrink-0 mt-0.5 bg-[#241812]">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                          draggable={false}
                        />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-serif text-[17px] sm:text-[18.5px] font-semibold text-[#1F140E] group-hover:text-[#A8532B] transition-colors leading-snug">
                          {item.name}
                        </span>

                        <span
                          aria-hidden="true"
                          className="flex-1 border-b border-dotted border-[#CBBBA3] mb-1 min-w-[14px]"
                        />

                        <span
                          dir="ltr"
                          className="text-[13px] sm:text-sm font-bold text-[#A8532B] tabular-nums whitespace-nowrap shrink-0"
                        >
                          {item.priceMAD !== null ? `${item.priceMAD} DH` : t.menu.askServer}
                        </span>
                      </div>

                      {item.description && item.description.trim().length > 0 && (
                        <p className="mt-0.5 text-[11px] sm:text-[12px] text-[#5F4D40] leading-snug pe-1">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Printed Page Footer */}
          <div className="relative z-10 mt-3 pt-2.5 border-t border-[#E6D9C4] flex items-center justify-between text-[11px] font-medium text-[#8C7765] tabular-nums shrink-0">
            <span>Yours Brunch · Salé El Jadida</span>
            <span>
              {t.menu.pageLabel} {String(face.pageNumber).padStart(2, '0')}
            </span>
          </div>
        </>
      )}
    </div>
  );
};

/* ============================================================================
   MAIN 3D PHYSICAL FLIP MENU BOOK COMPONENT (DESKTOP 2-PAGE + MOBILE 1-PAGE)
   ============================================================================ */

export const FlipMenuBook: React.FC<FlipMenuBookProps> = ({
  categories,
  menuItems,
  business,
  t,
  onSelectDish,
  highlightedCategoryId,
  onActiveCategoriesChange,
  jumpRequest,
}) => {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  // Desktop leaf index: 0 = Closed Front Cover, 1..totalLeaves-1 = Open Spreads, totalLeaves = Closed Back Cover
  const [currentLeaf, setCurrentLeaf] = useState<number>(0);
  // Mobile single-page index: 0 = Front Cover, 1 = Welcome, 2..N+1 = Menu pages, N+2 = Back Cover
  const [mobilePage, setMobilePage] = useState<number>(0);

  // Turning leaf z-index tracker so animated flips always stay visually on top
  const [turningLeaf, setTurningLeaf] = useState<number | null>(null);
  const turningTimerRef = useRef<number | null>(null);
  const cascadeTimersRef = useRef<number[]>([]);

  // Desktop hover corner curl feedback
  const [hoverCorner, setHoverCorner] = useState<'left' | 'right' | null>(null);

  // Interactive pointer drag state (Desktop & Mobile)
  const bookStageRef = useRef<HTMLDivElement | null>(null);
  const [dragState, setDragState] = useState<{
    leafIndex: number;
    direction: 'forward' | 'backward';
    startX: number;
    startY: number;
    angle: number; // -180 .. 0
    hasMoved: boolean;
    startedOnCornerOrCover: boolean;
  } | null>(null);

  // Mobile & Tablet finger drag state (with velocity tracking for silky flicks)
  const [mobileDrag, setMobileDrag] = useState<{
    pageIndex: number;
    direction: 'forward' | 'backward';
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    velocityX: number;
    angle: number; // -180 .. 0
    hasMoved: boolean;
    lockedAxis: 'none' | 'x' | 'y';
  } | null>(null);

  // Breakpoint listener
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (turningTimerRef.current) window.clearTimeout(turningTimerRef.current);
      cascadeTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // Auto-paginate menu items cleanly so zero text is ever clipped at friendly viewport heights
  const menuPages = useMemo(
    () =>
      buildAutoPaginatedMenuPages(
        categories,
        menuItems,
        t.menu.categoryNames,
        isDesktop ? 8.2 : 7.4
      ),
    [categories, menuItems, t.menu.categoryNames, isDesktop]
  );

  // Table of contents metadata for Welcome page
  const chapters = useMemo(() => {
    const seen = new Set<string>();
    const list: WelcomePageData['chapters'] = [];
    for (const p of menuPages) {
      if (seen.has(p.category.id)) continue;
      seen.add(p.category.id);
      const count = menuItems.filter((item) => item.category === p.category.id).length;
      list.push({
        categoryId: p.category.id,
        name: p.categoryDisplayName,
        count,
        firstPageNumber: p.pageNumber,
      });
    }
    return list;
  }, [menuPages, menuItems]);

  // Build physical double-sided Desktop Leaves
  const desktopLeaves = useMemo<PhysicalLeaf[]>(() => {
    const leaves: PhysicalLeaf[] = [];
    // Leaf 0: Front Cover (front) & Welcome/Contents (back)
    leaves.push({
      index: 0,
      front: { kind: 'front-cover', id: 'front-cover' },
      back: { kind: 'welcome', id: 'welcome', chapters },
      isCoverFront: true,
    });

    // Pair menu pages onto front (right) and back (left) of interior sheets
    let cursor = 0;
    while (cursor < menuPages.length) {
      const frontPage = menuPages[cursor];
      const backPage = menuPages[cursor + 1];

      if (backPage) {
        leaves.push({
          index: leaves.length,
          front: frontPage,
          back: backPage,
        });
        cursor += 2;
      } else {
        // Odd final menu page pairs directly with the Back Hardcover!
        leaves.push({
          index: leaves.length,
          front: frontPage,
          back: { kind: 'back-cover', id: 'back-cover' },
          isCoverBack: true,
        });
        cursor += 1;
        return leaves;
      }
    }

    // Even menu pages -> add final Colophon (front) + Back Hardcover (back) leaf
    leaves.push({
      index: leaves.length,
      front: { kind: 'colophon', id: 'colophon' },
      back: { kind: 'back-cover', id: 'back-cover' },
      isCoverBack: true,
    });

    return leaves;
  }, [menuPages, chapters]);

  // Build single-page stack for Mobile & Tablet
  const mobilePages = useMemo<BookFace[]>(() => {
    return [
      { kind: 'front-cover', id: 'front-cover' },
      { kind: 'welcome', id: 'welcome', chapters },
      ...menuPages,
      { kind: 'back-cover', id: 'back-cover' },
    ];
  }, [chapters, menuPages]);

  const totalLeaves = desktopLeaves.length;
  const safeCurrentLeaf = Math.min(currentLeaf, totalLeaves);
  const safeMobilePage = Math.min(mobilePage, mobilePages.length - 1);

  const isBookClosedDesktop = safeCurrentLeaf === 0 || safeCurrentLeaf === totalLeaves;
  const isBookClosedMobile = safeMobilePage === 0 || safeMobilePage === mobilePages.length - 1;
  const isBookClosed = isDesktop ? isBookClosedDesktop : isBookClosedMobile;

  // Report visible category IDs back to MenuSection so category tabs stay synced
  useEffect(() => {
    if (!onActiveCategoriesChange) return;
    if (isDesktop) {
      const ids: string[] = [];
      if (safeCurrentLeaf > 0 && safeCurrentLeaf < totalLeaves) {
        const leftFace = desktopLeaves[safeCurrentLeaf - 1]?.back;
        const rightFace = desktopLeaves[safeCurrentLeaf]?.front;
        if (leftFace?.kind === 'menu') ids.push(leftFace.category.id);
        if (rightFace?.kind === 'menu') ids.push(rightFace.category.id);
      }
      onActiveCategoriesChange(ids, isBookClosedDesktop);
    } else {
      const activeFace = mobilePages[safeMobilePage];
      const ids = activeFace?.kind === 'menu' ? [activeFace.category.id] : [];
      onActiveCategoriesChange(ids, isBookClosedMobile);
    }
  }, [
    isDesktop,
    safeCurrentLeaf,
    totalLeaves,
    desktopLeaves,
    safeMobilePage,
    mobilePages,
    isBookClosedDesktop,
    isBookClosedMobile,
    onActiveCategoriesChange,
  ]);

  const markTurningLeaf = useCallback((leafIdx: number) => {
    setTurningLeaf(leafIdx);
    if (turningTimerRef.current) window.clearTimeout(turningTimerRef.current);
    turningTimerRef.current = window.setTimeout(() => {
      setTurningLeaf(null);
    }, 700);
  }, []);

  const clearCascade = useCallback(() => {
    cascadeTimersRef.current.forEach((id) => window.clearTimeout(id));
    cascadeTimersRef.current = [];
  }, []);

  const cascadeToDesktopLeaf = useCallback(
    (targetLeaf: number) => {
      clearCascade();
      const clamped = Math.max(0, Math.min(totalLeaves, targetLeaf));
      if (clamped === safeCurrentLeaf) return;

      const diff = clamped - safeCurrentLeaf;
      const steps = Math.abs(diff);

      if (steps === 1) {
        markTurningLeaf(diff > 0 ? safeCurrentLeaf : safeCurrentLeaf - 1);
        setCurrentLeaf(clamped);
        return;
      }

      // Riffle pages realistically in quick succession
      const dir = diff > 0 ? 1 : -1;
      const stepDelay = Math.max(65, Math.min(115, Math.floor(520 / steps)));
      for (let s = 1; s <= steps; s++) {
        const nextVal = safeCurrentLeaf + dir * s;
        const leafMoving = dir > 0 ? nextVal - 1 : nextVal;
        const timerId = window.setTimeout(() => {
          markTurningLeaf(leafMoving);
          setCurrentLeaf(nextVal);
        }, (s - 1) * stepDelay);
        cascadeTimersRef.current.push(timerId);
      }
    },
    [clearCascade, totalLeaves, safeCurrentLeaf, markTurningLeaf]
  );

  const cascadeToMobilePage = useCallback(
    (targetIdx: number) => {
      clearCascade();
      const clamped = Math.max(0, Math.min(mobilePages.length - 1, targetIdx));
      if (clamped === safeMobilePage) return;

      const diff = clamped - safeMobilePage;
      const steps = Math.abs(diff);
      if (steps <= 1 || steps > 6) {
        // Direct flip for single step or jump directly when far away on mobile
        markTurningLeaf(diff > 0 ? safeMobilePage : clamped);
        setMobilePage(clamped);
        return;
      }

      const dir = diff > 0 ? 1 : -1;
      for (let s = 1; s <= steps; s++) {
        const nextVal = safeMobilePage + dir * s;
        const timerId = window.setTimeout(() => {
          markTurningLeaf(dir > 0 ? nextVal - 1 : nextVal);
          setMobilePage(nextVal);
        }, (s - 1) * 85);
        cascadeTimersRef.current.push(timerId);
      }
    },
    [clearCascade, mobilePages.length, safeMobilePage, markTurningLeaf]
  );

  const goNext = useCallback(() => {
    setHoverCorner(null);
    if (isDesktop) {
      if (safeCurrentLeaf < totalLeaves) {
        cascadeToDesktopLeaf(safeCurrentLeaf + 1);
      }
    } else {
      if (safeMobilePage < mobilePages.length - 1) {
        cascadeToMobilePage(safeMobilePage + 1);
      }
    }
  }, [
    isDesktop,
    safeCurrentLeaf,
    totalLeaves,
    cascadeToDesktopLeaf,
    safeMobilePage,
    mobilePages.length,
    cascadeToMobilePage,
  ]);

  const goPrev = useCallback(() => {
    setHoverCorner(null);
    if (isDesktop) {
      if (safeCurrentLeaf > 0) {
        cascadeToDesktopLeaf(safeCurrentLeaf - 1);
      }
    } else {
      if (safeMobilePage > 0) {
        cascadeToMobilePage(safeMobilePage - 1);
      }
    }
  }, [isDesktop, safeCurrentLeaf, cascadeToDesktopLeaf, safeMobilePage, cascadeToMobilePage]);

  const openBook = useCallback(() => {
    setHoverCorner(null);
    if (isDesktop) {
      cascadeToDesktopLeaf(1);
    } else {
      cascadeToMobilePage(1);
    }
  }, [isDesktop, cascadeToDesktopLeaf, cascadeToMobilePage]);

  const closeBook = useCallback(() => {
    setHoverCorner(null);
    if (isDesktop) {
      cascadeToDesktopLeaf(0);
    } else {
      cascadeToMobilePage(0);
    }
  }, [isDesktop, cascadeToDesktopLeaf, cascadeToMobilePage]);

  const jumpToCategory = useCallback(
    (categoryId: string) => {
      setHoverCorner(null);
      if (isDesktop) {
        // Find the first leaf where this category appears (either on front or back)
        for (let i = 1; i < desktopLeaves.length; i++) {
          const leaf = desktopLeaves[i];
          if (leaf.front.kind === 'menu' && leaf.front.category.id === categoryId) {
            cascadeToDesktopLeaf(i);
            return;
          }
          if (leaf.back.kind === 'menu' && leaf.back.category.id === categoryId) {
            cascadeToDesktopLeaf(i + 1);
            return;
          }
        }
      } else {
        const idx = mobilePages.findIndex(
          (p) => p.kind === 'menu' && p.category.id === categoryId
        );
        if (idx >= 0) {
          cascadeToMobilePage(idx);
        }
      }
    },
    [isDesktop, desktopLeaves, cascadeToDesktopLeaf, mobilePages, cascadeToMobilePage]
  );

  // Respond to external category tab jumps from MenuSection
  useEffect(() => {
    if (!jumpRequest) return;
    jumpToCategory(jumpRequest.categoryId);
  }, [jumpRequest, jumpToCategory]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'Escape' && !isBookClosed) {
      e.preventDefault();
      closeBook();
    }
  };

  /* ==========================================================================
     DESKTOP POINTER DRAG & CORNER-PEEL PHYSICS
     ========================================================================== */
  const handleDesktopPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop || e.button !== 0) return;
    const target = e.target as HTMLElement;
    const isInteractiveBtn = Boolean(target.closest('[data-menu-interactive="true"]'));
    const isCornerZone = Boolean(target.closest('[data-flip-corner]'));

    // Let dish/chapter buttons handle normal clicks without starting a drag unless corner
    if (isInteractiveBtn && !isCornerZone) return;

    const stageEl = bookStageRef.current;
    if (!stageEl) return;
    const rect = stageEl.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;

    let direction: 'forward' | 'backward' | null = null;
    let leafIndex = -1;

    if (safeCurrentLeaf === 0) {
      // Closed front cover sits dead center
      if (relX >= 0.22 && relX <= 0.78) {
        direction = 'forward';
        leafIndex = 0;
      }
    } else if (safeCurrentLeaf === totalLeaves) {
      // Closed back cover sits dead center
      if (relX >= 0.22 && relX <= 0.78) {
        direction = 'backward';
        leafIndex = totalLeaves - 1;
      }
    } else {
      // Open two-page spread
      if (relX >= 0.5 && safeCurrentLeaf < totalLeaves) {
        direction = 'forward';
        leafIndex = safeCurrentLeaf;
      } else if (relX < 0.5 && safeCurrentLeaf > 0) {
        direction = 'backward';
        leafIndex = safeCurrentLeaf - 1;
      }
    }

    if (!direction || leafIndex < 0) return;

    clearCascade();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragState({
      leafIndex,
      direction,
      startX: e.clientX,
      startY: e.clientY,
      angle: direction === 'forward' ? 0 : -180,
      hasMoved: false,
      startedOnCornerOrCover:
        isCornerZone || safeCurrentLeaf === 0 || safeCurrentLeaf === totalLeaves,
    });
  };

  const handleDesktopPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState || !bookStageRef.current) return;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    const movedEnough = dragState.hasMoved || Math.abs(dx) > 6 || Math.abs(dy) > 6;

    const pageWidth = Math.max(260, bookStageRef.current.getBoundingClientRect().width * 0.5);
    let nextAngle = dragState.angle;

    if (dragState.direction === 'forward') {
      const progress = Math.max(0, Math.min(1, -dx / (pageWidth * 0.88)));
      nextAngle = -180 * progress;
    } else {
      const progress = Math.max(0, Math.min(1, dx / (pageWidth * 0.88)));
      nextAngle = -180 + 180 * progress;
    }

    setDragState((prev) =>
      prev ? { ...prev, angle: nextAngle, hasMoved: movedEnough } : null
    );
  };

  const finishDesktopPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState) return;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore if capture already released
    }

    const { direction, angle, hasMoved, startedOnCornerOrCover, leafIndex } = dragState;
    setDragState(null);

    if (!hasMoved) {
      if (startedOnCornerOrCover) {
        if (direction === 'forward') goNext();
        else goPrev();
      }
      return;
    }

    if (direction === 'forward') {
      if (angle <= -45) {
        markTurningLeaf(leafIndex);
        setCurrentLeaf(Math.min(totalLeaves, leafIndex + 1));
      } else {
        markTurningLeaf(leafIndex);
      }
    } else {
      if (angle >= -135) {
        markTurningLeaf(leafIndex);
        setCurrentLeaf(Math.max(0, leafIndex));
      } else {
        markTurningLeaf(leafIndex);
      }
    }
  };

  /* ==========================================================================
     MOBILE & TABLET SINGLE-PAGE FINGER DRAG / CORNER-PEEL PHYSICS (PC-GRADE)
     ========================================================================== */
  const startMobileDragAt = (clientX: number, clientY: number) => {
    const now = performance.now();
    clearCascade();
    setMobileDrag({
      pageIndex: safeMobilePage,
      direction: 'forward',
      startX: clientX,
      startY: clientY,
      lastX: clientX,
      lastTime: now,
      velocityX: 0,
      angle: 0,
      hasMoved: false,
      lockedAxis: 'none',
    });
  };

  const moveMobileDragTo = (clientX: number, clientY: number) => {
    if (!mobileDrag) return;
    const now = performance.now();
    const dx = clientX - mobileDrag.startX;
    const dy = clientY - mobileDrag.startY;
    const dt = Math.max(1, now - mobileDrag.lastTime);
    const instantVelocity = (clientX - mobileDrag.lastX) / dt;
    const smoothVelocity = mobileDrag.velocityX * 0.45 + instantVelocity * 0.55;

    let axis = mobileDrag.lockedAxis;
    if (axis === 'none') {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.1) {
        axis = 'x';
      } else if (Math.abs(dy) > 10) {
        axis = 'y';
      }
    }

    if (axis === 'y') {
      setMobileDrag((prev) => (prev ? { ...prev, lockedAxis: 'y' } : null));
      return;
    }

    if (axis === 'x') {
      const stageWidth = Math.max(260, bookStageRef.current?.getBoundingClientRect().width || 360);
      if (dx < 0 && safeMobilePage < mobilePages.length - 1) {
        const progress = Math.max(0, Math.min(1, -dx / (stageWidth * 0.82)));
        setMobileDrag({
          ...mobileDrag,
          direction: 'forward',
          pageIndex: safeMobilePage,
          lastX: clientX,
          lastTime: now,
          velocityX: smoothVelocity,
          angle: -180 * progress,
          hasMoved: true,
          lockedAxis: 'x',
        });
      } else if (dx > 0 && safeMobilePage > 0) {
        const progress = Math.max(0, Math.min(1, dx / (stageWidth * 0.82)));
        setMobileDrag({
          ...mobileDrag,
          direction: 'backward',
          pageIndex: safeMobilePage - 1,
          lastX: clientX,
          lastTime: now,
          velocityX: smoothVelocity,
          angle: -180 + 180 * progress,
          hasMoved: true,
          lockedAxis: 'x',
        });
      }
    }
  };

  const endMobileDrag = () => {
    if (!mobileDrag) return;
    const { hasMoved, direction, angle, lockedAxis, pageIndex, velocityX } = mobileDrag;
    setMobileDrag(null);

    if (!hasMoved || lockedAxis !== 'x') return;

    // Commit turn smoothly on either threshold angle OR natural flick velocity
    if (direction === 'forward') {
      if (angle <= -38 || velocityX <= -0.32) {
        markTurningLeaf(pageIndex);
        setMobilePage(Math.min(mobilePages.length - 1, pageIndex + 1));
      } else {
        // Spring smoothly back to resting flat position
        markTurningLeaf(pageIndex);
      }
    } else {
      if (angle >= -142 || velocityX >= 0.32) {
        markTurningLeaf(pageIndex);
        setMobilePage(Math.max(0, pageIndex));
      } else {
        // Spring smoothly back to turned state
        markTurningLeaf(pageIndex);
      }
    }
  };

  const handleMobileTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isDesktop || e.touches.length !== 1) return;
    startMobileDragAt(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handleMobileTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!mobileDrag || e.touches.length !== 1) return;
    moveMobileDragTo(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handleMobileTouchEnd = () => {
    endMobileDrag();
  };

  const handleMobilePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDesktop || e.pointerType === 'touch' || e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('[data-menu-interactive="true"]')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startMobileDragAt(e.clientX, e.clientY);
  };

  const handleMobilePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDesktop || e.pointerType === 'touch' || !mobileDrag) return;
    moveMobileDragTo(e.clientX, e.clientY);
  };

  const handleMobilePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDesktop || e.pointerType === 'touch') return;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore if capture already released
    }
    endMobileDrag();
  };

  /* ==========================================================================
     COMPUTE BOOK CENTER SHIFT & PAPER STACK THICKNESS (DESKTOP)
     ========================================================================== */
  const bookShiftPercent = useMemo(() => {
    // Interpolate smoothly while dragging Leaf 0 (front cover) or Final Leaf (back cover)
    if (dragState) {
      if (dragState.leafIndex === 0) {
        const progress = Math.abs(dragState.angle) / 180; // 0 = closed front (-25%), 1 = open (0%)
        return -25 * (1 - progress);
      }
      if (dragState.leafIndex === totalLeaves - 1) {
        const progress = Math.abs(dragState.angle) / 180; // 0 = open (0%), 1 = closed back (+25%)
        return 25 * progress;
      }
    }
    if (safeCurrentLeaf === 0) return -25;
    if (safeCurrentLeaf === totalLeaves) return 25;
    return 0;
  }, [dragState, safeCurrentLeaf, totalLeaves]);

  // Dynamic paper block thickness along left and right outer edges (scales naturally as you flip)
  const leftStackPx =
    safeCurrentLeaf === 0 || safeCurrentLeaf === totalLeaves
      ? 0
      : Math.max(3, Math.round(((safeCurrentLeaf - 1) / Math.max(1, totalLeaves - 2)) * 13) + 3);
  const rightStackPx =
    safeCurrentLeaf === totalLeaves
      ? 0
      : safeCurrentLeaf === 0
      ? 11
      : Math.max(
          3,
          Math.round(((totalLeaves - 1 - safeCurrentLeaf) / Math.max(1, totalLeaves - 2)) * 13) + 3
        );

  // Dynamic cast shadow strength from actively dragged or turning sheet
  const activeDragLift = dragState
    ? Math.sin((Math.abs(dragState.angle) / 180) * Math.PI)
    : 0;

  // Compute human-readable status pill for controls bar
  const desktopStatusLabel = useMemo(() => {
    if (safeCurrentLeaf === 0) return 'Yours Brunch Menu';
    if (safeCurrentLeaf === totalLeaves) return t.menu.backCoverTitle;
    const leftFace = desktopLeaves[safeCurrentLeaf - 1]?.back;
    const rightFace = desktopLeaves[safeCurrentLeaf]?.front;
    const leftNum = leftFace?.kind === 'menu' ? leftFace.pageNumber : null;
    const rightNum = rightFace?.kind === 'menu' ? rightFace.pageNumber : null;
    if (leftNum && rightNum) {
      return `${t.menu.pageLabel} ${leftNum}–${rightNum} / ${menuPages.length}`;
    }
    if (rightNum) {
      return `${t.menu.pageLabel} ${rightNum} / ${menuPages.length}`;
    }
    if (leftNum) {
      return `${t.menu.pageLabel} ${leftNum} / ${menuPages.length}`;
    }
    return `Yours Brunch`;
  }, [safeCurrentLeaf, totalLeaves, desktopLeaves, menuPages.length, t.menu]);

  const mobileStatusLabel = useMemo(() => {
    const face = mobilePages[safeMobilePage];
    if (!face || face.kind === 'front-cover') return 'Yours Brunch Menu';
    if (face.kind === 'back-cover') return t.menu.backCoverTitle;
    if (face.kind === 'welcome') return t.menu.contentsTitle;
    if (face.kind === 'menu') {
      return `${t.menu.pageLabel} ${face.pageNumber} / ${menuPages.length}`;
    }
    return 'Yours Brunch';
  }, [mobilePages, safeMobilePage, menuPages.length, t.menu]);

  const canGoPrev = isDesktop ? safeCurrentLeaf > 0 : safeMobilePage > 0;
  const canGoNext = isDesktop
    ? safeCurrentLeaf < totalLeaves
    : safeMobilePage < mobilePages.length - 1;

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative focus:outline-none select-none"
      aria-label="Interactive physical Yours Brunch menu book"
    >
      {/* ====================================================================
          DESKTOP 2-PAGE DOUBLE-SIDED 3D PHYSICAL BOOK
          ==================================================================== */}
      {isDesktop ? (
        <div className="relative flex items-center justify-center gap-4 xl:gap-6">
          {/* PC LEFT ARROW */}
          <button
            type="button"
            onClick={goPrev}
            disabled={!canGoPrev}
            aria-label={t.menu.prevPage}
            className={`flex h-13 w-13 rounded-full items-center justify-center shrink-0 border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26A3E] ${
              canGoPrev
                ? 'bg-[#241812] hover:bg-[#C26A3E] text-[#FAF4EB] border-[#D4AF6A]/60 shadow-[0_14px_28px_-10px_rgba(26,17,12,0.55)] hover:-translate-x-0.5 active:translate-y-0.5'
                : 'bg-[#E7DCCB] text-[#A99886] border-[#D8C8B2] cursor-not-allowed opacity-55'
            }`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* 3D PERSPECTIVE BOOK STAGE — Friendly Viewport Proportions */}
          <div
            ref={bookStageRef}
            dir="ltr"
            onPointerDown={handleDesktopPointerDown}
            onPointerMove={handleDesktopPointerMove}
            onPointerUp={finishDesktopPointer}
            onPointerCancel={finishDesktopPointer}
            className="relative w-full max-w-[960px] xl:max-w-[1020px] h-[min(600px,calc(100svh-13.5rem))] min-h-[520px] touch-pan-y"
            style={{
              perspective: '2200px',
              perspectiveOrigin: '50% 48%',
              cursor: dragState ? 'grabbing' : 'default',
            }}
          >
            {/* Ambient Tabletop Shadow underneath the Book */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 h-12 rounded-full bg-[#1C110A]/30 blur-2xl transition-all duration-500"
              style={{
                width: isBookClosedDesktop ? '48%' : '92%',
              }}
            />

            {/* Gliding 3D Book Assembly (Centers closed cover or centered 2-page spread) */}
            <div
              className="relative w-full h-full"
              style={{
                transformStyle: 'preserve-3d',
                transform: `translateX(${bookShiftPercent}%)`,
                transition: dragState
                  ? 'none'
                  : 'transform 640ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* OPEN HARDCOVER LEATHER BACKING BOARD (visible around pages when open) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-3 -inset-y-2.5 rounded-2xl bg-gradient-to-br from-[#2B1B13] via-[#1B100B] to-[#24160F] border border-[#D4AF6A]/45 transition-opacity duration-500"
                style={{
                  opacity: isBookClosedDesktop && !dragState ? 0 : 1,
                  boxShadow:
                    '0 32px 64px -22px rgba(24, 14, 9, 0.62), 0 12px 24px -10px rgba(24, 14, 9, 0.35)',
                  transform: 'translateZ(-4px)',
                }}
              >
                {/* Leather cover brass corner hardware */}
                <span className="absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#D4AF6A]/65 rounded-tl-sm" />
                <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#D4AF6A]/65 rounded-tr-sm" />
                <span className="absolute bottom-1.5 left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#D4AF6A]/65 rounded-bl-sm" />
                <span className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#D4AF6A]/65 rounded-br-sm" />
              </div>

              {/* PHYSICAL LAYERED PAPER STACK — LEFT SIDE (grows as you turn forward) */}
              {leftStackPx > 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[4px] bottom-[4px] rounded-l-md transition-all duration-500"
                  style={{
                    left: `-${leftStackPx}px`,
                    width: `${leftStackPx + 4}px`,
                    backgroundImage:
                      'repeating-linear-gradient(90deg, #EDE3D0 0px, #EDE3D0 1.5px, #D5C5AC 1.5px, #D5C5AC 2.8px)',
                    boxShadow: 'inset 3px 0 6px rgba(31,20,14,0.22)',
                    borderTop: '1px solid #D8C9B0',
                    borderBottom: '1px solid #D8C9B0',
                    borderLeft: '1px solid #CBB99C',
                  }}
                />
              )}

              {/* PHYSICAL LAYERED PAPER STACK — RIGHT SIDE (shrinks as you progress; peeks out when closed) */}
              {rightStackPx > 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[5px] bottom-[5px] rounded-r-md transition-all duration-500"
                  style={{
                    right: `-${rightStackPx}px`,
                    width: `${rightStackPx + 4}px`,
                    backgroundImage:
                      'repeating-linear-gradient(90deg, #D5C5AC 0px, #D5C5AC 1.3px, #EFE5D3 1.3px, #EFE5D3 2.8px)',
                    boxShadow: 'inset -3px 0 6px rgba(31,20,14,0.22)',
                    borderTop: '1px solid #D8C9B0',
                    borderBottom: '1px solid #D8C9B0',
                    borderRight: '1px solid #CBB99C',
                  }}
                />
              )}

              {/* CLOSED BOOK BACK-COVER THICKNESS BEVEL */}
              {safeCurrentLeaf === 0 && !dragState && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[3px] -bottom-[3px] left-[50%] right-[-14px] rounded-r-2xl bg-[#1A100B] border-r border-b border-[#D4AF6A]/40"
                  style={{ transform: 'translateZ(-6px)' }}
                />
              )}

              {/* CENTER SPINE RIBBON & DEPTH CREASE (when open) */}
              {!isBookClosedDesktop && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 z-30"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(24,14,9,0) 0%, rgba(24,14,9,0.22) 45%, rgba(24,14,9,0.42) 50%, rgba(24,14,9,0.22) 55%, rgba(24,14,9,0) 100%)',
                  }}
                />
              )}

              {/* DYNAMIC CAST SHADOW ONTO UNDERNEATH PAGES DURING DRAG */}
              {activeDragLift > 0.02 && dragState && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 z-20 transition-none"
                  style={{
                    left: dragState.angle > -90 ? '50%' : '0%',
                    width: '50%',
                    background:
                      dragState.angle > -90
                        ? `linear-gradient(90deg, rgba(22,12,7,${(activeDragLift * 0.34).toFixed(
                            3
                          )}) 0%, rgba(22,12,7,${(activeDragLift * 0.14).toFixed(
                            3
                          )}) 45%, transparent 88%)`
                        : `linear-gradient(270deg, rgba(22,12,7,${(activeDragLift * 0.34).toFixed(
                            3
                          )}) 0%, rgba(22,12,7,${(activeDragLift * 0.14).toFixed(
                            3
                          )}) 45%, transparent 88%)`,
                  }}
                />
              )}

              {/* ALL PHYSICAL DOUBLE-SIDED 3D LEAVES */}
              {desktopLeaves.map((leaf) => {
                const isFlipped = leaf.index < safeCurrentLeaf;
                const isDraggingThis = dragState?.leafIndex === leaf.index;
                const isTurningThis = turningLeaf === leaf.index;

                // Determine hover corner lift angle
                const isRightTopLeaf = leaf.index === safeCurrentLeaf;
                const isLeftTopLeaf = leaf.index === safeCurrentLeaf - 1;

                let angle = isFlipped ? -180 : 0;
                if (isDraggingThis && dragState) {
                  angle = dragState.angle;
                } else if (!dragState && hoverCorner === 'right' && isRightTopLeaf) {
                  angle = safeCurrentLeaf === 0 ? -9 : -12;
                } else if (!dragState && hoverCorner === 'left' && isLeftTopLeaf) {
                  angle = safeCurrentLeaf === totalLeaves ? -171 : -168;
                }

                // Exact z-index layering so top sheets never clip through adjacent sheets
                let zIndex = isFlipped ? leaf.index + 1 : totalLeaves - leaf.index;
                if (isDraggingThis) {
                  zIndex = totalLeaves + 30;
                } else if (isTurningThis) {
                  zIndex = totalLeaves + 20;
                } else if (
                  (hoverCorner === 'right' && isRightTopLeaf) ||
                  (hoverCorner === 'left' && isLeftTopLeaf)
                ) {
                  zIndex = totalLeaves + 15;
                }

                // Dynamic lighting & specular sheen across the rotating sheet
                const liftSin = Math.sin((Math.abs(angle) / 180) * Math.PI);
                const frontShade = Math.max(0, Math.min(0.28, (Math.abs(angle) / 180) * 0.34));
                const backShade = Math.max(0, Math.min(0.28, ((180 - Math.abs(angle)) / 180) * 0.34));

                // Optimization: keep neighboring leaves crisp while non-adjacent flipped/unflipped stay stacked cleanly
                const isFrontVisible =
                  isDraggingThis ||
                  isTurningThis ||
                  Math.abs(leaf.index - safeCurrentLeaf) <= 2;

                return (
                  <div
                    key={leaf.index}
                    className="absolute top-0 left-1/2 w-1/2 h-full"
                    style={{
                      transformOrigin: 'left center',
                      transformStyle: 'preserve-3d',
                      transform: `rotateY(${angle}deg)`,
                      zIndex,
                      transition: isDraggingThis
                        ? 'none'
                        : 'transform 680ms cubic-bezier(0.22, 0.92, 0.32, 1)',
                      willChange: isDraggingThis || isTurningThis ? 'transform' : 'auto',
                    }}
                  >
                    {/* FRONT FACE (visible on RIGHT side at 0deg) */}
                    <div
                      className="absolute inset-0"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'translateZ(0.4px)',
                      }}
                    >
                      {isFrontVisible ? (
                        <PageFaceView
                          face={leaf.front}
                          side="right"
                          business={business}
                          t={t}
                          onSelectDish={onSelectDish}
                          onJumpToCategory={jumpToCategory}
                          onOpenFromFrontCover={openBook}
                          onReopenFromBackCover={openBook}
                          highlightedCategoryId={highlightedCategoryId}
                        />
                      ) : (
                        <div className="h-full w-full bg-[#FBF7F0] rounded-r-lg" />
                      )}

                      {/* Dynamic Crease Shadow & Moving Specular Light on Front Face */}
                      {liftSin > 0.01 && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-r-lg"
                          style={{
                            background: `linear-gradient(90deg, rgba(255,250,240,${(
                              liftSin * 0.16
                            ).toFixed(3)}) 0%, rgba(28,16,10,${frontShade.toFixed(3)}) 100%)`,
                          }}
                        />
                      )}

                      {/* BOTTOM-RIGHT INTERACTIVE CORNER CURL TRIGGER */}
                      {isRightTopLeaf && (
                        <button
                          type="button"
                          data-flip-corner="right"
                          aria-label={
                            safeCurrentLeaf === 0 ? t.menu.openMenu : t.menu.nextPage
                          }
                          onMouseEnter={() => setHoverCorner('right')}
                          onMouseLeave={() => setHoverCorner(null)}
                          className="absolute bottom-0 right-0 w-20 h-20 z-30 cursor-grab active:cursor-grabbing focus:outline-none group"
                        >
                          {/* Tactile folded corner visual highlight */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-0 right-0 block transition-all duration-300"
                            style={{
                              width: hoverCorner === 'right' ? '44px' : '24px',
                              height: hoverCorner === 'right' ? '44px' : '24px',
                              background: leaf.isCoverFront
                                ? 'linear-gradient(135deg, transparent 50%, rgba(232,207,156,0.34) 50%, rgba(212,175,106,0.58) 100%)'
                                : 'linear-gradient(135deg, transparent 50%, rgba(212,175,106,0.22) 50%, #EFE4D1 52%, #E2D2B8 100%)',
                              boxShadow:
                                hoverCorner === 'right'
                                  ? '-4px -4px 10px rgba(26,17,12,0.22)'
                                  : '-2px -2px 5px rgba(26,17,12,0.1)',
                              borderTopLeftRadius: '6px',
                            }}
                          />
                        </button>
                      )}
                    </div>

                    {/* BACK FACE (visible on LEFT side at -180deg) */}
                    <div
                      className="absolute inset-0"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg) translateZ(0.4px)',
                      }}
                    >
                      {isFrontVisible ? (
                        <PageFaceView
                          face={leaf.back}
                          side="left"
                          business={business}
                          t={t}
                          onSelectDish={onSelectDish}
                          onJumpToCategory={jumpToCategory}
                          onOpenFromFrontCover={openBook}
                          onReopenFromBackCover={openBook}
                          highlightedCategoryId={highlightedCategoryId}
                        />
                      ) : (
                        <div className="h-full w-full bg-[#FBF7F0] rounded-l-lg" />
                      )}

                      {/* Dynamic Crease Shadow & Moving Specular Light on Back Face */}
                      {liftSin > 0.01 && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-l-lg"
                          style={{
                            background: `linear-gradient(270deg, rgba(255,250,240,${(
                              liftSin * 0.16
                            ).toFixed(3)}) 0%, rgba(28,16,10,${backShade.toFixed(3)}) 100%)`,
                          }}
                        />
                      )}

                      {/* BOTTOM-LEFT INTERACTIVE CORNER CURL TRIGGER */}
                      {isLeftTopLeaf && (
                        <button
                          type="button"
                          data-flip-corner="left"
                          aria-label={t.menu.prevPage}
                          onMouseEnter={() => setHoverCorner('left')}
                          onMouseLeave={() => setHoverCorner(null)}
                          className="absolute bottom-0 left-0 w-20 h-20 z-30 cursor-grab active:cursor-grabbing focus:outline-none"
                        >
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-0 left-0 block transition-all duration-300"
                            style={{
                              width: hoverCorner === 'left' ? '44px' : '24px',
                              height: hoverCorner === 'left' ? '44px' : '24px',
                              background: leaf.isCoverBack
                                ? 'linear-gradient(225deg, transparent 50%, rgba(232,207,156,0.34) 50%, rgba(212,175,106,0.58) 100%)'
                                : 'linear-gradient(225deg, transparent 50%, rgba(212,175,106,0.22) 50%, #EFE4D1 52%, #E2D2B8 100%)',
                              boxShadow:
                                hoverCorner === 'left'
                                  ? '4px -4px 10px rgba(26,17,12,0.22)'
                                  : '2px -2px 5px rgba(26,17,12,0.1)',
                              borderTopRightRadius: '6px',
                            }}
                          />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* PC RIGHT ARROW */}
          <button
            type="button"
            onClick={goNext}
            disabled={!canGoNext}
            aria-label={t.menu.nextPage}
            className={`flex h-13 w-13 rounded-full items-center justify-center shrink-0 border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26A3E] ${
              canGoNext
                ? 'bg-[#241812] hover:bg-[#C26A3E] text-[#FAF4EB] border-[#D4AF6A]/60 shadow-[0_14px_28px_-10px_rgba(26,17,12,0.55)] hover:translate-x-0.5 active:translate-y-0.5'
                : 'bg-[#E7DCCB] text-[#A99886] border-[#D8C8B2] cursor-not-allowed opacity-55'
            }`}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      ) : (
        /* ====================================================================
           MOBILE & TABLET SINGLE-PAGE REALISTIC 3D FLIP MENU BOOK
           Double-sided GPU-composited sheets matching PC smoothness & physics
           ==================================================================== */
        <div
          ref={bookStageRef}
          dir="ltr"
          onTouchStart={handleMobileTouchStart}
          onTouchMove={handleMobileTouchMove}
          onTouchEnd={handleMobileTouchEnd}
          onTouchCancel={handleMobileTouchEnd}
          onPointerDown={handleMobilePointerDown}
          onPointerMove={handleMobilePointerMove}
          onPointerUp={handleMobilePointerUp}
          onPointerCancel={handleMobilePointerUp}
          className="relative w-full max-w-[390px] sm:max-w-[460px] md:max-w-[500px] mx-auto h-[min(550px,calc(100svh-13.5rem))] min-h-[470px] touch-pan-y"
          style={{
            perspective: '2200px',
            perspectiveOrigin: '50% 48%',
          }}
        >
          {/* Ambient Tabletop Shadow underneath Mobile Book */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 w-[88%] h-10 rounded-full bg-[#1C110A]/28 blur-xl"
          />

          {/* Hardcover Backing Shadow Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-[20px] bg-gradient-to-br from-[#2B1B13] via-[#1B100B] to-[#23150E] border border-[#D4AF6A]/45 shadow-[0_24px_50px_-16px_rgba(22,12,7,0.58)]"
          />

          {/* Dynamic Right Paper Edge Stack Effect on Mobile (shrinks naturally as you progress) */}
          {safeMobilePage < mobilePages.length - 1 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[6px] bottom-[6px] rounded-r-md transition-all duration-500"
              style={{
                right: `-${Math.max(
                  4,
                  Math.round(
                    ((mobilePages.length - 1 - safeMobilePage) /
                      Math.max(1, mobilePages.length - 1)) *
                      10
                  ) + 3
                )}px`,
                width: `${
                  Math.max(
                    4,
                    Math.round(
                      ((mobilePages.length - 1 - safeMobilePage) /
                        Math.max(1, mobilePages.length - 1)) *
                        10
                    ) + 3
                  ) + 3
                }px`,
                backgroundImage:
                  'repeating-linear-gradient(90deg, #D4C4AA 0px, #D4C4AA 1.4px, #EFE5D3 1.4px, #EFE5D3 2.8px)',
                borderRight: '1px solid #C6B497',
              }}
            />
          )}

          {/* Dynamic Cast Shadow onto Underneath Page during Mobile Finger Peel */}
          {mobileDrag && mobileDrag.lockedAxis === 'x' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-lg z-10 transition-none"
              style={{
                background: `linear-gradient(90deg, rgba(22,12,7,${(
                  Math.sin((Math.abs(mobileDrag.angle) / 180) * Math.PI) * 0.34
                ).toFixed(3)}) 0%, rgba(22,12,7,${(
                  Math.sin((Math.abs(mobileDrag.angle) / 180) * Math.PI) * 0.14
                ).toFixed(3)}) 48%, transparent 90%)`,
              }}
            />
          )}

          {/* Double-Sided Stacked 3D Pages (identical easing & physics to PC) */}
          <div className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
            {mobilePages.map((face, idx) => {
              const isBefore = idx < safeMobilePage;
              const isCurrent = idx === safeMobilePage;
              const isNext = idx === safeMobilePage + 1;
              const isPrev = idx === safeMobilePage - 1;
              const isTurningThis = turningLeaf === idx;
              const isDraggingThis =
                mobileDrag !== null &&
                mobileDrag.lockedAxis === 'x' &&
                mobileDrag.pageIndex === idx;

              // Mount current, adjacent, and actively turning/dragging sheets so transitions never pop
              if (!isCurrent && !isNext && !isPrev && !isTurningThis && !isDraggingThis) {
                return null;
              }

              let angle = isBefore ? -180 : 0;
              if (isDraggingThis && mobileDrag) {
                angle = mobileDrag.angle;
              }

              const liftSin = Math.sin((Math.abs(angle) / 180) * Math.PI);
              const frontShade = Math.max(0, Math.min(0.28, (Math.abs(angle) / 180) * 0.34));
              const backShade = Math.max(
                0,
                Math.min(0.28, ((180 - Math.abs(angle)) / 180) * 0.34)
              );

              // Exact PC-grade z-index layering
              let zIndex = isNext ? 5 : isCurrent ? 15 : 18;
              if (isDraggingThis) zIndex = 35;
              else if (isTurningThis) zIndex = 28;

              // Hide settled past sheets cleanly AFTER their 680ms flip finishes
              const isSettledPast = isBefore && !isDraggingThis && !isTurningThis;

              return (
                <div
                  key={face.id}
                  onClick={() => {
                    if (face.kind === 'front-cover' || face.kind === 'back-cover') {
                      openBook();
                    }
                  }}
                  className="absolute inset-0"
                  style={{
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                    transform: `rotateY(${angle}deg) translateZ(0)`,
                    visibility: isSettledPast ? 'hidden' : 'visible',
                    pointerEvents: isCurrent ? 'auto' : 'none',
                    zIndex,
                    transition: isDraggingThis
                      ? 'none'
                      : 'transform 680ms cubic-bezier(0.22, 0.92, 0.32, 1)',
                    willChange: isDraggingThis || isTurningThis || isCurrent ? 'transform' : 'auto',
                  }}
                >
                  {/* FRONT FACE OF MOBILE LEAF */}
                  <div
                    className="absolute inset-0"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'translateZ(0.4px)',
                    }}
                  >
                    <PageFaceView
                      face={face}
                      side="single"
                      business={business}
                      t={t}
                      onSelectDish={onSelectDish}
                      onJumpToCategory={jumpToCategory}
                      onOpenFromFrontCover={openBook}
                      onReopenFromBackCover={openBook}
                      highlightedCategoryId={highlightedCategoryId}
                    />

                    {/* Dynamic Moving Crease Shadow & Specular Sheen on Front */}
                    {liftSin > 0.01 && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-lg"
                        style={{
                          background: `linear-gradient(90deg, rgba(255,250,240,${(
                            liftSin * 0.16
                          ).toFixed(3)}) 0%, rgba(28,16,10,${frontShade.toFixed(3)}) 100%)`,
                        }}
                      />
                    )}
                  </div>

                  {/* REAL PHYSICAL BACK FACE OF MOBILE LEAF (prevents vanishing past -90deg!) */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg overflow-hidden"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg) translateZ(0.4px)',
                      background:
                        face.kind === 'front-cover'
                          ? 'linear-gradient(135deg, #2B1B13 0%, #1C110C 100%)'
                          : '#F5EFE3',
                      border:
                        face.kind === 'front-cover'
                          ? '1px solid rgba(212,175,106,0.4)'
                          : '1px solid #DFD0B9',
                      boxShadow: 'inset -24px 0 32px -18px rgba(34, 19, 10, 0.25)',
                    }}
                  >
                    {face.kind !== 'front-cover' && (
                      <div className="absolute inset-3.5 rounded-sm border border-[#D4AF6A]/35" />
                    )}
                    {liftSin > 0.01 && (
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background: `linear-gradient(270deg, rgba(255,250,240,${(
                            liftSin * 0.16
                          ).toFixed(3)}) 0%, rgba(28,16,10,${backShade.toFixed(3)}) 100%)`,
                        }}
                      />
                    )}
                  </div>
                </div>
              );
            })}

            {/* Subtle Corner-Peel Visual & Edge Tap Zones on Mobile/Tablet (NO visible arrow buttons) */}
            {canGoPrev && !isBookClosedMobile && (
              <button
                type="button"
                onClick={goPrev}
                aria-label={t.menu.prevPage}
                className="absolute inset-y-12 left-0 w-7 z-40 cursor-pointer bg-transparent"
              />
            )}
            {canGoNext && !isBookClosedMobile && (
              <button
                type="button"
                onClick={goNext}
                aria-label={t.menu.nextPage}
                className="absolute bottom-0 right-0 w-16 h-16 z-40 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 block w-7 h-7"
                  style={{
                    background:
                      'linear-gradient(135deg, transparent 50%, rgba(212,175,106,0.22) 50%, #EFE4D1 52%, #E2D2B8 100%)',
                    boxShadow: '-2px -2px 6px rgba(26,17,12,0.12)',
                    borderTopLeftRadius: '5px',
                  }}
                />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ====================================================================
          CONTROLS BAR — CLOSE / OPEN MENU, PAGE PROGRESS & GESTURE HINT
          (No left/right arrows on mobile & tablet; PC keeps side arrows above)
          ==================================================================== */}
      <div className="mt-6 max-w-[1020px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Mobile & Tablet Minimal Page Counter (no prev/next arrows) */}
        <div className="flex lg:hidden items-center justify-center gap-2.5 w-full sm:w-auto">
          <span className="text-xs font-semibold text-[#5A483C] tabular-nums">
            {mobileStatusLabel}
          </span>
          <span className="text-[#CBBBA3]" aria-hidden="true">
            ·
          </span>
          <span className="text-xs text-[#6C5A4D]">{t.menu.swipeHintMobile}</span>
        </div>

        {/* Desktop Page Indicator & Quick Spread Dots */}
        <div className="hidden lg:flex items-center gap-2">
          {Array.from({ length: totalLeaves + 1 }).map((_, idx) => {
            const isCurrent = idx === safeCurrentLeaf;
            const isCoverDot = idx === 0 || idx === totalLeaves;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => cascadeToDesktopLeaf(idx)}
                aria-label={
                  idx === 0
                    ? t.menu.closeMenu
                    : idx === totalLeaves
                    ? t.menu.backCoverTitle
                    : `${t.menu.pageLabel} ${idx}`
                }
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  isCurrent
                    ? 'w-7 bg-[#C26A3E]'
                    : isCoverDot
                    ? 'w-2.5 bg-[#241812]/55 hover:bg-[#241812]'
                    : 'w-2.5 bg-[#CDBBA3] hover:bg-[#8C7765]'
                }`}
              />
            );
          })}
          <span className="ms-2.5 text-xs font-semibold text-[#5A483C] tabular-nums">
            {desktopStatusLabel}
          </span>
        </div>

        {/* Close or Open Menu Button + Desktop Hint */}
        <div className="flex items-center justify-center sm:justify-end gap-3.5 w-full sm:w-auto">
          {isBookClosed ? (
            <button
              type="button"
              onClick={openBook}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#241812] hover:bg-[#C26A3E] text-[#FAF4EB] text-xs font-semibold border border-[#D4AF6A]/45 transition-colors cursor-pointer shadow-sm"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#E8CF9C]" />
              <span>{t.menu.openMenu}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={closeBook}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FAF6F0] hover:bg-[#241812] text-[#241812] hover:text-[#FAF4EB] text-xs font-semibold border border-[#D8C7AE] hover:border-[#241812] transition-colors cursor-pointer"
            >
              <BookMarked className="w-3.5 h-3.5 text-[#C26A3E]" />
              <span>{t.menu.closeMenu}</span>
            </button>
          )}

          <p className="text-xs text-[#6C5A4D] hidden lg:block">{t.menu.arrowsHintDesktop}</p>
        </div>
      </div>
    </div>
  );
};
