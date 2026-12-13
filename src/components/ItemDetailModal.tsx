import { useState, useEffect } from 'react';
import { X, Check, Clock, Sparkles, ShieldAlert, Leaf } from 'lucide-react';
import { CatalogItem, WeightOption } from '../data/catalog';
import { CulinaryArtPlate } from './CulinaryArtPlate';

interface ItemDetailModalProps {
  item: CatalogItem | null;
  onClose: () => void;
  onAddToInquiry: (item: CatalogItem, weight: WeightOption, quantity: number) => void;
}

export function ItemDetailModal({ item, onClose, onAddToInquiry }: ItemDetailModalProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedIndex(0);
    setAddedFeedback(false);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const activeWeight = item.weights[selectedIndex] ?? item.weights[0];

  const handleAdd = () => {
    onAddToInquiry(item, activeWeight, 1);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-detail-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-[#FAF8F5] border border-stone-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close item details"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-stone-200 bg-[#FAF8F5]/95 text-stone-700 transition-colors hover:bg-stone-100 hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-amber-800"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left media column */}
          <div className={`md:col-span-5 flex flex-col justify-between ${item.imageBg ?? 'bg-[#EFEAE1]'}`}>
            <CulinaryArtPlate
              name={item.name}
              origin={item.regionalOrigin}
              image={item.image}
              imageFit={item.imageFit}
              imageBg={item.imageBg}
              motif={item.motif}
              className="aspect-[4/3] md:aspect-auto md:h-full min-h-[260px]"
            />
          </div>

          {/* Right contiguous info & inquiry module */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <span className="font-medium text-amber-900">{item.category}</span>
                <span aria-hidden="true">·</span>
                <span>{item.regionalOrigin}</span>
                <span aria-hidden="true">·</span>
                <span>{item.dietaryTags.join(' · ')}</span>
              </div>

              <h2
                id="item-detail-title"
                className="mt-2 font-display text-3xl font-semibold text-stone-900 tracking-tight"
              >
                {item.name}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-stone-700">
                {item.craftStory}
              </p>

              {/* Ingredients & Details */}
              <div className="mt-6 space-y-4 border-t border-stone-200 pt-5 text-sm">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Key Ingredients
                  </h3>
                  <p className="mt-1 text-stone-800 leading-relaxed">
                    {item.ingredients.join(', ')}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-500">
                      <Clock className="h-3.5 w-3.5 text-amber-800" aria-hidden="true" />
                      <span>Shelf Life &amp; Storage</span>
                    </div>
                    <p className="mt-1 text-stone-800 font-medium">{item.shelfLife}</p>
                    <p className="mt-0.5 text-xs text-stone-600">{item.storageNote}</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-500">
                      <Sparkles className="h-3.5 w-3.5 text-amber-800" aria-hidden="true" />
                      <span>Kitchen Batch &amp; Profile</span>
                    </div>
                    <p className="mt-1 text-stone-800 font-medium">{item.batchSchedule}</p>
                    <p className="mt-0.5 text-xs text-stone-600">Taste: {item.spiceOrSweetnessLevel}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-stone-200 pt-4 text-xs text-stone-600">
                  <div className="flex items-center gap-1.5">
                    <ShieldAlert className="h-3.5 w-3.5 text-stone-500" aria-hidden="true" />
                    <span>Allergens: {item.allergens.join(', ')}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Leaf className="h-3.5 w-3.5 text-stone-500" aria-hidden="true" />
                    <span>100% Vegetarian · No Artificial Preservatives</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Weight Selector & Inquiry CTA */}
            <div className="border-t border-stone-200 pt-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Select Pack Size
                </span>
                <span className="text-xl font-semibold text-stone-900 tabular-nums">
                  ₹{activeWeight.priceInr.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {item.weights.map((weight, index) => {
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      key={weight.label}
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 border focus-visible:outline-2 focus-visible:outline-amber-800 ${
                        isSelected
                          ? 'border-amber-900 bg-amber-900 text-white'
                          : 'border-stone-300 bg-white text-stone-800 hover:border-stone-500'
                      }`}
                    >
                      {weight.label} · ₹{weight.priceInr}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-amber-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-amber-800 focus-visible:outline-2 focus-visible:outline-amber-800 whitespace-nowrap"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Added to Inquiry Box</span>
                    </>
                  ) : (
                    <span>Add {activeWeight.label} to Inquiry Box</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
