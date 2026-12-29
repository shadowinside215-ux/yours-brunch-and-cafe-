import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X } from 'lucide-react';

export const ItemDetailModal: React.FC = () => {
  const { selectedDishModal, setSelectedDishModal, categories, businessSettings, t } = useApp();

  useEffect(() => {
    if (!selectedDishModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDishModal(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedDishModal, setSelectedDishModal]);

  if (!selectedDishModal) return null;

  const fallbackCat =
    categories.find((c) => c.id === selectedDishModal.category)?.name || selectedDishModal.category;
  const categoryName = t.menu.categoryNames[selectedDishModal.category] || fallbackCat;
  const description = selectedDishModal.description?.trim() || '';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#120B08]/78 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
    >
      <div className="fixed inset-0" onClick={() => setSelectedDishModal(null)} />

      <div className="relative bg-[#FAF6F0] text-[#1F140E] rounded-2xl overflow-hidden max-w-lg w-full shadow-[0_32px_70px_-15px_rgba(0,0,0,0.65)] border border-[#D4AF6A]/55 z-10 flex flex-col max-h-[90vh]">
        <button
          type="button"
          onClick={() => setSelectedDishModal(null)}
          className="absolute top-4 end-4 z-20 bg-[#241812] text-[#FAF4EB] hover:bg-[#35231B] p-2 rounded-lg border border-[#D4AF6A]/35 transition-colors cursor-pointer"
          aria-label={t.modal.closeAria}
        >
          <X className="w-4 h-4" />
        </button>

        {selectedDishModal.imageUrl && (
          <div className="aspect-[16/10] w-full bg-[#241812] overflow-hidden shrink-0 border-b border-[#E5DAC8]">
            <img
              src={selectedDishModal.imageUrl}
              alt={selectedDishModal.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-8 overflow-y-auto text-start space-y-5">
          <div className="pe-8">
            <p className="text-xs font-semibold text-[#C26A3E]">{categoryName}</p>
            <div className="mt-2 flex items-baseline justify-between gap-4">
              <h3
                id="dish-modal-title"
                className="font-serif text-3xl font-semibold text-[#1F140E] leading-tight"
              >
                {selectedDishModal.name}
              </h3>
              <span
                dir="ltr"
                className="text-xl font-bold text-[#A8532B] tabular-nums whitespace-nowrap shrink-0"
              >
                {selectedDishModal.priceMAD !== null
                  ? `${selectedDishModal.priceMAD} DH`
                  : t.menu.askServer}
              </span>
            </div>
          </div>

          {description && (
            <p className="text-sm sm:text-[15px] text-[#5E4D41] leading-relaxed">
              {description}
            </p>
          )}

          <div className="pt-4 border-t border-[#E5DAC8] flex items-center justify-between text-xs text-[#6C5A4D]">
            <span>
              {selectedDishModal.isAvailable ? t.modal.preparedFresh : t.modal.unavailable}
            </span>
            <a
              href={`tel:${(businessSettings.telephone || '+212537536666').replace(/[^0-9+]/g, '')}`}
              dir="ltr"
              className="font-semibold text-[#A8532B] hover:underline tabular-nums"
            >
              {businessSettings.telephone || '+212 537-536666'}
            </a>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#F3ECE1] border-t border-[#E5DAC8] flex justify-end">
          <button
            type="button"
            onClick={() => setSelectedDishModal(null)}
            className="btn-3d-primary px-5 py-2.5 text-[#FAF6F0] text-xs font-semibold rounded-lg cursor-pointer"
          >
            {t.modal.close}
          </button>
        </div>
      </div>
    </div>
  );
};
