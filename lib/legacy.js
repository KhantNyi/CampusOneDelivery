const STORAGE_KEYS = {
  cart: "cart",
  vendors: "allVendors",
  orders: "allOrders",
  currentOrderId: "currentOrderId",
  selectedVendor: "selectedVendor",
};

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readJson(key, fallback) {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  if (!isBrowser()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function emitCartUpdated() {
  if (!isBrowser()) return;
  window.dispatchEvent(new Event("cartUpdated"));
}

export function getCart() {
  return readJson(STORAGE_KEYS.cart, []);
}

export function saveCart(cart) {
  writeJson(STORAGE_KEYS.cart, cart);
  emitCartUpdated();
}

export function addToCart(name, price) {
  const cart = getCart();
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  saveCart(cart);
}

export function updateQty(name, change) {
  const cart = getCart();
  const index = cart.findIndex((item) => item.name === name);
  if (index > -1) {
    cart[index].qty = (cart[index].qty || 1) + change;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
  }
  saveCart(cart);
  return cart;
}

export function getAllVendors() {
  let vendors = readJson(STORAGE_KEYS.vendors, []);
  if (!vendors.length) {
    vendors = [
      { id: "v1", name: "Feel Abac", location: "AU Mall", active: true, rating: 4.8, totalOrders: 28 },
      { id: "v2", name: "Tai Yi", location: "AU Mall", active: true, rating: 4.5, totalOrders: 15 },
      { id: "v7", name: "Jippy House", location: "AU Mall", active: true, rating: 4.7, totalOrders: 32 },
      { id: "v8", name: "Mommy Kitchen", location: "AU Mall", active: true, rating: 4.3, totalOrders: 19 },
      { id: "v9", name: "Haji Restaurant", location: "AU Mall", active: true, rating: 4.6, totalOrders: 24 },
      { id: "v10", name: "Chicken Rice AU", location: "AU Mall", active: true, rating: 4.9, totalOrders: 67 },
      { id: "v11", name: "Yentafo Krueng Song", location: "AU Mall", active: true, rating: 4.4, totalOrders: 12 },
      { id: "v12", name: "Green Canteen", location: "AU Mall", active: true, rating: 4.8, totalOrders: 41 },
      { id: "v13", name: "Pizza Corner", location: "AU Mall", active: true, rating: 4.5, totalOrders: 53 },
      { id: "v14", name: "Fresh & Healthy", location: "AU Mall", active: true, rating: 4.7, totalOrders: 29 },
      { id: "v15", name: "Pasta House", location: "AU Mall", active: true, rating: 4.2, totalOrders: 18 },
      { id: "v3", name: "MK Suki", location: "AU Plaza", active: true, rating: 4.6, totalOrders: 22 },
      { id: "v4", name: "Yayoi", location: "AU Plaza", active: true, rating: 4.7, totalOrders: 12 },
      { id: "v6", name: "Starbucks", location: "AU Plaza", active: true, rating: 4.9, totalOrders: 54 },
      { id: "v16", name: "KFC", location: "AU Plaza", active: true, rating: 4.8, totalOrders: 120 },
      { id: "v17", name: "Pizza Company", location: "AU Plaza", active: true, rating: 4.6, totalOrders: 85 },
      { id: "v18", name: "Burger King", location: "AU Plaza", active: true, rating: 4.5, totalOrders: 62 },
      { id: "v19", name: "S&P", location: "AU Plaza", active: true, rating: 4.4, totalOrders: 44 },
      { id: "v20", name: "Dairy Queen", location: "AU Plaza", active: true, rating: 4.7, totalOrders: 93 },
      { id: "v21", name: "Sandwich Station", location: "AU Plaza", active: true, rating: 4.3, totalOrders: 31 },
      { id: "v22", name: "Taco Bell", location: "AU Plaza", active: true, rating: 4.6, totalOrders: 27 },
      { id: "v23", name: "Swensen's", location: "AU Plaza", active: true, rating: 4.8, totalOrders: 56 },
      { id: "v24", name: "Auntie Anne's", location: "AU Plaza", active: true, rating: 4.7, totalOrders: 39 },
      { id: "v5", name: "BookStore", location: "Bookstore", active: true, rating: 4.9, totalOrders: 45 },
    ];
    writeJson(STORAGE_KEYS.vendors, vendors);
  }
  return vendors;
}

export function addVendor(name, location) {
  const vendors = getAllVendors();
  const newVendor = {
    id: "v" + Date.now(),
    name,
    location,
    active: true,
    rating: 5.0,
    totalOrders: 0,
  };
  vendors.push(newVendor);
  writeJson(STORAGE_KEYS.vendors, vendors);
  return newVendor;
}

export function updateVendor(id, name, location) {
  const vendors = getAllVendors();
  const vendor = vendors.find((v) => v.id === id);
  if (vendor) {
    vendor.name = name;
    vendor.location = location;
    writeJson(STORAGE_KEYS.vendors, vendors);
  }
}

export function toggleVendorStatus(id) {
  const vendors = getAllVendors();
  const vendor = vendors.find((v) => v.id === id);
  if (vendor) {
    vendor.active = !vendor.active;
    writeJson(STORAGE_KEYS.vendors, vendors);
  }
}

export function removeVendor(id) {
  const vendors = getAllVendors().filter((v) => v.id !== id);
  writeJson(STORAGE_KEYS.vendors, vendors);
}

export function getAllOrders() {
  return readJson(STORAGE_KEYS.orders, []);
}

export function updateOrderStatus(orderId, newStatus) {
  const orders = getAllOrders();
  const order = orders.find((o) => o.id === orderId);
  if (order) {
    order.status = newStatus;
    writeJson(STORAGE_KEYS.orders, orders);
    return true;
  }
  return false;
}

export function getSelectedVendor() {
  if (!isBrowser()) return "Feel Abac";
  return window.localStorage.getItem(STORAGE_KEYS.selectedVendor) || "Feel Abac";
}

export function setSelectedVendor(name) {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEYS.selectedVendor, name);
}

export function getCurrentOrderId() {
  if (!isBrowser()) return null;
  return window.localStorage.getItem(STORAGE_KEYS.currentOrderId);
}

export function createOrderFromCart() {
  const cart = getCart();
  if (!cart.length) return null;

  const orders = getAllOrders();
  const selectedVendor = getSelectedVendor();

  const newOrder = {
    id: "DB" + Math.random().toString(36).slice(2, 8).toUpperCase(),
    vendor: selectedVendor,
    items: cart,
    total: cart.reduce((acc, item) => acc + item.price * (item.qty || 1), 0) + 5,
    time: new Date().toLocaleTimeString(),
    date: new Date().toLocaleDateString(),
    status: "pending",
    customer: "Customer",
  };

  orders.push(newOrder);
  writeJson(STORAGE_KEYS.orders, orders);

  if (isBrowser()) {
    window.localStorage.setItem(STORAGE_KEYS.currentOrderId, newOrder.id);
    window.localStorage.removeItem(STORAGE_KEYS.cart);
  }

  emitCartUpdated();
  return newOrder;
}

export const MENU_CATEGORIES = {
  Thai: [
    { name: "Pad Thai", price: 70, img: "/img/pad-thai.jpg" },
    { name: "Green Curry", price: 85 },
    { name: "Tom Yum Kung", price: 120, img: "/img/Tom_yam_kung_maenam.jpg" },
    { name: "Krapow Moo", price: 65, img: "/img/Kra-poo-moo.jpg" },
    { name: "Mango Sticky Rice", price: 90, img: "/img/mang_sticky_rice.jpg" },
    { name: "Fried Rice", price: 60 },
    { name: "Papaya Salad", price: 55 },
    { name: "Tom Kha Gai", price: 95, img: "/img/Tom_Gha_kai.jpg" },
    { name: "Massaman Curry", price: 110, img: "/img/Thai-Massaman-Curry-Featured.jpg" },
    { name: "Thai Omlette", price: 45, img: "/img/Thai_omemlte.jpg" },
    { name: "Stir-fried Mixed Veg", price: 75 },
    { name: "Sticky Rice", price: 15 },
  ],
  FastFood: [
    { name: "Classic Burger", price: 120, img: "/img/burger_king.jpg" },
    { name: "French Fries", price: 55 },
    { name: "Chicken Nuggets", price: 80 },
    { name: "Cheese Pizza", price: 220 },
    { name: "Fried Chicken (2pcs)", price: 99, img: "/img/KFC.jpg" },
    { name: "BBQ Wings (6pcs)", price: 145, img: "/img/KFC.jpg" },
    { name: "Hot Dog Deluxe", price: 85 },
    { name: "Onion Rings", price: 65 },
    { name: "Pepperoni Pizza", price: 280 },
    { name: "Double Cheeseburger", price: 185, img: "/img/burger_king.jpg" },
    { name: "Soft Serve Ice Cream", price: 29 },
  ],
  Drinks: [
    { name: "Thai Milk Tea", price: 45 },
    { name: "Iced Americano", price: 55 },
    { name: "Green Tea Latte", price: 60 },
    { name: "Iced Lemon Tea", price: 40 },
    { name: "Mineral Water", price: 15 },
    { name: "Matcha Latte", price: 75 },
    { name: "Caramel Macchiato", price: 85 },
    { name: "Peach Tea", price: 55 },
    { name: "Coke / Sprite", price: 25 },
    { name: "Fresh Orange Juice", price: 65 },
    { name: "Iced Chocolate", price: 70 },
    { name: "Blueberry Pancakes", price: 145, img: "/img/Blueberry-Pancakes.jpg" },
  ],
  Asian: [
    { name: "Shan Noodle", price: 65, img: "/img/shan_noodles.jpg" },
    { name: "Burmese Curry", price: 70, img: "/img/burmese-curry.jpg" },
    { name: "Tea Leaf Salad", price: 60, img: "/img/tea_leaf-salad.jpg" },
    { name: "Yentafo Noodle", price: 65, img: "/img/Yen_Ta_Fao_noodle.jpg" },
    { name: "Dim Sum Set", price: 110, img: "/img/dim_sum.jpg" },
    { name: "Gyoza (5pcs)", price: 85, img: "/img/dim_sum.jpg" },
    { name: "Miso Soup", price: 45, img: "/img/soup.jpg" },
    { name: "Kimchi Side", price: 35, img: "/img/kimchi.jpg" },
    { name: "Yakisoba", price: 110 },
    { name: "Pork Bao Buns", price: 95, img: "/img/dim_sum.jpg" },
    { name: "Tempura Prawns", price: 150 },
  ],
  Premium: [
    { name: "Regular Suki Set", price: 450 },
    { name: "Roasted Duck (Small)", price: 185 },
    { name: "Premium Beef Platter", price: 650, img: "/img/premium_beef.jpg" },
    { name: "Hakata Ramen", price: 195, img: "/img/soup.jpg" },
    { name: "Salmon Sashimi (5pcs)", price: 280, img: "/img/salmon.jpg" },
    { name: "Wagyu Steak 200g", price: 1200, img: "/img/premium_beef.jpg" },
    { name: "Lobster Bisque", price: 350, img: "/img/soup.jpg" },
    { name: "Truffle Pasta", price: 450 },
    { name: "Grilled Sea Bass", price: 580, img: "/img/salmon.jpg" },
  ],
  Stationery: [
    { name: "College Notebook", price: 25, img: "/img/notbook.jpg" },
    { name: "Premium Journal", price: 85, img: "/img/notbook.jpg" },
    { name: "Black Pen Set (5pcs)", price: 45, img: "/img/pen_set.jpg" },
    { name: "Gel Pen Collection", price: 95, img: "/img/pen_set.jpg" },
    { name: "Organizer Folder", price: 30, img: "/img/Folder.jpg" },
    { name: "Business File", price: 45, img: "/img/Folder.jpg" },
    { name: "Math Textbook", price: 250, img: "/img/Textbook.jpg" },
    { name: "Science Textbook", price: 280, img: "/img/Textbook.jpg" },
    { name: "English Literature", price: 220, img: "/img/Textbook.jpg" },
    { name: "Scientific Calculator", price: 550, img: "/img/scientific_calculator.jpg" },
    { name: "Engineering Calculator", price: 850, img: "/img/scientific_calculator.jpg" },
    { name: "Drawing Sketchbook", price: 120, img: "/img/drawing-book.jpg" },
    { name: "Professional Pencil", price: 35, img: "/img/mechanical_pencil.jpg" },
    { name: "A4 Paper Rim (White)", price: 110, img: "/img/A4-PAPER-RIM.jpg" },
    { name: "Highlighter Neon Set", price: 85, img: "/img/HIGHLIGHTER_set.jpg" },
    { name: "Correction Tape (Eco)", price: 40, img: "/img/correction_tape.jpg" },
    { name: "Sticky Notes (Multi)", price: 20, img: "/img/sticky_notes.jpg" },
    { name: "Large Backpack", price: 850, img: "/img/backpack.jpg" },
    { name: "Laptop bag", price: 650, img: "/img/backpack.jpg" },
  ],
};

export function getMenuForVendor(vendorName) {
  const name = (vendorName || "").toLowerCase();
  if (name.includes("mk") || name.includes("yayoi")) return MENU_CATEGORIES.Premium;
  if (name.includes("coffee") || name.includes("starbucks") || name.includes("tea")) return MENU_CATEGORIES.Drinks;
  if (name.includes("pizza") || name.includes("burger") || name.includes("kfc") || name.includes("king")) return MENU_CATEGORIES.FastFood;
  if (name.includes("abac") || name.includes("tai yi") || name.includes("kitchen") || name.includes("haji")) return MENU_CATEGORIES.Asian;
  if (name.includes("bookstore")) return MENU_CATEGORIES.Stationery;
  return MENU_CATEGORIES.Thai;
}