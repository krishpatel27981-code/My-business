import { useState, FormEvent } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react';
import { CatalogItem, WeightOption } from '../data/catalog';

export interface InquiryLineItem {
  item: CatalogItem;
  weight: WeightOption;
  quantity: number;
}

interface InquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: InquiryLineItem[];
  onUpdateQuantity: (itemId: string, weightLabel: string, delta: number) => void;
  onRemoveItem: (itemId: string, weightLabel: string) => void;
  onClearItems: () => void;
}

export function InquiryDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearItems,
}: InquiryDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, entry) => sum + entry.weight.priceInr * entry.quantity,
    0
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || items.length === 0) return;
    const refNumber = `SK-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refNumber);
    onClearItems();
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setCustomerName('');
    setCustomerPhone('');
    setPickupDate('');
    setOrderNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shop Pickup and Box Inquiry"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#FAF8F5] border-l border-stone-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-stone-900">
              Shop Inquiry Box
            </h2>
            <p className="text-xs text-stone-500">
              Reserve fresh sweets &amp; farsan for counter pickup or custom packing
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry drawer"
            className="flex h-10 w-10 items-center justify-center border border-stone-200 text-stone-700 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-amber-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {submittedRef ? (
            <div className="flex flex-col items-start justify-center py-8">
              <CheckCircle2 className="h-9 w-9 text-amber-800" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-stone-900">
                Inquiry {submittedRef} Received
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Thank you, {customerName}. Our Undel counter at Shree Umiya Sweets and Snacks Mart will confirm fresh batch availability on {customerPhone} during shop hours (Monday – Sunday, 8:30 AM – 8:30 PM), or call us directly at 9909627983 / 9925252896.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-6 bg-amber-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-amber-800 transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-xl text-stone-800">
                Your inquiry box is empty
              </p>
              <p className="mt-2 text-sm text-stone-500 max-w-xs mx-auto">
                Select any mithai or farsan item from our menu to check pack pricing and reserve a fresh pickup batch.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-stone-200 border-b border-stone-200">
                {items.map(({ item, weight, quantity }) => (
                  <li
                    key={`${item.id}-${weight.label}`}
                    className="py-4 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-stone-900 truncate">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-stone-500 tabular-nums">
                        {weight.label} · ₹{weight.priceInr} each
                      </p>
                      <div className="mt-2.5 inline-flex items-center border border-stone-300 bg-white">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => onUpdateQuantity(item.id, weight.label, -1)}
                          className="flex h-8 w-8 items-center justify-center text-stone-700 hover:bg-stone-100"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-xs font-medium tabular-nums text-stone-900">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => onUpdateQuantity(item.id, weight.label, 1)}
                          className="flex h-8 w-8 items-center justify-center text-stone-700 hover:bg-stone-100"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className="text-sm font-semibold text-stone-900 tabular-nums">
                        ₹{(weight.priceInr * quantity).toLocaleString('en-IN')}
                      </span>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => onRemoveItem(item.id, weight.label)}
                        className="text-stone-400 hover:text-stone-700 p-1"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between text-sm">
                <span className="text-stone-600">Estimated Counter Total</span>
                <span className="text-lg font-semibold text-stone-900 tabular-nums">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 border-t border-stone-200 pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Pickup &amp; Availability Details
                </h3>

                <div>
                  <label htmlFor="inquiry-name" className="block text-xs font-medium text-stone-700">
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Aarav Mehta"
                    className="mt-1 w-full border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="inquiry-phone" className="block text-xs font-medium text-stone-700">
                    Mobile Number
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1 w-full border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="inquiry-date" className="block text-xs font-medium text-stone-700">
                    Preferred Pickup Time (Optional)
                  </label>
                  <input
                    id="inquiry-date"
                    type="text"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    placeholder="e.g. Today, 6:00 PM"
                    className="mt-1 w-full border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="inquiry-notes" className="block text-xs font-medium text-stone-700">
                    Gift Packing or Jain Note (Optional)
                  </label>
                  <textarea
                    id="inquiry-notes"
                    rows={2}
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="Separate gift boxes, custom ribbon message..."
                    className="mt-1 w-full border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-800 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-900 px-5 py-3 text-sm font-medium text-white hover:bg-amber-800 transition-colors"
                >
                  Send Counter Inquiry
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
