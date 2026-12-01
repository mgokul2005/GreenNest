/* =====================================================
   data.js – the single source of truth for all products.
   Every other file (products, cart, wishlist, checkout)
   looks plants up here by their id.
   ===================================================== */

const products = [
  {
    id: 1,
    name: "Snake Plant",
    price: 349,
    category: "Indoor",
    image: "assets/plants/snake_plant.jpeg",
    description: "Tough, upright leaves that thrive in low light and need very little water.",
    bestSeller: false
  },
  {
    id: 2,
    name: "Money Plant",
    price: 199,
    category: "Indoor",
    image: "assets/plants/money_plant.jpeg",
    description: "A fast-growing trailing vine that grows in soil or in a jar of water.",
    bestSeller: false
  },
  {
    id: 3,
    name: "Areca Palm",
    price: 549,
    category: "Indoor",
    image: "assets/plants/areca.jpeg",
    description: "Feathery green fronds that give any bright corner a tropical look.",
    bestSeller: false
  },
  {
    id: 4,
    name: "Rubber Plant",
    price: 499,
    category: "Indoor",
    image: "assets/plants/rubber_plant.jpeg",
    description: "Glossy, deep green leaves on a sturdy stem. Easy to care for.",
    bestSeller: true
  },
  {
    id: 5,
    name: "Peace Lily",
    price: 429,
    category: "Flowering",
    image: "assets/plants/peace_lily.jpeg",
    description: "Elegant white blooms and dark leaves that tolerate shade well.",
    bestSeller: false
  },
  {
    id: 6,
    name: "Hibiscus",
    price: 379,
    category: "Flowering",
    image: "assets/plants/hibiscus.jpeg",
    description: "Large, bright flowers that bloom through most of the year in full sun.",
    bestSeller: true
  },
  {
    id: 7,
    name: "Aloe Vera",
    price: 249,
    category: "Succulents",
    image: "assets/plants/alovera.jpeg",
    description: "A hardy succulent with soothing gel inside its thick leaves.",
    bestSeller: true
  },
  {
    id: 8,
    name: "Jade Plant",
    price: 299,
    category: "Succulents",
    image: "assets/plants/jade.jpeg",
    description: "Thick, rounded leaves on a tree-like stem. Needs little watering.",
    bestSeller: true
  },
  {
    id: 9,
    name: "Tulsi (Holy Basil)",
    price: 149,
    category: "Outdoor",
    image: "assets/plants/tulasi.jpeg",
    description: "A fragrant, sacred herb that loves sunny balconies and gardens.",
    bestSeller: false
  },
  {
    id: 10,
    name: "Bougainvillea",
    price: 399,
    category: "Outdoor",
    image: "assets/plants/bougainvillea.jpeg",
    description: "A climbing shrub covered in vivid pink paper-like flowers.",
    bestSeller: false
  },
  {
    id: 11,
    name: "Jasmine",
    price: 279,
    category: "Outdoor",
    image: "assets/plants/jasmine.jpeg",
    description: "Small white flowers with a sweet evening fragrance.",
    bestSeller: false
  },
  {
    id: 12,
    name: "Croton",
    price: 329,
    category: "Outdoor",
    image: "assets/plants/Croton.png",
    description: "Leaves splashed with yellow, orange and red. Loves bright light.",
    bestSeller: false
  }
];
