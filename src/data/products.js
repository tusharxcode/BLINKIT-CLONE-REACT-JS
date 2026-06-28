// Product data extracted from the original Blinkit clone HTML.
// Each product references an image imported in src/assets/images.
//
// `categoryId` ties together: category tiles (CategoryGrid), footer links
// (Footer), and product sections (ProductSection) so clicking any of them
// can route to /category/:categoryId and show the right products.

export const orderBannerItems = [
  { id: "pharmacy", image: "pharmacy-web.avif", categoryId: "pharma-wellness" },
  { id: "petcare", image: "pet-care-web.avif", categoryId: "pet-care" },
  { id: "babycare", image: "babycare-web.avif", categoryId: "baby-care" },
  { id: "watch", image: "watch.avif", categoryId: "fashion-accessories" },
  { id: "staples", image: "staples-web.jpg", categoryId: "atta-rice-dal" },
];

export const categoryRowOne = [
  { id: "paancorner", label: "Paan Corner", image: "paan-corner-web.avif", categoryId: "paan-corner" },
  { id: "slicepromo", label: "Offers", image: "slice-promo.avif", categoryId: "vegetables-fruits" },
  { id: "fruits", label: "Vegetables & Fruits", image: "fruits.avif", categoryId: "vegetables-fruits" },
  { id: "colddrinks", label: "Cold Drinks & Juices", image: "cold-drinks.avif", categoryId: "cold-drinks-juices" },
  { id: "snacks", label: "Munchies", image: "snacks.avif", categoryId: "munchies" },
  { id: "breakfeast", label: "Dairy & Breakfast", image: "breakfeast.avif", categoryId: "dairy-breakfast" },
  { id: "sweet", label: "Sweet Tooth", image: "sweet.avif", categoryId: "sweet-tooth" },
  { id: "bakery", label: "Bakery & Biscuits", image: "bakery.avif", categoryId: "bakery-biscuits" },
  { id: "teacoffee", label: "Tea, Coffee & Health Drinks", image: "tea-coffee.avif", categoryId: "tea-coffee-health-drinks" },
  { id: "attarice", label: "Atta, Rice & Dal", image: "atta-rice.avif", categoryId: "atta-rice-dal" },
];

export const categoryRowTwo = [
  { id: "mashala", label: "Dry Fruits, Mashala & Oil", image: "mashala.avif", categoryId: "dry-fruits-mashala-oil" },
  { id: "sauces", label: "Sauces & Spreads", image: "sauces.avif", categoryId: "sauces-spreads" },
  { id: "chicken", label: "Chicken, Meat & Fish", image: "chicken.avif", categoryId: "chicken-meat-fish" },
  { id: "organic", label: "Organic & Premium", image: "organic.avif", categoryId: "organic-premium" },
  { id: "babycareitem", label: "Baby Care", image: "baby-care.avif", categoryId: "baby-care" },
  { id: "pharma", label: "Pharma & Wellness", image: "pharma.avif", categoryId: "pharma-wellness" },
  { id: "cleaning", label: "Cleaning Essentials", image: "cleaningg.avif", categoryId: "cleaning-essentials" },
  { id: "home", label: "Home & Office", image: "home.avif", categoryId: "home-office" },
  { id: "personalcare", label: "Personal Care", image: "personal-care.avif", categoryId: "personal-care" },
  { id: "petcareitem", label: "Pet Care", image: "pet-care.avif", categoryId: "pet-care" },
];

