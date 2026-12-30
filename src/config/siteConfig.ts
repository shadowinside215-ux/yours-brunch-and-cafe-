/**
 * Centralized configuration for Yours Brunch (Café & Restaurant).
 * Edit colors, business details, photo slots, and full menu data in one place.
 */
import { BusinessSettings, WebsiteSettings, MenuCategory, MenuItem } from '../types';

export const BRAND_THEME = {
  brandName: 'Yours Brunch',
  brandFullTitle: 'Yours Brunch — Café & Restaurant',
  colors: {
    espressoDeep: '#1A110C',
    espressoSurface: '#251812',
    espressoElevated: '#312018',
    creamCanvas: '#FAF6F0',
    oatSurface: '#F3ECE1',
    oatBorder: '#E5DAC8',
    caramelAccent: '#C26A3E',
    caramelHover: '#A8532B',
    brassHighlight: '#D4AF6A',
    brassSoft: '#E6CA93',
    inkDark: '#1F140E',
    inkMuted: '#6D5B4E',
    inkLight: '#FAF4EB',
    inkLightMuted: '#CFC2B2',
  },
} as const;

export const SITE_PHOTO_SLOTS = {
  /** Swap any URL below with real client photography (empty string keeps clean menu typography) */
  logoUrl: '/yours-logo.png',
  storyEspressoBar: '',
  storyMorningKitchen: '',
  storySunlitTerrace: '',
  menuPhotos: {} as Record<string, string>,
};

export const INITIAL_BUSINESS_SETTINGS: BusinessSettings = {
  name: 'Yours Brunch',
  category: 'Café & Brunch Restaurant',
  address: 'Sala El Jadida, Morocco',
  plusCode: 'X7X8+FF, Sala El Jadida, Morocco',
  telephone: '+212 537-536666',
  rating: 3.7,
  reviewCount: 122,
  priceRange: 'DH 8–75',
  service: 'Dine-in & Outdoor Terrace',
  closingTime: '11:00 PM',
  closingTimeNotice:
    'Open daily from morning espresso through evening plates. Reported closing time is 11:00 PM.',
  instagramUrl: 'https://www.instagram.com/yoursbrunchcafe/?hl=en',
  glovoUrl: '',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Yours+Brunch+and+Cafe',
  logoUrl: SITE_PHOTO_SLOTS.logoUrl,
  updatedAt: new Date().toISOString(),
};

export const INITIAL_WEBSITE_SETTINGS: WebsiteSettings = {
  heroHeadline: 'Yours Brunch',
  heroSubheadline:
    'Artisanal coffee, sizzling Moroccan M9ila skillets, and unhurried mornings in Sala El Jadida.',
  isPublished: true,
  announcement: 'Yours Brunch · Sala El Jadida · Open Daily until 11:00 PM',
  updatedAt: new Date().toISOString(),
};

export const INITIAL_CATEGORIES: MenuCategory[] = [
  { id: 'coffee-hot-iced', name: 'Coffee Hot & Iced', description: '', order: 1 },
  { id: 'fresh-cold-drinks', name: 'Fresh & Cold Drinks', description: '', order: 2 },
  { id: 'sweet-cold-drinks', name: 'Sweet & Cold Drinks', description: '', order: 3 },
  { id: 'bubble-boba-tea', name: 'Bubble & Boba Tea', description: '', order: 4 },
  { id: 'breakfast', name: 'Breakfast', description: '', order: 5 },
  { id: 'omelette', name: 'Omelette', description: '', order: 6 },
  { id: 'm9ila', name: 'M9ila', description: '', order: 7 },
  { id: 'bagel', name: 'Bagel', description: '', order: 8 },
  { id: 'toast', name: 'Toast', description: '', order: 9 },
  { id: 'toast-sandwich', name: 'Toast Sandwich', description: '', order: 10 },
];

const nowIso = new Date().toISOString();

