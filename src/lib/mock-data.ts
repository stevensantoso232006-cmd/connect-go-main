export const vehicles = [
  { id: "bike", name: "Bike", desc: "Fast & affordable", eta: 2, price: 12000, capacity: 1, emoji: "🛵" },
  { id: "car", name: "Car", desc: "Comfortable ride", eta: 4, price: 28000, capacity: 4, emoji: "🚗" },
  { id: "premium", name: "Premium", desc: "Luxury experience", eta: 6, price: 55000, capacity: 4, emoji: "🚙" },
  { id: "xl", name: "XL", desc: "Up to 6 people", eta: 7, price: 68000, capacity: 6, emoji: "🚐" },
  { id: "ev", name: "Electric", desc: "Eco-friendly · -0.4kg CO₂", eta: 5, price: 32000, capacity: 4, emoji: "⚡" },
];

export const savedPlaces = [
  { id: "1", name: "Home", address: "Jl. Sudirman No. 12, Jakarta", icon: "home" },
  { id: "2", name: "Office", address: "Menara BCA, Thamrin", icon: "briefcase" },
  { id: "3", name: "Campus", address: "Universitas Indonesia, Depok", icon: "graduation-cap" },
];

export const promotions = [
  { id: "p1", title: "50% OFF First Ride", code: "RIDE50", color: "from-indigo-500 to-purple-500" },
  { id: "p2", title: "Free Delivery Today", code: "FOOD0", color: "from-emerald-500 to-teal-500" },
  { id: "p3", title: "10% Cashback Wallet", code: "WALLET10", color: "from-amber-500 to-orange-500" },
];

export const nearbyDrivers = [
  { id: "d1", name: "Andi Pratama", rating: 4.9, trips: 2840, vehicle: "Honda PCX", plate: "B 1234 ABC", distance: 0.4, avatar: "👨🏻" },
  { id: "d2", name: "Siti Rahma", rating: 4.8, trips: 1920, vehicle: "Toyota Avanza", plate: "B 5678 XYZ", distance: 0.7, avatar: "👩🏻" },
  { id: "d3", name: "Budi Santoso", rating: 5.0, trips: 5120, vehicle: "Tesla Model 3", plate: "B 9999 EV", distance: 1.1, avatar: "🧑🏻" },
];

export const restaurants = [
  { id: "r1", name: "Sakura Ramen", cuisine: "Japanese", rating: 4.8, eta: "20-30 min", delivery: 8000, image: "🍜", tag: "Promo" },
  { id: "r2", name: "Burger Lab", cuisine: "American", rating: 4.7, eta: "15-25 min", delivery: 10000, image: "🍔", tag: "Trending" },
  { id: "r3", name: "Pizza Roma", cuisine: "Italian", rating: 4.9, eta: "25-35 min", delivery: 12000, image: "🍕", tag: "New" },
  { id: "r4", name: "Bowl & Co", cuisine: "Healthy", rating: 4.6, eta: "15-20 min", delivery: 6000, image: "🥗", tag: "Healthy" },
  { id: "r5", name: "Sushi Zen", cuisine: "Japanese", rating: 4.9, eta: "30-40 min", delivery: 15000, image: "🍣", tag: "Premium" },
  { id: "r6", name: "Taco Fiesta", cuisine: "Mexican", rating: 4.5, eta: "20-25 min", delivery: 9000, image: "🌮", tag: "Popular" },
];

export const groceryCategories = [
  { id: "g1", name: "Fruits", icon: "🍎", count: 84 },
  { id: "g2", name: "Vegetables", icon: "🥬", count: 62 },
  { id: "g3", name: "Dairy", icon: "🥛", count: 38 },
  { id: "g4", name: "Bakery", icon: "🥖", count: 24 },
  { id: "g5", name: "Meat", icon: "🥩", count: 41 },
  { id: "g6", name: "Drinks", icon: "🥤", count: 96 },
  { id: "g7", name: "Snacks", icon: "🍿", count: 120 },
  { id: "g8", name: "Frozen", icon: "🧊", count: 47 },
];

