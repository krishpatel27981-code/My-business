export type ItemCategory = 'Mithai' | 'Farsan' | 'Drinks & Shrikhand';

export type DietaryTag = 'Pure A2 Ghee' | 'Chilled Fresh' | 'Jain Friendly' | 'Vegan';

export type CulinaryMotif =
  | 'kari-ladu'
  | 'kesar-peda'
  | 'barfi'
  | 'koprapak'
  | 'mohanthal'
  | 'halvasan'
  | 'fruit-salad'
  | 'shrikhand'
  | 'trirangi-shrikhand'
  | 'mix-chavanu'
  | 'papad-chavanu'
  | 'festive-hamper';

export interface WeightOption {
  label: string;
  grams: number;
  priceInr: number;
}

export interface CatalogItem {
  id: string;
  name: string;
  regionalOrigin: string;
  category: ItemCategory;
  shortDescription: string;
  craftStory: string;
  image?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  motif?: CulinaryMotif;
  ingredients: string[];
  allergens: string[];
  dietaryTags: DietaryTag[];
  shelfLife: string;
  storageNote: string;
  batchSchedule: string;
  spiceOrSweetnessLevel: string;
  isFeatured?: boolean;
  weights: WeightOption[];
}

export const HERO_IMAGE = '/src/assets/images/hero_mithai_platter_1797157686942.jpg';

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'peda',
    name: 'Malai Peda',
    regionalOrigin: 'Traditional Milk Mawa Peda',
    category: 'Mithai',
    shortDescription: 'Soft, rich milk pedas finished with pistachio and saffron strands at ₹400/kg.',
    craftStory:
      'Prepared fresh in our Undel kitchen by slowly reducing full-cream milk into velvety mawa, hand-pressed into patterned medallions and crowned with pistachio and saffron.',
    image: '/assets/aistudio/peda_9cd2e72a.jpeg',
    imageFit: 'cover',
    motif: 'kesar-peda',
    ingredients: ['Fresh Milk Mawa (Khoya)', 'Cane Sugar', 'Green Cardamom', 'Saffron', 'Pistachios'],
    allergens: ['Dairy', 'Tree Nuts (Pistachios)'],
    dietaryTags: ['Pure A2 Ghee', 'Jain Friendly'],
    shelfLife: '5 days refrigerated · 2 days at room temperature',
    storageNote: 'Keep refrigerated in a clean box and serve at cool room temperature.',
    batchSchedule: 'Prepared fresh daily at 8:30 AM',
    spiceOrSweetnessLevel: 'Classic milky sweetness',
    isFeatured: true,
    weights: [
      { label: '250g', grams: 250, priceInr: 100 },
      { label: '500g', grams: 500, priceInr: 200 },
      { label: '1kg', grams: 1000, priceInr: 400 },
    ],
  },
  {
    id: 'kesar-peda',
    name: 'Kesar Peda',
    regionalOrigin: 'Saffron & Almond Milk Peda',
    category: 'Mithai',
    shortDescription: 'Golden saffron-infused milk pedas topped with sliced almonds and cashews at ₹400/kg.',
    craftStory:
      'Fresh milk mawa blended with steeped saffron for warm golden hue and floral aroma, hand-molded and garnished with roasted almond and cashew slivers.',
    image: '/assets/aistudio/kesar_peda_b2ec1f17.jpeg',
    imageFit: 'cover',
    motif: 'kesar-peda',
    ingredients: ['Fresh Milk Mawa', 'Saffron (Kesar)', 'Sugar', 'Green Cardamom', 'Almonds & Cashews'],
    allergens: ['Dairy', 'Tree Nuts (Almonds, Cashews)'],
    dietaryTags: ['Pure A2 Ghee', 'Jain Friendly'],
    shelfLife: '5 days refrigerated · 2 days at room temperature',
    storageNote: 'Store chilled and enjoy within 5 days.',
    batchSchedule: 'Fresh trays prepared every morning',
    spiceOrSweetnessLevel: 'Aromatic saffron sweetness',
    isFeatured: true,
    weights: [
      { label: '250g', grams: 250, priceInr: 100 },
      { label: '500g', grams: 500, priceInr: 200 },
      { label: '1kg', grams: 1000, priceInr: 400 },
    ],
  },
  {
    id: 'halvasan',
    name: 'Traditional Halvasan',
    regionalOrigin: 'Caramelized Milk & Nut Delicacy',
    category: 'Mithai',
    shortDescription: 'Slow-cooked caramelized milk-and-wheat delicacy generously topped with pistachios and almonds at ₹400/kg.',
    craftStory:
      'Slow-simmered over low flame with milk, sprouted wheat, and pure ghee until deeply caramelized and tender, then garnished heavily with crunchy pistachio and almond flakes.',
    image: '/assets/aistudio/halvasan_a37ad326.jpeg',
    imageFit: 'contain',
    imageBg: 'bg-white',
    motif: 'halvasan',
    ingredients: ['Milk', 'Sprouted Wheat Flour', 'Pure Ghee', 'Sugar', 'Nutmeg (Jaiphal)', 'Cardamom', 'Pistachios & Almonds'],
    allergens: ['Dairy', 'Gluten', 'Tree Nuts (Pistachios, Almonds)'],
    dietaryTags: ['Pure A2 Ghee', 'Jain Friendly'],
    shelfLife: '10 days at room temperature · 20 days refrigerated',
    storageNote: 'Store in a dry airtight box away from direct sun.',
    batchSchedule: 'Fresh batches prepared regularly',
    spiceOrSweetnessLevel: 'Warm caramelized spice',
    isFeatured: true,
    weights: [
      { label: '250g', grams: 250, priceInr: 100 },
      { label: '500g', grams: 500, priceInr: 200 },
      { label: '1kg', grams: 1000, priceInr: 400 },
    ],
  },
  {
    id: 'fruit-salad',
    name: 'Chilled Fruit Salad',
    regionalOrigin: 'Fresh Cream & Seasonal Fruits',
    category: 'Drinks & Shrikhand',
    shortDescription: 'Chilled creamy milk custard loaded with pomegranate, mango, and apple—₹25/glass or ₹140/kg.',
    craftStory:
      'Velvety chilled milk custard gently sweetened and infused with cardamom notes, packed daily with fresh diced fruits for instant refreshment.',
    image: '/assets/aistudio/fruitsalad_546eb8d6.jpeg',
    imageFit: 'contain',
    imageBg: 'bg-black',
    motif: 'fruit-salad',
    ingredients: ['Chilled Milk Custard', 'Fresh Mango, Apple & Pomegranate', 'Sugar', 'Cardamom'],
    allergens: ['Dairy'],
    dietaryTags: ['Chilled Fresh', 'Jain Friendly'],
    shelfLife: 'Same day chilled · 24 hours refrigerated',
    storageNote: 'Served ice-cold at the counter. Refrigerate immediately if carrying home.',
    batchSchedule: 'Chilled fresh morning & afternoon',
    spiceOrSweetnessLevel: 'Light, refreshing sweetness',
    isFeatured: true,
    weights: [
      { label: '1 Glass', grams: 200, priceInr: 25 },
      { label: '500g', grams: 500, priceInr: 70 },
      { label: '1kg', grams: 1000, priceInr: 140 },
    ],
  },
  {
    id: 'kesar-dryfruit-shrikhand',
    name: 'Kesar Dryfruit Shrikhand',
    regionalOrigin: 'Hung-Curd Saffron Dessert',
    category: 'Drinks & Shrikhand',
    shortDescription: 'Silky strained chakka yogurt whipped with Kashmiri saffron, almonds, and pistachios at ₹360/kg.',
    craftStory:
      'Cultured curd hung overnight in muslin for thick, creamy chakka, then hand-whipped with saffron milk, powdered sugar, pistachio slivers, and roasted almonds.',
    image: '/assets/aistudio/kesar_shrikhand_141a0258.jpeg',
    imageFit: 'contain',
    imageBg: 'bg-black',
    motif: 'shrikhand',
    ingredients: ['Fresh Hung Curd (Chakka)', 'Saffron (Kesar)', 'Powdered Sugar', 'Green Cardamom', 'Almonds & Pistachios'],
    allergens: ['Dairy', 'Tree Nuts (Almonds, Pistachios)'],
    dietaryTags: ['Chilled Fresh', 'Jain Friendly'],
    shelfLife: '4 days refrigerated',
    storageNote: 'Always store refrigerated between 2°C and 5°C. Best enjoyed chilled.',
    batchSchedule: 'Churned fresh every morning',
    spiceOrSweetnessLevel: 'Creamy, tangy saffron sweet',
    isFeatured: true,
    weights: [
      { label: '250g', grams: 250, priceInr: 90 },
      { label: '500g', grams: 500, priceInr: 180 },
      { label: '1kg', grams: 1000, priceInr: 360 },
    ],
  },
  {
    id: 'barfi',
    name: 'Mawa Dry-Fruit Barfi',
    regionalOrigin: 'Rich Milk & Nut Fudge',
    category: 'Mithai',
    shortDescription: 'Smooth, dense milk-fudge squares garnished with sliced almonds and pistachios at ₹480/kg.',
    craftStory:
      'Simmered patiently until the milk solids reach rich ivory consistency, then set in trays and hand-cut into clean squares.',
    motif: 'barfi',
    ingredients: ['Full-Cream Milk Khoya', 'Sugar', 'Pure Ghee', 'Cardamom Powder', 'Almonds & Pistachios'],
    allergens: ['Dairy', 'Tree Nuts (Almonds, Pistachios)'],
    dietaryTags: ['Pure A2 Ghee', 'Jain Friendly'],
    shelfLife: '6 days refrigerated · 3 days at cool room temperature',
    storageNote: 'Store in a cool dry container or refrigerate for extended freshness.',
    batchSchedule: 'Fresh trays cut daily at 9:00 AM',
    spiceOrSweetnessLevel: 'Rich creamy sweetness',
    weights: [
      { label: '250g', grams: 250, priceInr: 120 },
      { label: '500g', grams: 500, priceInr: 240 },
      { label: '1kg', grams: 1000, priceInr: 480 },
    ],
  },
  {
    id: 'koprapak',
    name: 'Kesar Koprapak',
    regionalOrigin: 'Gujarati Coconut Fudge',
    category: 'Mithai',
    shortDescription: 'Moist grated coconut slow-cooked in milk, mawa, and fragrant cardamom-saffron at ₹480/kg.',
    craftStory:
      'Finely grated fresh coconut is folded into simmering milk mawa and saffron syrup so every square stays juicy, tender, and fragrant.',
    motif: 'koprapak',
    ingredients: ['Grated Coconut', 'Milk Mawa', 'Sugar', 'Pure Ghee', 'Saffron', 'Green Cardamom'],
    allergens: ['Dairy'],
    dietaryTags: ['Pure A2 Ghee', 'Jain Friendly'],
    shelfLife: '5 days refrigerated',
    storageNote: 'Store chilled in a sealed container due to fresh coconut and milk content.',
    batchSchedule: 'Fresh batch at 9:30 AM daily',
    spiceOrSweetnessLevel: 'Aromatic coconut sweetness',
    weights: [
      { label: '250g', grams: 250, priceInr: 120 },
      { label: '500g', grams: 500, priceInr: 240 },
      { label: '1kg', grams: 1000, priceInr: 480 },
    ],
  },
  {
    id: 'mohanthal',
    name: 'Danedar Mohanthal',
    regionalOrigin: 'Heirloom Gujarati Besan Fudge',
    category: 'Mithai',
    shortDescription: 'Coarse gram flour slow-roasted in pure ghee with saffron, nutmeg, and toasted nuts at ₹400/kg.',
    craftStory:
      'Prepared in traditional Charotar style by rubbing milk and ghee into coarse besan (dhrabo), roasting till golden brown, and binding in saffron syrup.',
    motif: 'mohanthal',
    ingredients: ['Coarse Gram Flour (Besan)', 'Pure Ghee', 'Milk', 'Cane Sugar', 'Saffron', 'Nutmeg & Cardamom', 'Almond Slivers'],
    allergens: ['Dairy', 'Tree Nuts (Almonds)'],
    dietaryTags: ['Pure A2 Ghee', 'Jain Friendly'],
    shelfLife: '10 days at room temperature · 20 days refrigerated',
    storageNote: 'Keeps well at cool room temperature in an airtight tin.',
    batchSchedule: 'Slow-roasted fresh every morning',
    spiceOrSweetnessLevel: 'Deep roasted nutty sweetness',
    weights: [
      { label: '250g', grams: 250, priceInr: 100 },
      { label: '500g', grams: 500, priceInr: 200 },
      { label: '1kg', grams: 1000, priceInr: 400 },
    ],
  },
  {
    id: 'kari-ladu',
    name: 'Kari Ladu (Boondi Ladu)',
    regionalOrigin: 'Festive Golden Ladu',
    category: 'Mithai',
    shortDescription: 'Traditional crisp-soft golden boondi ladus seasoned with cardamom and melon seeds at ₹200/kg.',
    craftStory:
      'Hand-shaped golden gram-flour pearls steeped in light sugar syrup with cardamom and magaj seeds—an everyday favorite for family gatherings and prasad.',
    motif: 'kari-ladu',
    ingredients: ['Chana Dal Besan', 'Sugar Syrup', 'Pure Ghee / Edible Oil', 'Green Cardamom', 'Melon Seeds (Magaj)'],
    allergens: ['Dairy (Ghee)'],
    dietaryTags: ['Jain Friendly'],
    shelfLife: '7 days at room temperature · 15 days refrigerated',
    storageNote: 'Keep in an airtight container at cool room temperature.',
    batchSchedule: 'Prepared fresh daily at 8:30 AM',
    spiceOrSweetnessLevel: 'Classic festive sweetness',
    weights: [
      { label: '250g', grams: 250, priceInr: 50 },
      { label: '500g', grams: 500, priceInr: 100 },
      { label: '1kg', grams: 1000, priceInr: 200 },
    ],
  },
  {
    id: 'trirangi-shrikhand',
    name: 'Trirangi Shrikhand',
    regionalOrigin: 'Three-Layered Specialty Shrikhand',
    category: 'Drinks & Shrikhand',
    shortDescription: 'Signature tri-color layered shrikhand blending kesar, pistachio, and rose flavors at ₹340/kg.',
    craftStory:
      'Three distinct layers of silky strained-yogurt shrikhand—saffron-cardamom, roasted pistachio, and fragrant rose-almond—packed carefully so every scoop delivers all three notes.',
    motif: 'trirangi-shrikhand',
    ingredients: ['Fresh Hung Curd (Chakka)', 'Saffron', 'Pistachio Paste', 'Rose Essence', 'Sugar', 'Mixed Dry Fruits'],
    allergens: ['Dairy', 'Tree Nuts (Pistachios, Almonds)'],
    dietaryTags: ['Chilled Fresh', 'Jain Friendly'],
    shelfLife: '4 days refrigerated',
    storageNote: 'Keep refrigerated at all times and serve chilled.',
    batchSchedule: 'Prepared fresh daily at 8:30 AM',
    spiceOrSweetnessLevel: 'Layered floral & nutty sweet',
    weights: [
      { label: '250g', grams: 250, priceInr: 85 },
      { label: '500g', grams: 500, priceInr: 170 },
      { label: '1kg', grams: 1000, priceInr: 340 },
    ],
  },
  {
    id: 'mix-chavanu',
    name: 'Mix Chavanu',
    regionalOrigin: 'Traditional Gujarati Farsan Mix',
    category: 'Farsan',
    shortDescription: 'Crisp blend of besan sev, boondi, roasted peanuts, chana dal, and spiced poha at ₹320/kg.',
    craftStory:
      'Freshly fried sev, crunchy boondi, roasted peanuts, and flattened rice tossed in aromatic turmeric, black pepper, fennel, and mild sweet-tangy spice.',
    motif: 'mix-chavanu',
    ingredients: ['Gram Flour Sev', 'Crisp Boondi', 'Roasted Peanuts', 'Fried Chana Dal', 'Poha Flakes', 'Curry Leaves', 'Groundnut Oil', 'Spices'],
    allergens: ['Peanuts'],
    dietaryTags: ['Vegan', 'Jain Friendly'],
    shelfLife: '25 days in airtight container',
    storageNote: 'Reseal tightly in a dry jar after serving to retain crispness.',
    batchSchedule: 'Fried fresh in small batches',
    spiceOrSweetnessLevel: 'Balanced savory & mildly spiced',
    isFeatured: true,
    weights: [
      { label: '250g', grams: 250, priceInr: 80 },
      { label: '500g', grams: 500, priceInr: 160 },
      { label: '1kg', grams: 1000, priceInr: 320 },
    ],
  },
  {
    id: 'papad-chavanu',
    name: 'Papad Chavanu',
    regionalOrigin: 'Crunchy Crushed Papad Farsan',
    category: 'Farsan',
    shortDescription: 'Light, airy urad-papad crisps tossed with fine sev, peanuts, and mild jeera-black pepper masala at ₹320/kg.',
    craftStory:
      'Crispy fried urad and moong papad pieces crushed and folded with delicate sev, roasted peanuts, curry leaves, and gentle cumin-pepper seasoning.',
    motif: 'papad-chavanu',
    ingredients: ['Crisp Urad Papad', 'Fine Besan Sev', 'Roasted Peanuts', 'Curry Leaves', 'Cumin & Black Pepper', 'Groundnut Oil'],
    allergens: ['Peanuts'],
    dietaryTags: ['Vegan', 'Jain Friendly'],
    shelfLife: '20 days in airtight container',
    storageNote: 'Keep sealed away from humidity so papad flakes remain extra crisp.',
    batchSchedule: 'Prepared fresh regularly',
    spiceOrSweetnessLevel: 'Peppery, light & crunchy',
    isFeatured: true,
    weights: [
      { label: '250g', grams: 250, priceInr: 80 },
      { label: '500g', grams: 500, priceInr: 160 },
      { label: '1kg', grams: 1000, priceInr: 320 },
    ],
  },
];