export const productSections = [
  {
    id: "dairy-bread-eggs",
    title: "Dairy, Bread & Eggs",
    categoryId: "dairy-breakfast",
    products: [
      {
        id: "dbe-1",
        name: "Amul Gold Full Cream Fresh Milk",
        brand: "Amul",
        quantity: "500 ml",
        price: 34,
        image: "amul-milk.avif",
        deliveryTime: "8 min",
        categoryId: "dairy-breakfast",
        description:
          "Rich and creamy full cream milk, pasteurized and packed fresh daily. A good source of protein and calcium, ideal for drinking, tea, coffee, or cooking.",
      },
      {
        id: "dbe-2",
        name: "Amul Masti Pouch Curd",
        brand: "Amul",
        quantity: "400 g",
        price: 34,
        image: "curd.avif",
        deliveryTime: "8 min",
        categoryId: "dairy-breakfast",
        description:
          "Thick, fresh curd made from pure, pasteurized milk. Set using traditional methods for a smooth, creamy texture - great with meals or for making raita and lassi.",
      },
      {
        id: "dbe-3",
        name: "Amul Taaza Toned Fresh Milk",
        brand: "Amul",
        quantity: "500 ml",
        price: 34,
        image: "toned-milk.avif",
        deliveryTime: "8 min",
        categoryId: "dairy-breakfast",
        description:
          "Lighter than full cream milk, toned milk offers a balanced taste with reduced fat content. Pasteurized and homogenized for everyday drinking and cooking needs.",
      },
      {
        id: "dbe-4",
        name: "Good Morning Malai Milk Bread",
        brand: "Good Morning",
        quantity: "500 ml",
        price: 34,
        image: "milk-bread.avif",
        deliveryTime: "8 min",
        categoryId: "dairy-breakfast",
        description:
          "Soft, fluffy bread enriched with malai (milk cream) for an extra-soft texture and mild sweetness. Perfect for sandwiches, toast, or breakfast.",
      },
      {
        id: "dbe-5",
        name: "Amul Salted Butter",
        brand: "Amul",
        quantity: "100 g",
        price: 34,
        image: "butter.avif",
        deliveryTime: "8 min",
        categoryId: "dairy-breakfast",
        description:
          "Made from fresh cream with a touch of salt for rich, classic flavour. Great for spreading on toast, cooking, or baking.",
      },
      {
        id: "dbe-6",
        name: "Amul Cow Fresh Milk",
        brand: "Amul",
        quantity: "500 ml",
        price: 34,
        image: "cow-milk.avif",
        deliveryTime: "8 min",
        categoryId: "dairy-breakfast",
        description:
          "Pure cow milk that's easy to digest and naturally lower in fat than buffalo milk. Pasteurized for safety, ideal for kids and everyday use.",
      },
    ],
  },
  {
    id: "snacks-munchies",
    title: "Snacks & Munchies",
    categoryId: "munchies",
    products: [
      {
        id: "sm-1",
        name: "Kab's Jackpot Cheese Balls",
        brand: "Kab's",
        quantity: "60 g",
        price: 34,
        image: "cheese-balls.avif",
        deliveryTime: "8 min",
        categoryId: "munchies",
        description:
          "Crunchy, puffed cheese balls bursting with cheesy flavour in every bite. A light, crispy snack perfect for munching anytime.",
      },
      {
        id: "sm-2",
        name: "Orion Korean Kimchi K Snacks Onion Rings",
        brand: "Orion",
        quantity: "70 g",
        price: 34,
        image: "onion-rings.avif",
        deliveryTime: "8 min",
        categoryId: "munchies",
        description:
          "Crispy onion-flavoured rings with a tangy Korean kimchi twist. A bold, savoury snack that's crunchy from edge to edge.",
      },
      {
        id: "sm-3",
        name: "Protein Chef Baked Bikaneri Bhujia Sev...",
        brand: "Protein Chef",
        quantity: "80 g",
        price: 34,
        image: "protein-chef.avif",
        deliveryTime: "8 min",
        categoryId: "munchies",
        description:
          "Baked, not fried - a healthier take on the classic Bikaneri bhujia sev with extra protein and the same spicy, crunchy taste.",
      },
      {
        id: "sm-4",
        name: "Orion Turtle Mexican Lime Corn Chips",
        brand: "Orion",
        quantity: "115 g",
        price: 34,
        image: "corn-chips.avif",
        deliveryTime: "8 min",
        categoryId: "munchies",
        description:
          "Crunchy corn chips with a zesty Mexican lime seasoning. Tangy, light, and perfectly snackable straight from the pack.",
      },
      {
        id: "sm-5",
        name: "Jacker Barbeque Potato Crisps",
        brand: "Jacker",
        quantity: "100 g",
        price: 34,
        image: "potato-chips.avif",
        deliveryTime: "8 min",
        categoryId: "munchies",
        description:
          "Thin, crispy potato crisps coated in smoky barbeque seasoning. A satisfying crunch with bold, savoury flavour in every chip.",
      },
      {
        id: "sm-6",
        name: "Kettle Studio Potato Chips - Himalyan Pink...",
        brand: "Kettle Studio",
        quantity: "113 g",
        price: 34,
        image: "kettle-chips.avif",
        deliveryTime: "8 min",
        categoryId: "munchies",
        description:
          "Slow kettle-cooked potato chips with a thicker, crunchier bite, seasoned with Himalayan pink salt for a clean, savoury taste.",
      },
    ],
  },
];

// Flat list of every product, useful for category pages that need to
// search across all sections rather than one section at a time.
export const allProducts = productSections.flatMap((section) => section.products);