export const groceryProducts = [
  { id: "gp1", name: "Fresh Avocado", price: 18000, unit: "/pc", image: "🥑", category: "Fruits" },
  { id: "gp2", name: "Organic Eggs", price: 32000, unit: "/dozen", image: "🥚", category: "Dairy" },
  { id: "gp3", name: "Whole Milk 1L", price: 22000, unit: "/L", image: "🥛", category: "Dairy" },
  { id: "gp4", name: "Sourdough Bread", price: 35000, unit: "/loaf", image: "🍞", category: "Bakery" },
  { id: "gp5", name: "Banana", price: 12000, unit: "/kg", image: "🍌", category: "Fruits" },
  { id: "gp6", name: "Tomato", price: 15000, unit: "/kg", image: "🍅", category: "Vegetables" },
];

export const tripHistory = [
  { id: "t1", from: "Home", to: "Office", date: "Today, 08:32", fare: 28000, vehicle: "Car", status: "Completed", rating: 5 },
  { id: "t2", from: "Office", to: "Plaza Senayan", date: "Yesterday, 19:14", fare: 18000, vehicle: "Bike", status: "Completed", rating: 4 },
  { id: "t3", from: "Home", to: "Soekarno-Hatta Airport", date: "Mar 18, 05:20", fare: 165000, vehicle: "Premium", status: "Completed", rating: 5 },
  { id: "t4", from: "Campus", to: "Home", date: "Mar 16, 17:00", fare: 22000, vehicle: "Bike", status: "Cancelled", rating: 0 },
  { id: "t5", from: "Office", to: "Grand Indonesia", date: "Mar 14, 12:30", fare: 25000, vehicle: "Car", status: "Completed", rating: 5 },
];

export const transactions = [
  { id: "tx1", type: "ride", title: "Ride to Office", amount: -28000, date: "Today, 08:32" },
  { id: "tx2", type: "topup", title: "Top Up via Bank Transfer", amount: 500000, date: "Today, 07:00" },
  { id: "tx3", type: "food", title: "Sakura Ramen", amount: -85000, date: "Yesterday, 12:14" },
  { id: "tx4", type: "transfer", title: "Transfer to Siti", amount: -150000, date: "Yesterday, 09:00" },
  { id: "tx5", type: "cashback", title: "Cashback Reward", amount: 12000, date: "Mar 18" },
  { id: "tx6", type: "grocery", title: "Grocery Delivery", amount: -127000, date: "Mar 17" },
];

export const spendingChart = [
  { day: "Mon", amount: 45 },
  { day: "Tue", amount: 78 },
  { day: "Wed", amount: 32 },
  { day: "Thu", amount: 95 },
  { day: "Fri", amount: 120 },
  { day: "Sat", amount: 88 },
  { day: "Sun", amount: 54 },
];

export const notifications = [
  { id: "n1", type: "ride", title: "Driver arrived", message: "Andi is waiting at your pickup location", time: "2 min ago", unread: true },
  { id: "n2", type: "promo", title: "Weekend Special 🎉", message: "Get 30% off all rides this weekend", time: "1 hour ago", unread: true },
  { id: "n3", type: "payment", title: "Payment received", message: "Top up of Rp 500,000 successful", time: "3 hours ago", unread: false },
  { id: "n4", type: "system", title: "App updated", message: "Universal Ride 4.2 is now available", time: "Yesterday", unread: false },
];

export const earnings = [
  { day: "Mon", amount: 320000 },
  { day: "Tue", amount: 410000 },
  { day: "Wed", amount: 285000 },
  { day: "Thu", amount: 510000 },
  { day: "Fri", amount: 620000 },
  { day: "Sat", amount: 740000 },
  { day: "Sun", amount: 580000 },
];

export const adminMetrics = [
  { month: "Jan", users: 12400, drivers: 1800, revenue: 480 },
  { month: "Feb", users: 14200, drivers: 2100, revenue: 540 },
  { month: "Mar", users: 16800, drivers: 2480, revenue: 680 },
  { month: "Apr", users: 19500, drivers: 2900, revenue: 820 },
  { month: "May", users: 23100, drivers: 3400, revenue: 1010 },
  { month: "Jun", users: 27800, drivers: 4100, revenue: 1280 },
];

export const formatIDR = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
