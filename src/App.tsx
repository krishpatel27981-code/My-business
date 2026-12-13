import { useState, useMemo, FormEvent } from 'react';
import { Search, ShoppingBag, ArrowRight, Check, MapPin, Clock, Phone, Menu, X } from 'lucide-react';
import {
  CATALOG_ITEMS,
  CatalogItem,
  DietaryTag,
  HERO_IMAGE,
  ItemCategory,
  WeightOption,
} from './data/catalog';
import { CulinaryArtPlate } from './components/CulinaryArtPlate';
import { ItemDetailModal } from './components/ItemDetailModal';
import { InquiryDrawer, InquiryLineItem } from './components/InquiryDrawer';

type CategoryFilter = 'All' | ItemCategory;
type DietaryFilter = 'All' | DietaryTag;

const CATEGORIES: CategoryFilter[] = ['All', 'Mithai', 'Farsan', 'Drinks & Shrikhand'];
const DIETARY_FILTERS: DietaryFilter[] = [
  'All',
  'Pure A2 Ghee',
  'Chilled Fresh',
  'Jain Friendly',
  'Vegan',
];

const SHELF_LIFE_GUIDE = [
  { group: 'Malai Peda, Kesar Peda, Barfi & Koprapak', roomTemp: '2–3 days', refrigerated: '5–6 days', bestServed: 'Cool room temp' },
  { group: 'Mohanthal, Halvasan & Kari Ladu', roomTemp: '7–10 days', refrigerated: '15–20 days', bestServed: 'Room temperature' },
  { group: 'Fruit Salad, Kesar & Trirangi Shrikhand', roomTemp: 'Consume fresh', refrigerated: '1–4 days', bestServed: 'Chilled' },
  { group: 'Mix Chavanu & Papad Chavanu', roomTemp: '20–25 days', refrigerated: 'Not needed', bestServed: 'Airtight dry jar' },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedDietary, setSelectedDietary] = useState<DietaryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeItem, setActiveItem] = useState<CatalogItem | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inquiryItems, setInquiryItems] = useState<InquiryLineItem[]>([]);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Bulk / Wedding Inquiry Form state
  const [bulkName, setBulkName] = useState('');
  const [bulkContact, setBulkContact] = useState('');
  const [bulkOccasion, setBulkOccasion] = useState('Wedding & Engagement');
  const [bulkBoxes, setBulkBoxes] = useState('');
  const [bulkConfirmation, setBulkConfirmation] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesDietary =
        selectedDietary === 'All' || item.dietaryTags.includes(selectedDietary);
      const matchesSearch =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.regionalOrigin.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(query));
      return matchesCategory && matchesDietary && matchesSearch;
    });
  }, [selectedCategory, selectedDietary, searchQuery]);

  const totalInquiryCount = useMemo(
    () => inquiryItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [inquiryItems]
  );

  const handleAddToInquiry = (
    item: CatalogItem,
    weight: WeightOption,
    quantity: number
  ) => {
    setInquiryItems((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => entry.item.id === item.id && entry.weight.label === weight.label
      );
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      }
      return [...prev, { item, weight, quantity }];
    });
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === item.id ? null : current));
    }, 1200);
  };

  const handleUpdateQuantity = (itemId: string, weightLabel: string, delta: number) => {
    setInquiryItems((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId && entry.weight.label === weightLabel
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string, weightLabel: string) => {
    setInquiryItems((prev) =>
      prev.filter(
        (entry) => !(entry.item.id === itemId && entry.weight.label === weightLabel)
      )
    );
  };

  const handleNavFilter = (category: CategoryFilter) => {
    setSelectedCategory(category);
    setMobileMenuOpen(false);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBulkSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!bulkName.trim() || !bulkContact.trim()) return;
    setBulkConfirmation(
      `Bulk inquiry logged for ${bulkName} (${bulkOccasion}). Our counter manager will reach out on ${bulkContact}.`
    );
    setBulkName('');
    setBulkContact('');
    setBulkBoxes('');
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF8F5] text-stone-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#FAF8F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 lg:gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="font-display text-lg sm:text-2xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 truncate max-w-[205px] sm:max-w-none focus-visible:outline-2 focus-visible:outline-amber-800"
          >
            Shree Umiya Sweets &amp; Snacks Mart
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
            <button
              type="button"
              onClick={() => handleNavFilter('Mithai')}
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sweets
            </button>
            <button
              type="button"
              onClick={() => handleNavFilter('Farsan')}
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Farsan
            </button>
            <button
              type="button"
              onClick={() => handleNavFilter('Drinks & Shrikhand')}
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Shrikhand &amp; Drinks
            </button>
            <a
              href="#visit"
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Visit Shop
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setInquiryOpen(true)}
              className="inline-flex items-center gap-2 bg-amber-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-amber-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-800"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">
                Inquiry Box{totalInquiryCount > 0 ? ` (${totalInquiryCount})` : ''}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-stone-200 text-stone-700 hover:bg-stone-100"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation panel */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200 bg-[#FAF8F5] px-4 py-3 flex flex-col gap-2 text-sm font-medium text-stone-700">
            <button
              type="button"
              onClick={() => handleNavFilter('Mithai')}
              className="py-2 text-left hover:text-stone-950"
            >
              Sweets (Mithai)
            </button>
            <button
              type="button"
              onClick={() => handleNavFilter('Farsan')}
              className="py-2 text-left hover:text-stone-950"
            >
              Farsan (Savories)
            </button>
            <button
              type="button"
              onClick={() => handleNavFilter('Drinks & Shrikhand')}
              className="py-2 text-left hover:text-stone-950"
            >
              Drinks &amp; Shrikhand
            </button>
            <a
              href="#craft"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-stone-950"
            >
              Freshness &amp; Shelf Life
            </a>
            <a
              href="#visit"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-stone-950"
            >
              Visit Shop (Undel)
            </a>
          </div>
        )}
      </header>

      <main>
        {/* Section 1: Storefront Hero */}
        <section className="border-b border-stone-200">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-medium uppercase tracking-widest text-amber-900">
                  Near Bus Stand, Undel · Open Daily 8:30 AM – 8:30 PM
                </p>
                <h1
                  className="mt-3 font-display font-semibold tracking-tight text-stone-900 text-balance"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', lineHeight: 1.08 }}
                >
                  Fresh daily sweets, farsan, and chilled shrikhand.
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600">
                  Welcome to Shree Umiya Sweets and Snacks Mart. Check daily prices per kg and glass for our Malai Peda, Kesar Peda, Barfi, Koprapak, Mohanthal, Halvasan, Kari Ladu, Mix Chavanu, Papad Chavanu, Fruit Salad, and Shrikhand.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href="#catalog"
                    className="inline-flex items-center gap-2 bg-amber-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-amber-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-amber-800"
                  >
                    <span>View Menu &amp; Prices</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#visit"
                    className="px-4 py-3 text-sm font-medium text-stone-700 underline underline-offset-4 hover:text-stone-950 whitespace-nowrap"
                  >
                    Shop Address &amp; Contact
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[280px] lg:min-h-[390px] overflow-hidden border border-stone-200 bg-[#EFEAE1]">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_IMAGE}
                      alt="Artisanal platter of Indian sweets at Shree Umiya Sweets and Snacks Mart"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <CulinaryArtPlate
                      name="Signature Mithai Platter"
                      origin="Morning Artisanal Assortment"
                      motif="festive-hamper"
                      className="h-full w-full"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Full-width 4-column shop standards strip */}
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-stone-200 pt-8">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
                  Location
                </p>
                <p className="mt-1 text-base font-semibold text-stone-900">
                  Near Bus Stand, Undel
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
                  Shop Hours
                </p>
                <p className="mt-1 text-base font-semibold text-stone-900 tabular-nums">
                  Mon – Sun · 8:30 AM – 8:30 PM
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
                  Fresh Drinks &amp; Curd
                </p>
                <p className="mt-1 text-base font-semibold text-stone-900">
                  Fruit Salad &amp; Shrikhand Daily
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
                  Counter Phone
                </p>
                <p className="mt-1 text-base font-semibold text-stone-900 tabular-nums">
                  9909627983 / 9925252896
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Complete Sweets & Farsan Catalog */}
        <section id="catalog" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900">
                Sweets &amp; Farsan Menu
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-stone-600">
                Select any item to view full ingredients, allergen notes, freshness duration, and pack pricing.
              </p>
            </div>

            {/* Search input */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sweet, farsan, ingredient..."
                aria-label="Search sweets and farsan"
                className="w-full border border-stone-300 bg-white py-2.5 pl-9 pr-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-800 focus:outline-none"
              />
            </div>
          </div>

          {/* Interactive Filters Toolbar */}
          <div className="mt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-y border-stone-200 py-4">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Category filter">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-800 ${
                      isActive
                        ? 'bg-stone-900 text-white'
                        : 'bg-[#F2ECE2] text-stone-700 hover:bg-stone-200/80'
                    }`}
                  >
                    {category === 'All' ? 'All Items' : category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Dietary preference filter">
              <span className="text-xs text-stone-500 mr-1">Filter:</span>
              {DIETARY_FILTERS.map((diet) => {
                const isActive = selectedDietary === diet;
                return (
                  <button
                    key={diet}
                    type="button"
                    onClick={() => setSelectedDietary(diet)}
                    className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-800 ${
                      isActive
                        ? 'border-amber-900 bg-amber-900/10 text-amber-950'
                        : 'border-stone-200 bg-white text-stone-600 hover:border-stone-400'
                    }`}
                  >
                    {diet}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Grid */}
          {filteredItems.length === 0 ? (
            <div className="my-12 border border-stone-200 bg-white p-10 text-center">
              <p className="font-display text-2xl text-stone-900">
                No matching sweets or farsan found
              </p>
              <p className="mt-2 text-sm text-stone-600">
                Try clearing your dietary filter or searching for ingredients like cashew, saffron, besan, or khakhra.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedDietary('All');
                  setSearchQuery('');
                }}
                className="mt-5 border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-stone-800 hover:bg-stone-100"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item) => {
                const baseWeight = item.weights[0];
                const isAdded = recentlyAddedId === item.id;

                return (
                  <article
                    key={item.id}
                    className="group flex flex-col border border-stone-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      className="block w-full text-left focus-visible:outline-2 focus-visible:outline-amber-800"
                    >
                      <CulinaryArtPlate
                        name={item.name}
                        origin={item.regionalOrigin}
                        image={item.image}
                        imageFit={item.imageFit}
                        imageBg={item.imageBg}
                        motif={item.motif}
                        className="aspect-[4/3] w-full"
                      />
                    </button>

                    <div className="flex flex-1 flex-col p-5">
                      {/* Unboxed metadata with typographic separators */}
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
                        <span className="font-medium text-amber-900">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.dietaryTags[0] ?? 'Handmade'}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.shelfLife.split('·')[0].trim()}</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-semibold text-stone-900 leading-snug">
                        <button
                          type="button"
                          onClick={() => setActiveItem(item)}
                          className="text-left hover:text-amber-900 transition-colors focus-visible:outline-2 focus-visible:outline-amber-800"
                        >
                          {item.name}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-stone-600 line-clamp-2">
                        {item.shortDescription}
                      </p>

                      <p className="mt-3 text-xs text-stone-500 truncate">
                        Main: {item.ingredients.slice(0, 3).join(', ')}
                      </p>

                      <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-stone-100">
                        <div>
                          <span className="text-base font-semibold text-stone-900 tabular-nums">
                            ₹{baseWeight.priceInr}
                          </span>
                          <span className="ml-1 text-xs text-stone-500 tabular-nums">
                            / {baseWeight.label}
                          </span>
                          {item.weights[item.weights.length - 1] &&
                            item.weights[item.weights.length - 1].label !== baseWeight.label && (
                              <span className="block text-[11px] font-medium text-amber-900 tabular-nums">
                                ₹{item.weights[item.weights.length - 1].priceInr} / {item.weights[item.weights.length - 1].label}
                              </span>
                            )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setActiveItem(item)}
                            className="px-3 py-1.5 text-xs font-medium text-stone-700 border border-stone-300 hover:border-stone-500 hover:text-stone-950 transition-colors whitespace-nowrap"
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAddToInquiry(item, baseWeight, 1)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-amber-900 text-white hover:bg-amber-800 transition-colors whitespace-nowrap"
                          >
                            {isAdded ? (
                              <>
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Added</span>
                              </>
                            ) : (
                              <span>Add</span>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Section 3: Our Craft & Shelf-Life Information Guide */}
        <section id="craft" className="border-t border-stone-200 bg-[#F4EFE7]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium uppercase tracking-widest text-amber-900">
                  Kitchen Standards
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900 text-balance">
                  Honest ingredients, zero shortcuts.
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-stone-700">
                  Our mithai and farsan are crafted separately in dedicated brass and cast-iron zones. We never reuse frying oil across days, never mix vanaspati into ghee, and clearly label every allergen and Jain-friendly batch at the counter.
                </p>

                <dl className="mt-7 space-y-4 border-t border-stone-300/70 pt-6 text-sm">
                  <div>
                    <dt className="font-semibold text-stone-900">01. Pure Dairy &amp; Saffron Sourcing</dt>
                    <dd className="mt-1 text-stone-600">
                      Farm-fresh milk reduced daily for khoya, paired with Pampore saffron and whole green cardamom pods ground in-house.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-stone-900">02. Fresh Mix &amp; Papad Chavanu</dt>
                    <dd className="mt-1 text-stone-600">
                      Crispy Mix Chavanu and Papad Chavanu prepared in clean groundnut oil so every pack stays light, crunchy, and flavorful.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-stone-900">03. Chilled Shrikhand &amp; Fruit Salad Counter</dt>
                    <dd className="mt-1 text-stone-600">
                      Freshly hung chakka curd whipped daily for Kesar Dryfruit and Trirangi Shrikhand alongside chilled seasonal Fruit Salad by glass or kilogram.
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7 border border-stone-200 bg-white p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-stone-900">
                  Freshness &amp; Shelf-Life Guide
                </h3>
                <p className="mt-1 text-xs text-stone-500">
                  Recommended storage windows for preservative-free sweets and farsan.
                </p>

                <div className="mt-6 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500">
                        <th className="py-3 pr-4 font-semibold">Category</th>
                        <th className="py-3 px-3 font-semibold">Room Temp</th>
                        <th className="py-3 px-3 font-semibold">Refrigerated</th>
                        <th className="py-3 pl-3 font-semibold">Best Served</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 text-stone-700">
                      {SHELF_LIFE_GUIDE.map((row) => (
                        <tr key={row.group}>
                          <td className="py-3.5 pr-4 font-medium text-stone-900">
                            {row.group}
                          </td>
                          <td className="py-3.5 px-3 tabular-nums whitespace-nowrap">
                            {row.roomTemp}
                          </td>
                          <td className="py-3.5 px-3 tabular-nums whitespace-nowrap">
                            {row.refrigerated}
                          </td>
                          <td className="py-3.5 pl-3 text-stone-600 whitespace-nowrap">
                            {row.bestServed}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Visit Shop & Bulk / Festive Hamper Inquiry */}
        <section id="visit" className="border-t border-stone-200 bg-[#FAF8F5]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium uppercase tracking-widest text-amber-900">
                  Visit Our Counter
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900">
                  Shree Umiya Sweets and Snacks Mart
                </h2>
                <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
                  Visit our shop near the bus stand in Undel for fresh sweets, crispy farsan, chilled fruit salad, and shrikhand, or call ahead for bulk festival and wedding orders.
                </p>

                <div className="mt-7 space-y-5 border-t border-stone-200 pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-amber-800 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-stone-900">Shop Address</p>
                      <p className="text-stone-600">
                        Near Bus Stand, Undel
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 text-amber-800 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-stone-900">Opening Hours</p>
                      <p className="text-stone-600 tabular-nums">
                        Monday – Sunday · 8:30 AM to 8:30 PM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 text-amber-800 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-stone-900">Contact Numbers</p>
                      <p className="text-stone-600 tabular-nums">
                        <a href="tel:9909627983" className="hover:text-amber-900 underline underline-offset-2">
                          9909627983
                        </a>
                        <span className="mx-1.5 text-stone-400">/</span>
                        <a href="tel:9925252896" className="hover:text-amber-900 underline underline-offset-2">
                          9925252896
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 border border-stone-200 bg-white p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-stone-900">
                  Wedding, Festive &amp; Bulk Box Inquiry
                </h3>
                <p className="mt-1 text-sm text-stone-600">
                  Planning 15+ gift boxes or custom dry-fruit hampers? Share your details for same-day pricing.
                </p>

                {bulkConfirmation ? (
                  <div className="mt-6 border border-amber-900/20 bg-[#FAF8F5] p-5">
                    <p className="text-sm font-medium text-stone-900">{bulkConfirmation}</p>
                    <button
                      type="button"
                      onClick={() => setBulkConfirmation(null)}
                      className="mt-4 text-xs font-medium text-amber-900 underline underline-offset-4"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBulkSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="bulk-name" className="block text-xs font-medium text-stone-700">
                        Full Name / Organization
                      </label>
                      <input
                        id="bulk-name"
                        type="text"
                        required
                        value={bulkName}
                        onChange={(e) => setBulkName(e.target.value)}
                        placeholder="e.g. Priya Shah"
                        className="mt-1 w-full border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-800 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="bulk-contact" className="block text-xs font-medium text-stone-700">
                        Phone or Email
                      </label>
                      <input
                        id="bulk-contact"
                        type="text"
                        required
                        value={bulkContact}
                        onChange={(e) => setBulkContact(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1 w-full border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-800 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="bulk-occasion" className="block text-xs font-medium text-stone-700">
                        Occasion
                      </label>
                      <select
                        id="bulk-occasion"
                        value={bulkOccasion}
                        onChange={(e) => setBulkOccasion(e.target.value)}
                        className="mt-1 w-full border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-800 focus:outline-none"
                      >
                        <option>Wedding &amp; Engagement</option>
                        <option>Festival / Diwali Gifting</option>
                        <option>Corporate Box Order</option>
                        <option>Family Celebration</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="bulk-boxes" className="block text-xs font-medium text-stone-700">
                        Estimated Box Count &amp; Items
                      </label>
                      <input
                        id="bulk-boxes"
                        type="text"
                        value={bulkBoxes}
                        onChange={(e) => setBulkBoxes(e.target.value)}
                        placeholder="e.g. 50 boxes of Kaju Katli + Chivda"
                        className="mt-1 w-full border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-800 focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2 pt-2">
                      <button
                        type="submit"
                        className="bg-amber-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-amber-800 transition-colors"
                      >
                        Request Box Quote
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-stone-200 bg-[#FAF8F5] py-8">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Shree Umiya Sweets and Snacks Mart · Near Bus Stand, Undel.</p>
          <div className="flex items-center gap-6">
            <a href="#catalog" className="hover:text-stone-900">Menu</a>
            <a href="#craft" className="hover:text-stone-900">Shelf-Life Guide</a>
            <a href="#visit" className="hover:text-stone-900">Shop Timings</a>
          </div>
        </div>
      </footer>

      {/* Item Info Modal */}
      <ItemDetailModal
        item={activeItem}
        onClose={() => setActiveItem(null)}
        onAddToInquiry={handleAddToInquiry}
      />

      {/* Counter Pickup & Box Inquiry Drawer */}
      <InquiryDrawer
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        items={inquiryItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearItems={() => setInquiryItems([])}
      />
    </div>
  );
}