export function getProductById(productId) {
  return allProducts.find((p) => p.id === productId);
}

export function getRelatedProducts(product, limit = 4) {
  return allProducts
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, limit);
}

// Human-readable label for every categoryId, used as the page heading
// on /category/:categoryId when there's no exact ProductSection match.
export const categoryLabels = {
  "vegetables-fruits": "Vegetables & Fruits",
  "cold-drinks-juices": "Cold Drinks & Juices",
  "bakery-biscuits": "Bakery & Biscuits",
  "dry-fruits-mashala-oil": "Dry Fruits, Mashala & Oil",
  "paan-corner": "Paan Corner",
  "pharma-wellness": "Pharma & Wellness",
  "ice-cream-frozen-desserts": "Ice Cream & Frozen Desserts",
  "beauty-cosmetics": "Beauty & Cosmetics",
  "stationary-needs": "Stationary Needs",
  "print-store": "Print Store",
  "dairy-breakfast": "Dairy & Breakfast",
  "instant-frozen-food": "Instant & Frozen Food",
  "sweet-tooth": "Sweet Tooth",
  "sauces-spreads": "Sauces & Spreads",
  "organic-premium": "Organic & Premium",
  "cleaning-essentials": "Cleaning Essentials",
  "personal-care": "Personal Care",
  "fashion-accessories": "Fashion & Accessories",
  books: "Books",
  "e-gift-cards": "E-Gift Cards",
  munchies: "Munchies",
  "tea-coffee-health-drinks": "Tea, Coffee & Health Drinks",
  "atta-rice-dal": "Atta, Rice & Dal",
  "chicken-meat-fish": "Chicken, Meat & Fish",
  "baby-care": "Baby Care",
  "home-office": "Home & Office",
  "pet-care": "Pet Care",
  "electronics-electricals": "Electronics & Electricals",
  "toys-games": "Toys & Games",
};

export const footerLinks = {
  useful: [
    ["About", "Careers", "Blog", "Press", "Lead", "Value"],
    ["Privacy", "Terms", "FAQs", "Security", "Mobile", "Contact"],
    ["Partner", "Franchise", "Seller", "Warehouse", "Deliver", "Resources"],
  ],
  categories: [
    [
      { label: "Vegetables & Fruits", categoryId: "vegetables-fruits" },
      { label: "Cold Drinks & Juices", categoryId: "cold-drinks-juices" },
      { label: "Bakery & Biscuits", categoryId: "bakery-biscuits" },
      { label: "Dry Fruits, Mashala & Oil", categoryId: "dry-fruits-mashala-oil" },
      { label: "Paan Corner", categoryId: "paan-corner" },
      { label: "Pharma & Wellness", categoryId: "pharma-wellness" },
      { label: "Ice Cream & Frozen Desserts", categoryId: "ice-cream-frozen-desserts" },
      { label: "Beauty & Cosmetics", categoryId: "beauty-cosmetics" },
      { label: "Stationary Needs", categoryId: "stationary-needs" },
      { label: "Print Store", categoryId: "print-store" },
    ],
    [
      { label: "Dairy & Breakfast", categoryId: "dairy-breakfast" },
      { label: "Instant & Frozen Food", categoryId: "instant-frozen-food" },
      { label: "Sweet Tooth", categoryId: "sweet-tooth" },
      { label: "Sauces & Spreads", categoryId: "sauces-spreads" },
      { label: "Organic & Premium", categoryId: "organic-premium" },
      { label: "Cleaning Essentials", categoryId: "cleaning-essentials" },
      { label: "Personal Care", categoryId: "personal-care" },
      { label: "Fashion & Accessories", categoryId: "fashion-accessories" },
      { label: "Books", categoryId: "books" },
      { label: "E-Gift Cards", categoryId: "e-gift-cards" },
    ],
    [
      { label: "Munchies", categoryId: "munchies" },
      { label: "Tea, Coffee & Health Drinks", categoryId: "tea-coffee-health-drinks" },
      { label: "Atta, Rice & Dal", categoryId: "atta-rice-dal" },
      { label: "Chicken, Meat & Fish", categoryId: "chicken-meat-fish" },
      { label: "Baby Care", categoryId: "baby-care" },
      { label: "Home & Office", categoryId: "home-office" },
      { label: "Pet Care", categoryId: "pet-care" },
      { label: "Electronics & Electricals", categoryId: "electronics-electricals" },
      { label: "Toys & Games", categoryId: "toys-games" },
    ],
  ],
};