function makeItem(
  id: string,
  name: string,
  priceMAD: number,
  category: string,
  order: number,
  description = ''
): MenuItem {
  return {
    id,
    name,
    description,
    priceMAD,
    category,
    imageUrl: SITE_PHOTO_SLOTS.menuPhotos[id] || '',
    isAvailable: true,
    isFeatured: false,
    order,
    updatedAt: nowIso,
  };
}

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // 1. Coffee Hot & Iced (12)
  makeItem('latte', 'Latte', 15, 'coffee-hot-iced', 1),
  makeItem('espresso', 'Espresso', 15, 'coffee-hot-iced', 2),
  makeItem('ice-latte', 'Ice Latte', 20, 'coffee-hot-iced', 3),
  makeItem('americano', 'Americano', 17, 'coffee-hot-iced', 4),
  makeItem('mocha', 'Mocha', 17, 'coffee-hot-iced', 5),
  makeItem('ice-mocha', 'Ice Mocha', 20, 'coffee-hot-iced', 6),
  makeItem('ice-americano', 'Ice Americano', 20, 'coffee-hot-iced', 7),
  makeItem('choco-milk', 'Choco Milk', 18, 'coffee-hot-iced', 8),
  makeItem('ice-choco-milk', 'Ice Choco Milk', 20, 'coffee-hot-iced', 9),
  makeItem('louisa', 'Louisa or Louisa with Milk', 15, 'coffee-hot-iced', 10),
  makeItem('moroccan-tea', 'Moroccan Tea', 12, 'coffee-hot-iced', 11),
  makeItem('affogato', 'Affogato', 25, 'coffee-hot-iced', 12),

  // 2. Fresh & Cold Drinks (10)
  makeItem('orange-juice', 'Orange Juice', 18, 'fresh-cold-drinks', 13),
  makeItem('lemon-juice', 'Lemon Juice', 20, 'fresh-cold-drinks', 14),
  makeItem('pineapple-juice', 'Pineapple Juice', 25, 'fresh-cold-drinks', 15),
  makeItem('strawberry-juice', 'Strawberry Juice', 20, 'fresh-cold-drinks', 16),
  makeItem('exotic-juice', 'Exotic Juice', 30, 'fresh-cold-drinks', 17),
  makeItem('mojito', 'Mojito', 24, 'fresh-cold-drinks', 18),
  makeItem(
    'yours-sparkly-fruity',
    'Yours Sparkly Fruity',
    30,
    'fresh-cold-drinks',
    19,
    'Mango, pineapple, kiwi, strawberry'
  ),
  makeItem('soda', 'Soda', 15, 'fresh-cold-drinks', 20),
  makeItem('sparkling-water', 'Sparkling Water', 10, 'fresh-cold-drinks', 21),
  makeItem('water', 'Water', 8, 'fresh-cold-drinks', 22),

  // 3. Sweet & Cold Drinks (7)
  makeItem('vanilla-shake', 'Vanilla Shake', 35, 'sweet-cold-drinks', 23),
  makeItem('strawberry-shake', 'Strawberry Shake', 35, 'sweet-cold-drinks', 24),
  makeItem('mango-shake', 'Mango Shake', 35, 'sweet-cold-drinks', 25),
  makeItem('caramel-shake', 'Caramel Shake', 35, 'sweet-cold-drinks', 26),
  makeItem('protein-shake', 'Protein Shake', 38, 'sweet-cold-drinks', 27),
  makeItem('choco-shake', 'Choco Shake', 35, 'sweet-cold-drinks', 28),
  makeItem('oreo-shake', 'Oreo Shake', 35, 'sweet-cold-drinks', 29),

  // 4. Bubble & Boba Tea (3)
  makeItem(
    'boba-tea',
    'Boba Tea',
    43,
    'bubble-boba-tea',
    30,
    'Tea base: Mango, Strawberry, Blueberry, Caramel, Honey'
  ),
  makeItem(
    'boba-shake',
    'Boba Shake',
    48,
    'bubble-boba-tea',
    31,
    'Shake base: Mango, Strawberry, Blueberry, Caramel, Honey'
  ),
  makeItem('bubble-tea', 'Bubble Tea', 45, 'bubble-boba-tea', 32),

  // 5. Breakfast (6)
  makeItem(
    'fasi',
    'Fasi',
    60,
    'breakfast',
    33,
    'Omelette khli3, tea or coffee, orange juice, olive oil, olives, cream cheese, water, soup, Msamen'
  ),
  makeItem(
    'chamali',
    'Chamali',
    50,
    'breakfast',
    34,
    'Soup, omelette, cream cheese, tea or coffee, orange juice, jambon, olives, olive oil, water, Msamen'
  ),
  makeItem(
    'turkish',
    'Turkish',
    68,
    'breakfast',
    35,
    'Salad, honey & cheese, omelette half / cheese half tomato, pepperoni, tea or coffee, yogurt, water'
  ),
  makeItem(
    'british',
    'British',
    70,
    'breakfast',
    36,
    'Beans, pancake, sausage, scrambled eggs or simple egg, cheese, mushrooms, brioche, olives, tea or coffee, water'
  ),
  makeItem(
    'kids',
    'Kids',
    40,
    'breakfast',
    37,
    'Orange juice, cornflakes, pancake, choco milk, nuggets, water'
  ),
  makeItem(
    'yours-breakfast',
    'Yours Breakfast',
    75,
    'breakfast',
    38,
    'Turkey ham, omelettes, beef sausages, potato, Gouda cheese, mini pancakes, dessert, salad'
  ),

  // 6. Omelette (6)
  makeItem('veggie-omelette', 'Veggie Omelette', 25, 'omelette', 39),
  makeItem('spinach-omelette', 'Spinach Omelette', 27, 'omelette', 40),
  makeItem('chicken-omelette', 'Chicken Omelette', 30, 'omelette', 41),
  makeItem('smoked-turkey-omelette', 'Smoked Turkey Omelette', 30, 'omelette', 42),
  makeItem('olive-oil-omelette', 'Olive Oil Omelette', 20, 'omelette', 43),
  makeItem('italian-omelette', 'Italian Omelette', 30, 'omelette', 44),

  // 7. M9ila (Existing Yours M9ila preserved + exact 5 listed — zero duplicates)
  makeItem('yours-m9ila', 'Yours M9ila', 22, 'm9ila', 45),
  makeItem('m9ila-kefta', 'M9ila Kefta', 30, 'm9ila', 46),
  makeItem('m9ila-calamar', 'M9ila Calamar', 35, 'm9ila', 47),
  makeItem('m9ila-mix', 'M9ila Mix Fruits de Mer', 48, 'm9ila', 48),
  makeItem('m9ila-crevette', 'M9ila Crevette', 35, 'm9ila', 49),
  makeItem('m9ila-bouzroug', 'M9ila Bouzroug', 30, 'm9ila', 50),

  // 8. Bagel (7)
  makeItem(
    'bagel-fresh',
    'Bagel Fresh',
    54,
    'bagel',
    51,
    'Salmon, rocket, avocado, eggs, cream cheese, potato'
  ),
  makeItem(
    'bagel-chicken',
    'Bagel Chicken',
    52,
    'bagel',
    52,
    'Grilled chicken, avocado, cream cheese, eggs, potato'
  ),
  makeItem(
    'bagel-tuna',
    'Bagel Tuna',
    45,
    'bagel',
    53,
    'Tuna, avocado, cucumber, cream cheese, eggs, potato'
  ),
  makeItem(
    'bagel-omelette',
    'Bagel Omelette',
    40,
    'bagel',
    54,
    'Eggs, avocado, cheddar cheese, cream cheese, potato'
  ),
  makeItem(
    'bagel-veggie',
    'Bagel Veggie',
    43,
    'bagel',
    55,
    'Pepper, onion, courgette, spinach, grilled cheese, mushroom, potato'
  ),
  makeItem(
    'bagel-simple',
    'Bagel Simple',
    35,
    'bagel',
    56,
    'Jambon cru, mozzarella, pesto, rocket leaves, potato'
  ),
  makeItem(
    'bagel-yours',
    'Bagel Yours',
    45,
    'bagel',
    57,
    'Cheese, tomato, avocado, pesto, smoked ham, smoked turkey, olives, potato'
  ),

  // 9. Toast (7)
  makeItem(
    'salmon-toast',
    'Salmon Toast',
    53,
    'toast',
    58,
    'Salmon, cucumber, avocado, cheese, cream cheese, eggs, fries'
  ),
  makeItem(
    'chicken-toast',
    'Chicken Toast',
    52,
    'toast',
    59,
    'Grilled chicken, avocado, cream cheese, cheese, eggs, fries'
  ),
  makeItem(
    'tuna-toast',
    'Tuna Toast',
    45,
    'toast',
    60,
    'Tuna, avocado, cucumber, cream cheese, eggs, fries'
  ),
  makeItem(
    'avocado-toast',
    'Avocado Toast',
    45,
    'toast',
    61,
    'Eggs, avocado, tomato, cheddar cheese, cream cheese, fries'
  ),
  makeItem(
    'veggies-toast',
    'Veggies Toast',
    43,
    'toast',
    62,
    'Pepper, avocado, onion, courgette, spinach, grilled cheese, mushroom, tomato, fries'
  ),
  makeItem(
    'cheesy-toast',
    'Cheesy Toast',
    51,
    'toast',
    63,
    'Egg, avocado, mozzarella, cream cheese, cheddar cheese, fries'
  ),
  makeItem(
    'italian-yours',
    'Italian Yours',
    45,
    'toast',
    64,
    'Pesto sauce, tomato sauce, mozzarella, cream cheese, cheddar cheese, shrimps, fries'
  ),

  // 10. Toast Sandwich (7)
  makeItem(
    'salmon-sandwich',
    'Salmon Sandwich',
    54,
    'toast-sandwich',
    65,
    'Salmon, avocado, dill sauce, rocket, cheese, cream cheese, eggs, fries'
  ),
  makeItem(
    'chicken-sandwich',
    'Chicken Sandwich',
    52,
    'toast-sandwich',
    66,
    'Grilled chicken, avocado, cream cheese, cheese, eggs, fries'
  ),
  makeItem(
    'tuna-sandwich',
    'Tuna Sandwich',
    45,
    'toast-sandwich',
    67,
    'Tuna, avocado, cucumber, cream cheese, eggs, fries'
  ),
  makeItem(
    'avocado-sandwich',
    'Avocado Sandwich',
    45,
    'toast-sandwich',
    68,
    'Eggs, avocado, tomato, cheddar cheese, cream cheese, fries'
  ),
  makeItem(
    'veggies-sandwich',
    'Veggies Sandwich',
    43,
    'toast-sandwich',
    69,
    'Pepper, onion, courgette, spinach, grilled cheese, mushroom, tomato, fries'
  ),
  makeItem(
    'egg-cheese-sandwich',
    'Egg & Cheese Sandwich',
    54,
    'toast-sandwich',
    70,
    'Egg, mozzarella, cream cheese, cheddar cheese, fries'
  ),
  makeItem(
    'italian-yours-sandwich',
    'Italian Yours Sandwich',
    45,
    'toast-sandwich',
    71,
    'Pesto sauce, tomato sauce, mozzarella, cream cheese, cheddar cheese, shrimps, fries'
  ),
];
