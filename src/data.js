export const BUSINESS = {
  name: "Papitos Mexican Grill",
  phone: "(501) 982-0611",
  phoneHref: "tel:+15019820611",
  address: "1700 John Harden Dr, Jacksonville, AR 72076",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Papitos+Mexican+Grill+1700+John+Harden+Dr+Jacksonville+AR+72076",
  map:
    "https://www.google.com/maps?q=Papitos+Mexican+Grill,+1700+John+Harden+Dr,+Jacksonville,+AR+72076&output=embed",
  reviews:
    "https://www.google.com/search?q=Papitos+Mexican+Grill+Jacksonville+AR+reviews",
  facebook: "https://www.facebook.com/PapitosMexicanGrill",
};

// Update this single array whenever restaurant hours change.
export const HOURS = [
  { day: "Sunday", open: "11:00 AM", close: "10:00 PM" },
  { day: "Monday", open: "11:00 AM", close: "10:00 PM" },
  { day: "Tuesday", open: "11:00 AM", close: "10:00 PM" },
  { day: "Wednesday", open: "11:00 AM", close: "10:00 PM" },
  { day: "Thursday", open: "11:00 AM", close: "10:00 PM" },
  { day: "Friday", open: "11:00 AM", close: "10:30 PM" },
  { day: "Saturday", open: "11:00 AM", close: "10:30 PM" },
];

export const PHOTO = {
  enchiladas:
    "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?auto=format&fit=crop&w=1800&q=88",
  tacos:
    "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=1400&q=85",
  tacosLime:
    "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1400&q=85",
  tacosPlate:
    "https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=1400&q=85",
  steakTacos:
    "https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?auto=format&fit=crop&w=1400&q=85",
  shrimpTacos:
    "https://images.unsplash.com/photo-1611250188496-e966043a0629?auto=format&fit=crop&w=1400&q=85",
  quesadilla:
    "https://images.unsplash.com/photo-1618040996337-56904b7850b9?auto=format&fit=crop&w=1400&q=85",
  burrito:
    "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=1400&q=85",
  nachos:
    "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=1400&q=85",
  flautas:
    "https://images.pexels.com/photos/8448323/pexels-photo-8448323.jpeg?auto=compress&cs=tinysrgb&w=1400",
  streetPlate:
    "https://images.pexels.com/photos/2092507/pexels-photo-2092507.jpeg?auto=compress&cs=tinysrgb&w=1400",
  cocktail:
    "https://images.pexels.com/photos/4958641/pexels-photo-4958641.jpeg?auto=compress&cs=tinysrgb&w=1200",
  interior:
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=85",
  dining:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85",
};

export const FAVORITES = [
  {
    name: "Enchiladas Mexicanas",
    description: "Rolled tortillas baked under melted cheese and house sauce.",
    image: PHOTO.enchiladas,
    price: "$15.40",
  },
  {
    name: "Ranchero Special",
    description: "A Papitos favorite, served over Spanish rice with cheese sauce.",
    image: PHOTO.steakTacos,
    price: "$16.50",
  },
  {
    name: "Street Tacos",
    description: "Three tacos with onion, cilantro, lime, salsa, rice, and beans.",
    image: PHOTO.tacos,
    price: "$15.40",
  },
  {
    name: "Burrito California",
    description: "A loaded burrito and the #1 most liked plate on the menu.",
    image: PHOTO.burrito,
    price: "$17.60",
  },
  {
    name: "Nachos Papito's",
    description: "Crispy chips piled high with Papitos toppings.",
    image: PHOTO.nachos,
    price: "$16.50",
  },
  {
    name: "Chimichanga",
    description: "Golden, crispy, and made for sharing—or not.",
    image: PHOTO.flautas,
    price: "$14.30",
  },
];

