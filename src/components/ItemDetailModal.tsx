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
  const description =
    t.menu.itemDescriptions[selectedDishModal.id] || selectedDishModal.description;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
    >
      <div className="fixed inset-0" onClick={() => setSelectedDishModal(null)} />

      <div className="relative bg-[#141310] rounded-xl overflow-hidden max-w-lg w-full shadow-2xl border border-[#E8CF8A]/45 gold-glow z-10 flex flex-col max-h-[90vh]">
        <button
          type="button"
          onClick={() => setSelectedDishModal(null)}
          className="absolute top-4 end-4 z-20 bg-[#1C1A15] text-[#F5E2AC] hover:bg-[#27241D] p-2 rounded-md border border-[#E8CF8A]/30 transition-colors cursor-pointer"
          aria-label={t.modal.closeAria}
        >
          <X className="w-4 h-4" />
        </button>

        {selectedDishModal.imageUrl && (
          <div className="aspect-[16/10] w-full bg-[#090909] overflow-hidden shrink-0 border-b border-[#27241D]">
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
            <p className="text-xs font-medium text-[#E8CF8A]">{categoryName}</p>
            <div className="mt-2 flex items-baseline justify-between gap-4">
              <h3
                id="dish-modal-title"
                className="font-serif text-3xl font-semibold text-[#F4EFE3] leading-tight"
              >
                {selectedDishModal.name}
              </h3>
              <span
                dir="ltr"
                className="text-xl font-semibold text-[#F5E2AC] gold-text-glow tabular-nums whitespace-nowrap shrink-0"
              >
                {selectedDishModal.priceMAD !== null
                  ? `${selectedDishModal.priceMAD} DH`
                  : t.menu.askServer}
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-[15px] text-[#B5AD9B] leading-relaxed">
            {description}
          </p>

          <div className="pt-4 border-t border-[#27241D] flex items-center justify-between text-xs text-[#B5AD9B]">
            <span>
              {selectedDishModal.isAvailable ? t.modal.preparedFresh : t.modal.unavailable}
            </span>
            <a
              href={`tel:${(businessSettings.telephone || '+212537536666').replace(/[^0-9+]/g, '')}`}
              dir="ltr"
              className="font-medium text-[#F5E2AC] hover:underline tabular-nums"
            >
              {businessSettings.telephone || '+212 537-536666'}
            </a>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#0D0D0B] border-t border-[#27241D] flex justify-end">
          <button
            type="button"
            onClick={() => setSelectedDishModal(null)}
            className="px-5 py-2.5 bg-[#E8CF8A] hover:bg-[#F5E2AC] text-[#090909] text-xs font-semibold rounded-md transition-colors cursor-pointer"
          >
            {t.modal.close}
          </button>
        </div>
      </div>
    </div>
  );
};
