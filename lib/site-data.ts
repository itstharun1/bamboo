export const navigation = [
  { label: "Story", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" }
] as const;

export const heroBadges = [
  "Nature-led luxury",
  "Comfort dining",
  "Family gatherings"
] as const;

export const heroStats = [
  { value: "12 PM - 11 PM", label: "Open every day" },
  { value: "Rs. 200 - Rs. 400", label: "Per person" },
  { value: "4.7 vibe", label: "Loved for comfort" }
] as const;

export const floatingLeaves = [
  { top: "16%", left: "6%", size: 48, delay: 0, duration: 11 },
  { top: "20%", left: "85%", size: 56, delay: 0.8, duration: 13 },
  { top: "64%", left: "8%", size: 38, delay: 1.4, duration: 10 },
  { top: "72%", left: "88%", size: 46, delay: 2.1, duration: 14 },
  { top: "82%", left: "32%", size: 28, delay: 1.1, duration: 9 }
] as const;

export const menuCategories = [
  "All",
  "Juice & Milkshake",
  "Ice Cream",
  "Veg Starters & Curry",
  "Evening Combos"
] as const;

export type MenuCategory = (typeof menuCategories)[number];

export const menuItems = [
  {
    name: "Butter Milk",
    price: "Rs. 25",
    category: "Juice & Milkshake",
    description: "Chilled, spiced, and balanced for warm afternoons.",
    badge: "Refreshing"
  },
  {
    name: "Lime Soda",
    price: "Rs. 30",
    category: "Juice & Milkshake",
    description: "Sparkling citrus lift with a crisp bamboo-garden finish.",
    badge: "Classic"
  },
  {
    name: "Cold Coffee Shake",
    price: "Rs. 90",
    category: "Juice & Milkshake",
    description: "Smooth espresso cream with a velvety, dessert-style body.",
    badge: "Signature"
  },
  {
    name: "Tender Coconut Sundae",
    price: "Rs. 110",
    category: "Ice Cream",
    description: "Soft coconut cream layered with roasted nuts and caramel.",
    badge: "Chef pick"
  },
  {
    name: "Belgian Chocolate Scoop",
    price: "Rs. 95",
    category: "Ice Cream",
    description: "Deep cocoa richness with a polished bittersweet finish.",
    badge: "Indulgent"
  },
  {
    name: "Paneer 65",
    price: "Rs. 150",
    category: "Veg Starters & Curry",
    description: "Crisp paneer bites, smoky spice, and vivid herb perfume.",
    badge: "Popular"
  },
  {
    name: "Gobi Manchurian",
    price: "Rs. 160",
    category: "Veg Starters & Curry",
    description: "Golden florets glazed in a glossy, pepper-forward sauce.",
    badge: "Hot seller"
  },
  {
    name: "Veg Kadai Curry",
    price: "Rs. 170",
    category: "Veg Starters & Curry",
    description: "Slow-cooked comfort curry with charred capsicum depth.",
    badge: "Comfort"
  },
  {
    name: "Butter Chicken Combo",
    price: "Rs. 140",
    category: "Evening Combos",
    description: "Creamy butter chicken paired for a satisfying evening plate.",
    badge: "Combo"
  },
  {
    name: "Paneer Roll Combo",
    price: "Rs. 120",
    category: "Evening Combos",
    description: "Soft wrap, lively chutneys, and a snack-hour finish.",
    badge: "Fast favorite"
  }
] as const;

export const services = [
  {
    title: "Dine-in",
    description: "Relaxed seating, warm light, and a polished nature-inspired setting.",
    icon: "dine"
  },
  {
    title: "Takeaway",
    description: "Quick, neatly packed orders for effortless pickup on busy evenings.",
    icon: "bag"
  },
  {
    title: "Delivery",
    description: "Comfort food sent out with dependable timing and fresh presentation.",
    icon: "delivery"
  },
  {
    title: "No-contact delivery",
    description: "Safe handoff flow for guests who want convenience without interruption.",
    icon: "leaf"
  }
] as const;

export const restaurantInfo = [
  {
    label: "Price",
    value: "Rs. 200 - Rs. 400 per person",
    detail: "Balanced for everyday indulgence."
  },
  {
    label: "Timings",
    value: "12 PM - 11 PM",
    detail: "Open all seven days."
  },
  {
    label: "Phone",
    value: "+91 81909 09555",
    detail: "Reservations and quick enquiries."
  },
  {
    label: "Location",
    value: "Keeranatham, Coimbatore",
    detail: "Easy access with street parking."
  }
] as const;

export const experienceHighlights = [
  {
    title: "Casual Atmosphere",
    description: "Warm textures, quiet lighting, and an easy rhythm for slow meals.",
    icon: "spark"
  },
  {
    title: "Good for Groups",
    description: "Spacious enough for celebrations, team lunches, and evening meetups.",
    icon: "group"
  },
  {
    title: "Family Friendly",
    description: "Comfort-forward menu choices and an inviting, low-pressure setting.",
    icon: "family"
  },
  {
    title: "Free Street Parking",
    description: "Arrive without hassle and settle in without the city rush.",
    icon: "parking"
  }
] as const;

export const galleryItems = [
  {
    title: "Golden hour dining hall",
    subtitle: "Sunlit bamboo textures and layered ambience",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    span: "tall"
  },
  {
    title: "Signature table spread",
    subtitle: "Comfort plates styled for family sharing",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    span: "wide"
  },
  {
    title: "Freshly plated starters",
    subtitle: "Crisp finishes, vivid greens, soft highlights",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    span: "standard"
  },
  {
    title: "Private corner seating",
    subtitle: "Serene layout for conversations and celebrations",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    span: "tall"
  },
  {
    title: "Dessert and beverage ritual",
    subtitle: "A softer ending with layered textures and glow",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
    span: "standard"
  },
  {
    title: "Evening service energy",
    subtitle: "Comfort, color, and a gentle premium mood",
    image:
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=1200&q=80",
    span: "wide"
  }
] as const;