export const FEATURED_MENU = [
  { name: "Ranchero Special", price: "$16.50", image: PHOTO.steakTacos },
  { name: "Ranchero Chihuahua", price: "$18.70", badge: "#2 Most liked", image: PHOTO.quesadilla },
  { name: "Ranchero Jalisco", price: "$17.60", image: PHOTO.streetPlate },
  { name: "Burrito California", price: "$17.60", badge: "#1 Most liked", image: PHOTO.burrito },
  { name: "Cheese Dip", price: "$7.70", image: PHOTO.nachos },
  { name: "Nachos", price: "$11.00", image: PHOTO.nachos },
  { name: "Burrito Papito's", price: "$15.40", badge: "#3 Most liked", image: PHOTO.burrito },
  { name: "Chimichanga", price: "$14.30", image: PHOTO.flautas },
  { name: "Special Dinner", price: "$19.80", image: PHOTO.tacosPlate },
  { name: "Carnitas", price: "$17.60", image: PHOTO.tacos },
  { name: "Papito's Sampler", price: "$16.50", image: PHOTO.streetPlate },
  { name: "Burrito Loco", price: "$16.50", image: PHOTO.burrito },
  { name: "Ranchero Seafood", price: "$18.70", image: PHOTO.shrimpTacos },
  { name: "Steak Papito's", price: "$25.30", image: PHOTO.steakTacos },
  { name: "Nachos Papito's", price: "$16.50", image: PHOTO.nachos },
  { name: "Enchiladas Mexicanas", price: "$15.40", image: PHOTO.enchiladas },
  { name: "Bean Dip", price: "$8.80", image: PHOTO.nachos },
];

const foodNotice =
  "Consuming raw or under-cooked meats, poultry, seafood, shellfish, or eggs may increase your risk of food borne illness.";

