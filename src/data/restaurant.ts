import { BeverageItem, MenuItem, ShopProduct } from '../types/bella';

export const RESTAURANT_IMAGES = {
  heroDining: '/src/assets/images/hero_bella_dining_1798110664568.jpg',
  freshPasta: '/src/assets/images/dish_fresh_pasta_1798110664258.jpg',
  bubbleBread: '/src/assets/images/dish_bubble_bread_1798110667145.jpg',
  craftSangria: '/src/assets/images/bar_craft_sangria_1798110666111.jpg',
  marinaraJar: '/src/assets/images/product_marinara_jar_1798110666730.jpg',
  cateringSpread: '/src/assets/images/catering_spread_1798110667449.jpg',
} as const;

export const RESTAURANT_INFO = {
  name: 'Bella Bella',
  fullName: 'Bella Bella Italian Restaurant',
  addressLine1: '123 East 5th Avenue',
  addressLine2: 'Tallahassee, FL 32303',
  neighborhood: 'Midtown Tallahassee',
  fullAddress: '123 East 5th Avenue, Tallahassee, FL 32303',
  phoneDisplay: '(850) 412-1114',
  phoneHref: 'tel:+18504121114',
  cateringPhoneDisplay: '(850) 559-8775',
  cateringPhoneHref: 'tel:+18505598775',
  cateringEmail: 'catering@thebellabella.com',
  email: 'hello@thebellabella.com',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=123+East+5th+Avenue+Tallahassee+FL+32303',
  hoursShort: 'Tue–Sat · 4:00–9:30 PM',
  hoursClosed: 'Sun–Mon · Closed',
  founded: 2001,
  socials: {
    facebook: 'https://www.facebook.com/BellaBellaTallahassee',
    instagram: 'https://www.instagram.com/bellabellatallahassee/',
    x: 'https://x.com/BellaBellaFL',
  },
  hoursSchedule: [
    { day: 'Monday', hours: 'Closed' },
    { day: 'Tuesday', hours: '4:00 PM – 9:30 PM' },
    { day: 'Wednesday', hours: '4:00 PM – 9:30 PM' },
    { day: 'Thursday', hours: '4:00 PM – 9:30 PM' },
    { day: 'Friday', hours: '4:00 PM – 9:30 PM' },
    { day: 'Saturday', hours: '4:00 PM – 9:30 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ],
};

export const DINNER_CATEGORIES: MenuItem['category'][] = [
  'Great Beginnings',
  'Homemade Soups',
  'Fresh Salads',
  'Handcrafted Pasta',
  'House Entrées',
  'Desserts',
];

export const DINNER_MENU: MenuItem[] = [
  {
    id: 'bubble-bread',
    name: 'Bubble Bread',
    category: 'Great Beginnings',
    description:
      'Soft Italian bread topped with garlic spread, gorgonzola, and mozzarella, baked until blistered and bubbly. Served with warm house marinara.',
    price: 11,
    dietary: ['Vegetarian', 'House Favorite'],
    image: RESTAURANT_IMAGES.bubbleBread,
    imageAlt: 'Baked Italian garlic bubble bread with melted mozzarella and gorgonzola beside warm marinara',
  },
  {
    id: 'tomato-bruschetta',
    name: 'Tomato & Basil Bruschetta',
    category: 'Great Beginnings',
    description: 'A bright blend of ripe diced tomatoes, fresh basil, garlic, and extra-virgin olive oil atop toasted crostini.',
    price: 10,
    dietary: ['Vegetarian'],
  },
  {
    id: 'stuffed-mushrooms',
    name: 'Stuffed Mushrooms',
    category: 'Great Beginnings',
    description: 'Herbed cheese-stuffed button mushroom caps topped with mozzarella and baked until golden.',
    price: 12,
    dietary: ['Vegetarian', 'Gluten-Free Option'],
  },
  {
    id: 'coconut-shrimp',
    name: 'Coconut Shrimp',
    category: 'Great Beginnings',
    description: 'Lightly fried jumbo shrimp encrusted with toasted coconut, served alongside sweet Thai chili sauce.',
    price: 14,
    dietary: [],
  },
  {
    id: 'fried-provolone',
    name: 'Fried Provolone',
    category: 'Great Beginnings',
    description: 'Thick sticks of aged provolone breaded in seasoned crumbs, fried crisp, and paired with signature marinara.',
    price: 11,
    dietary: ['Vegetarian'],
  },
  {
    id: 'bread-basket',
    name: 'Warm Bread Basket',
    category: 'Great Beginnings',
    description: 'Freshly sliced Italian bread served warm with whipped butter and herb olive oil.',
    price: 6,
    dietary: ['Vegetarian'],
  },
  {
    id: 'french-onion',
    name: 'French Onion Soup',
    category: 'Homemade Soups',
    description: 'Slow-caramelized sweet onions in rich savory broth, crowned with toasted crostini and melted provolone.',
    price: 9,
    dietary: [],
  },
  {
    id: 'soup-du-jour',
    name: 'Soup du Jour',
    category: 'Homemade Soups',
    description: 'Prepared from scratch daily by our kitchen using seasonal Midtown market ingredients.',
    price: 8,
    dietary: ['Gluten-Free Option'],
  },
  {
    id: 'bella-bella-salad',
    name: 'Bella Bella Salad',
    category: 'Fresh Salads',
    description:
      'Seasonal fresh fruit over artisan greens topped with toasted walnuts and craisins, tossed in our signature gorgonzola vinaigrette.',
    price: 13,
    dietary: ['Vegetarian', 'Gluten-Free Option', 'Contains Nuts', 'House Favorite'],
  },
  {
    id: 'tuscan-salad',
    name: 'Tuscan Roasted Vegetable Salad',
    category: 'Fresh Salads',
    description:
      'Roasted eggplant, sautéed mushrooms, roasted red peppers, and caramelized onions over artisan greens with pine nuts and balsamic vinaigrette.',
    price: 14,
    dietary: ['Vegetarian', 'Gluten-Free Option', 'Contains Nuts'],
  },
  {
    id: 'greek-salad',
    name: 'Greek Salad',
    category: 'Fresh Salads',
    description: 'Crisp artisan greens with Kalamata olives, feta, roasted red peppers, cucumbers, tomatoes, and lemon-oregano vinaigrette.',
    price: 12,
    dietary: ['Vegetarian', 'Gluten-Free Option'],
  },
  {
    id: 'pappardelle-marinara',
    name: 'Pappardelle & House Marinara',
    category: 'Handcrafted Pasta',
    description:
      'Wide ribbons of fresh egg pasta tossed in our 25-year family marinara recipe made with whole peeled tomatoes, garlic, and torn basil.',
    price: 19,
    dietary: ['Vegetarian', 'Gluten-Free Option', 'House Favorite'],
    image: RESTAURANT_IMAGES.freshPasta,
    imageAlt: 'Handmade pappardelle pasta tossed in rich house tomato marinara with fresh basil and parmesan',
  },
  {
    id: 'penne-alla-vodka',
    name: 'Penne alla Vodka',
    category: 'Handcrafted Pasta',
    description: 'Tender penne finished in a silky tomato cream sauce with shallots, cracked black pepper, and Parmigiano-Reggiano.',
    price: 21,
    dietary: ['Vegetarian', 'Gluten-Free Option'],
  },
  {
    id: 'baked-ziti',
    name: 'Four-Cheese Baked Ziti',
    category: 'Handcrafted Pasta',
    description: 'Ziti layered with ricotta, whole-milk mozzarella, provolone, and our slow-simmered marinara, baked until deeply golden.',
    price: 20,
    dietary: ['Vegetarian'],
  },
  {
    id: 'spaghetti-meatballs',
    name: 'Spaghetti & Homemade Meatballs',
    category: 'Handcrafted Pasta',
    description: 'Hand-rolled beef and pork meatballs simmered in family marinara over spaghetti with aged parmesan.',
    price: 22,
    dietary: ['House Favorite'],
  },
  {
    id: 'chicken-piccata',
    name: 'Chicken Piccata',
    category: 'House Entrées',
    description: 'Pan-seared chicken breast in bright white wine, fresh lemon, caper, and butter sauce served over linguine.',
    price: 24,
    dietary: ['Gluten-Free Option'],
  },
  {
    id: 'chicken-parmigiana',
    name: 'Chicken Parmigiana',
    category: 'House Entrées',
    description: 'Crisp hand-breaded chicken breast topped with house marinara and melted mozzarella beside a generous plate of pasta.',
    price: 25,
    dietary: ['House Favorite'],
  },
  {
    id: 'eggplant-parmigiana',
    name: 'Eggplant Parmigiana',
    category: 'House Entrées',
    description: 'Thinly sliced roasted eggplant layered with ricotta, mozzarella, and marinara, baked fresh to order.',
    price: 21,
    dietary: ['Vegetarian'],
  },
  {
    id: 'tiramisu',
    name: 'Classic Tiramisu',
    category: 'Desserts',
    description: 'Espresso-soaked ladyfingers layered with whipped mascarpone cream and finished with dark Dutch cocoa.',
    price: 10,
    dietary: ['Vegetarian', 'House Favorite'],
  },
  {
    id: 'cannoli',
    name: 'Sicilian Cannoli',
    category: 'Desserts',
    description: 'Two crisp pastry shells piped to order with sweet ricotta cream and mini dark chocolate chips.',
    price: 9,
    dietary: ['Vegetarian'],
  },
];

export const BEVERAGE_CATEGORIES: BeverageItem['category'][] = [
  'Sangria & Cocktails',
  'Wine by the Glass',
  'Beer & Cider',
  'Zero-Proof & Coffee',
];

export const BEVERAGE_MENU: BeverageItem[] = [
  {
    id: 'red-sangria',
    name: 'House Red Sangria',
    category: 'Sangria & Cocktails',
    description: 'Our Midtown staple: Spanish red wine steeped with brandy, blackberry liqueur, fresh citrus wheels, and seasonal berries.',
    price: 11,
    bottlePrice: 36,
    note: 'Glass or pitcher',
  },
  {
    id: 'white-sangria',
    name: 'House White Sangria',
    category: 'Sangria & Cocktails',
    description: 'Crisp pinot grigio infused with peach, green apple, citrus, and a splash of sparkling soda.',
    price: 11,
    bottlePrice: 36,
    note: 'Glass or pitcher',
  },
  {
    id: 'bella-negroni',
    name: 'Midtown Negroni',
    category: 'Sangria & Cocktails',
    description: 'Botanical gin, sweet vermouth, and bitter Italian aperitivo stirred over a clear king cube with expressed orange peel.',
    price: 14,
  },
  {
    id: 'amalfi-spritz',
    name: 'Amalfi Aperitivo Spritz',
    category: 'Sangria & Cocktails',
    description: 'Bright bitter orange liqueur, chilled prosecco, club soda, and a rosemary sprig.',
    price: 13,
  },
  {
    id: 'espresso-martini',
    name: 'Italian Espresso Martini',
    category: 'Sangria & Cocktails',
    description: 'Freshly pulled dark espresso shaken cold with vodka, coffee liqueur, and a touch of Madagascar vanilla.',
    price: 15,
  },
  {
    id: 'chianti-classico',
    name: 'Chianti Classico, Tuscany',
    category: 'Wine by the Glass',
    description: 'Medium-bodied Sangiovese with sour cherry, dried oregano, and balanced tannins ideal alongside tomato marinara.',
    price: 12,
    bottlePrice: 44,
  },
  {
    id: 'pinot-grigio',
    name: 'Pinot Grigio, Alto Adige',
    category: 'Wine by the Glass',
    description: 'Crisp pear, white blossom, and bright mineral finish served well chilled.',
    price: 11,
    bottlePrice: 40,
  },
  {
    id: 'prosecco',
    name: 'Prosecco Superiore, Veneto',
    category: 'Wine by the Glass',
    description: 'Fine celebratory bubbles with green apple and citrus zest.',
    price: 12,
    bottlePrice: 44,
  },
  {
    id: 'cabernet-reserve',
    name: 'Cabernet Sauvignon, Sonoma',
    category: 'Wine by the Glass',
    description: 'Structured blackberry, toasted oak, and smooth cocoa finish.',
    price: 14,
    bottlePrice: 52,
  },
  {
    id: 'peroni-draft',
    name: 'Peroni Nastro Azzurro (Draft)',
    category: 'Beer & Cider',
    description: 'Classic crisp Italian pilsner poured icy cold.',
    price: 7,
  },
  {
    id: 'local-craft-ipa',
    name: 'Tallahassee Local Craft IPA',
    category: 'Beer & Cider',
    description: 'Rotating hop-forward brew from our neighborhood brewery partners.',
    price: 8,
  },
  {
    id: 'blood-orange-soda',
    name: 'Aranciata Rossa Spritz',
    category: 'Zero-Proof & Coffee',
    description: 'Sparkling Sicilian blood orange soda over crushed ice with fresh rosemary and citrus.',
    price: 6,
  },
  {
    id: 'san-pellegrino',
    name: 'San Pellegrino Sparkling (750 ml)',
    category: 'Zero-Proof & Coffee',
    description: 'Chilled Italian sparkling mineral water for the table.',
    price: 7,
  },
  {
    id: 'double-espresso',
    name: 'Double Espresso or Cappuccino',
    category: 'Zero-Proof & Coffee',
    description: 'Classic Italian dark roast pulled fresh to accompany dessert.',
    price: 5,
  },
];

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'marinara-single',
    name: 'Signature Marinara — Single Jar',
    subtitle: '24 oz glass jar',
    price: 12,
    unit: '1 jar (approx. 6 servings)',
    description:
      'The exact family marinara served in our Midtown dining room since 2001. Slow-simmered in small batches with whole peeled tomatoes, fresh basil, garlic, and extra-virgin olive oil.',
    inStock: true,
    badge: 'Small Batch',
    ingredients: [
      'Whole peeled plum tomatoes',
      'Extra-virgin olive oil',
      'Fresh sweet basil',
      'Fresh garlic',
      'Sea salt',
      'Cracked black pepper',
    ],
    details: [
      'Shelf-stable until opened; refrigerate after opening',
      'Zero added sugar or artificial preservatives',
      'Naturally gluten-free & vegan',
      'Made fresh in Tallahassee, Florida',
    ],
  },
  {
    id: 'marinara-trio',
    name: 'Pantry Trio — 3-Jar Bundle',
    subtitle: '3 × 24 oz glass jars',
    price: 33,
    compareAtPrice: 36,
    unit: '3 jars · Save $3',
    description: 'Keep weeknight pasta, Sunday meatballs, and dipping sauces covered with three jars of Bella Bella marinara.',
    inStock: true,
    badge: 'Most Popular',
    details: [
      'Saves $3 compared to single jars',
      'Packed in recyclable cushioned mailers',
      'Ideal housewarming or host gift',
    ],
  },
  {
    id: 'marinara-case',
    name: 'Family Pantry Case — 6 Jars',
    subtitle: '6 × 24 oz glass jars',
    price: 62,
    compareAtPrice: 72,
    unit: '6 jars · Free shipping',
    description: 'Our best value for dedicated home cooks and holiday entertaining. Qualifies automatically for free U.S. ground shipping.',
    inStock: true,
    badge: 'Free Shipping',
    details: [
      'Saves $10 + unlocks free ground shipping',
      '12-month pantry shelf life unopened',
      'Free same-day pickup Tue–Sat from 4:00 PM',
    ],
  },
  {
    id: 'gift-card-50',
    name: 'Bella Bella Digital Gift Card — $50',
    subtitle: 'Delivered instantly by email',
    price: 50,
    unit: 'Redeemable for dine-in, bar & pickup',
    description: 'Treat friends, family, or colleagues to dinner, craft sangria, or pantry jars at our Midtown Tallahassee dining room.',
    inStock: true,
    isDigital: true,
    details: [
      'Never expires and carries no service fees',
      'Good for dining room, lounge bar, and jar purchases',
    ],
  },
];