// Add or edit items inside each category below to update the published menu.
export const MENU_CATEGORIES = [
  {
    name: "Appetizers",
    description: foodNotice,
    items: [
      { name: "Cheese Dip", price: "$7.70" },
      { name: "Bean Dip", price: "$8.80" },
      { name: "Nachos", price: "$11.00" },
      { name: "Nachos Papito's", price: "$16.50" },
      { name: "Papito's Sampler", price: "$16.50" },
    ],
  },
  {
    name: "Soups & Salads",
    description: foodNotice,
    items: [
      { name: "Taco Salad", price: "$12.10" },
      { name: "Chicken Tortilla Soup", price: "$8.80" },
      { name: "House Salad", price: "$7.70" },
    ],
  },
  {
    name: "Vegetarian Combination",
    description: foodNotice,
    items: [
      { name: "Cheese Enchilada Combination", price: "$14.30" },
      { name: "Bean Burrito Combination", price: "$13.20" },
      { name: "Vegetarian Quesadilla", price: "$12.10" },
    ],
  },
  {
    name: "Ranchero",
    description:
      "All rancheros served on a bed of Spanish rice, sautéed bell pepper, onion, tomato, and topped with a special cheese sauce.",
    items: [
      { name: "Ranchero Jalisco", price: "$17.60" },
      { name: "Ranchero Chihuahua", price: "$18.70", badge: "#2 Most liked" },
      { name: "Ranchero Special", price: "$16.50" },
      { name: "Ranchero Seafood", price: "$18.70" },
    ],
  },
  {
    name: "Street Tacos",
    description:
      "Three corn or flour tacos with fresh onion, cilantro, lime, and green or red spicy salsa. Rice and beans included.",
    items: [
      { name: "Asada Street Tacos", price: "$15.40" },
      { name: "Pastor Street Tacos", price: "$15.40" },
      { name: "Chicken Street Tacos", price: "$14.30" },
    ],
  },
  {
    name: "Specialties",
    description: foodNotice,
    items: [
      { name: "Special Dinner", price: "$19.80" },
      { name: "Carnitas", price: "$17.60" },
      { name: "Chimichanga", price: "$14.30" },
    ],
  },
  {
    name: "Fajitas",
    description:
      "Served with rice, beans, tortillas, lettuce, guacamole, sour cream, and pico de gallo.",
    items: [
      { name: "Chicken Fajitas", price: "$17.60" },
      { name: "Steak Fajitas", price: "$19.80" },
      { name: "Mix Fajitas", price: "$20.90" },
      { name: "Shrimp Fajitas", price: "$22.00" },
    ],
  },
  {
    name: "Enchiladas",
    description:
      "Choose zesty green tomatillo, spicy red tomatillo, cheese, or sour cream sauce for an additional charge.",
    items: [
      { name: "Enchiladas Mexicanas", price: "$15.40" },
      { name: "Cheese Enchiladas", price: "$13.20" },
      { name: "Chicken Enchiladas", price: "$14.30" },
      { name: "Beef Enchiladas", price: "$15.40" },
    ],
  },
  {
    name: "Burritos",
    description: foodNotice,
    items: [
      { name: "Burrito Papito's", price: "$15.40", badge: "#3 Most liked" },
      { name: "Burrito California", price: "$17.60", badge: "#1 Most liked" },
      { name: "Burrito Loco", price: "$16.50" },
    ],
  },
  {
    name: "Steaks",
    description:
      "Served with rice, beans, tortillas, lettuce, guacamole, sour cream, and pico de gallo.",
    items: [{ name: "Steak Papito's", price: "$25.30" }],
  },
  {
    name: "Seafood",
    description: foodNotice,
    items: [
      { name: "Ranchero Seafood", price: "$18.70" },
      { name: "Camarones a la Diabla", price: "$18.70" },
      { name: "Fish Tacos", price: "$16.50" },
      { name: "Shrimp Cocktail", price: "$15.40" },
    ],
  },
  {
    name: "Chicken",
    description:
      "Served with rice, beans, tortillas, lettuce, guacamole, sour cream, and pico de gallo.",
    items: [
      { name: "Pollo Asado", price: "$16.50" },
      { name: "Chicken Fundido", price: "$17.60" },
      { name: "Chicken Ranchero", price: "$16.50" },
    ],
  },
  {
    name: "Sides",
    description: "Add something extra to any plate.",
    items: [
      {
        name: "Side Cheese",
        price: "$1.40",
        rating: "89% (47)",
        description: "Shredded Monterey Jack and cheddar.",
      },
      {
        name: "Large Pico de Gallo",
        price: "$6.60",
        description: "Tomatoes, onions, cilantro, jalapeños, and lime juice.",
      },
      {
        name: "Side Avocado Slices",
        price: "$3.30",
        description: "Fresh sliced avocado.",
      },
      {
        name: "Side Lettuce",
        price: "$1.65",
        description: "Crisp lettuce with tomatoes, onions, and cheese.",
      },
      {
        name: "Side Corn Tortillas",
        price: "$1.40",
        description: "Warm, hand-pressed corn tortillas.",
      },
      {
        name: "Side Flour Tortillas",
        price: "$1.40",
        description: "Soft, warm flour tortillas.",
      },
      {
        name: "Side Fries",
        price: "$3.85",
        rating: "85% (14)",
        description: "Golden, crispy seasoned fries.",
      },
      {
        name: "Side Tomatoes",
        price: "$1.65",
        description: "Freshly sliced tomatoes with lime and cilantro.",
      },
    ],
  },
];

export const GALLERY = [
  {
    src: PHOTO.tacos,
    alt: "Street tacos with cilantro, onion, and lime",
    label: "Food",
  },
  {
    src: PHOTO.enchiladas,
    alt: "Cheesy enchiladas being served from a baking dish",
    label: "Food",
  },
  {
    src: PHOTO.cocktail,
    alt: "A citrus cocktail with a chili-salt rim",
    label: "Margaritas",
  },
  {
    src: PHOTO.tacosPlate,
    alt: "Street tacos served with lime and Jarritos",
    label: "Food",
  },
];