export const CATERING_MENU_OPTIONS = [
  'Tomato & Basil Bruschetta',
  'Roasted Red Pepper Hummus & Pita',
  'Herb Cheese Stuffed Mushrooms',
  'Wild Mushroom Bruschetta',
  'Coconut Shrimp w/ Chili Garlic',
  'Hot Artichoke Spinach Dip',
  'Brie & Raspberry Phyllo Cups',
  'Prosciutto Wrapped Asparagus',
  'Bella Bella Signature Salad',
  'Tuscan Roasted Vegetable Salad',
  'Four-Cheese Baked Ziti',
  'Penne alla Vodka',
  'Chicken Piccata',
  'Classic Tiramisu Tray',
];

export const CATERING_PACKAGES = [
  {
    id: 'office',
    name: 'Office Luncheon',
    size: '10 – 40 guests',
    startingAt: '$18 / person',
    description:
      'Crisp salad bowls, warm Italian bread, choice of signature pasta or baked entrée, and set-up supplies delivered right on time.',
  },
  {
    id: 'rehearsal',
    name: 'Private Dining & Rehearsals',
    size: '20 – 60 guests',
    startingAt: '$32 / person',
    description:
      'Hosted inside our Midtown dining room or your home with passed bruschetta, stuffed mushrooms, two plated entrées, and dessert.',
  },
  {
    id: 'wedding',
    name: 'Weddings & Full-Service Galas',
    size: '50 – 200 guests',
    startingAt: 'Custom quote',
    description:
      'Coordinated directly with Amy Schwartz from tasting menu design through staffing, chafing setup, and bar guidance.',
  },
];

export const GUEST_NOTES = [
  {
    quote:
      'We held our daughter’s rehearsal dinner for 42 people here. Amy handled every detail from the bubble bread appetizers to the gluten-free pasta options without a single hitch.',
    author: 'Rachel Thompson',
    context: 'Midtown Resident · Rehearsal Dinner Guest',
  },
  {
    quote:
      'Our Friday habit for over twelve years: red sangria at the bar, a Bella Bella salad to split, and pappardelle marinara. Consistent scratch cooking every single night.',
    author: 'David Alvarez',
    context: 'Tallahassee Regular Since 2014',
  },
  {
    quote:
      'Having the exact 24 oz marinara jar in our pantry changed weeknight dinners. You can taste real whole tomatoes and fresh basil the second you twist off the lid.',
    author: 'Hannah Brooks',
    context: 'Pantry Trio Customer · Killearn Estates',
  },
];

export const STORY_MILESTONES = [
  {
    year: '2001',
    title: 'Doors Open in Midtown',
    body: 'Brother and sister Marc and Amy Schwartz open Bella Bella on East 5th Avenue with a small dining room, family recipes, and a promise to make sauces from scratch.',
  },
  {
    year: '2009',
    title: 'Full-Service Catering Grows',
    body: 'Local office lunches, FSU gatherings, and rehearsal dinners spark a dedicated catering arm led by Amy — now serving anywhere from 10 to 200 guests.',
  },
  {
    year: '2016',
    title: 'The Bar & Lounge Program',
    body: 'Craft cocktails, Italian wines, local Tallahassee beers, and house-steeped red and white sangria turn Bella Bella into a neighborhood gathering place.',
  },
  {
    year: '2026',
    title: '25 Years & Marinara by the Jar',
    body: 'Celebrating a quarter-century in Midtown Tallahassee, our signature tomato marinara is now bottled in shelf-stable 24 oz glass jars for home pantries.',
  },
];
