export interface Room {
  id: number;
  name: string;
  description: string;
  price: number;
  capacity: number;
  bedType: string;
  amenities: string[];
  images: string[];
  size: number;
}

export const rooms: Room[] = [
  {
    id: 1,
    name: "Suite Prestige Vue Mer",
    description: "Magnifique suite avec vue panoramique sur l'océan, décoration élégante et atmosphère relaxante.",
    price: 250,
    capacity: 2,
    bedType: "Lit King Size",
    amenities: ["Wi-Fi gratuit", "Climatisation", "TV écran plat", "Minibar", "Coffre-fort", "Salle de bain privative", "Sèche-cheveux", "Service en chambre"],
    images: [
      "https://images.pexels.com/photos/3634741/pexels-photo-3634741.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/271643/pexels-photo-271643.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    ],
    size: 45
  },
  {
    id: 2,
    name: "Appartement Familial Deluxe",
    description: "Spacieux appartement idéal pour les familles, avec coin cuisine équipée et espace de vie séparé.",
    price: 320,
    capacity: 4,
    bedType: "1 Lit King Size + 2 Lits Simples",
    amenities: ["Wi-Fi gratuit", "Climatisation", "Cuisine équipée", "Lave-linge", "TV écran plat", "Coffre-fort", "Salle de bain privative", "Balcon"],
    images: [
      "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    ],
    size: 75
  },
  {
    id: 3,
    name: "Studio Élégance",
    description: "Studio moderne et fonctionnel avec kitchenette intégrée, idéal pour les voyageurs d'affaires.",
    price: 180,
    capacity: 2,
    bedType: "Lit Queen Size",
    amenities: ["Wi-Fi gratuit", "Climatisation", "Kitchenette", "Bureau de travail", "TV écran plat", "Coffre-fort", "Douche à l'italienne"],
    images: [
      "https://images.pexels.com/photos/2029719/pexels-photo-2029719.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/2029722/pexels-photo-2029722.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    ],
    size: 35
  },
  {
    id: 4,
    name: "Penthouse Luxe",
    description: "Somptueux penthouse avec terrasse privée, jacuzzi extérieur et vue à 360° sur la ville et l'océan.",
    price: 450,
    capacity: 4,
    bedType: "2 Lits King Size",
    amenities: ["Wi-Fi gratuit", "Climatisation", "Cuisine complète", "Jacuzzi privé", "Grande terrasse", "TV écran plat", "Système audio Bose", "Coffre-fort", "2 Salles de bain"],
    images: [
      "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    ],
    size: 120
  }
];

export interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export const reviews: Review[] = [
  {
    id: 1,
    name: "Sophie Martin",
    rating: 5,
    comment: "Séjour exceptionnel ! L'appartement était magnifique, impeccable et avec une vue à couper le souffle. Le personnel est attentionné et réactif. Je recommande vivement !",
    date: "15 août 2025",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  },
  {
    id: 2,
    name: "Thomas Dubois",
    rating: 4,
    comment: "Très bel établissement, confortable et bien situé. La cuisine était parfaitement équipée et le lit très confortable. Seul petit bémol, la climatisation un peu bruyante la nuit.",
    date: "2 juillet 2025",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  },
  {
    id: 3,
    name: "Emma Petit",
    rating: 5,
    comment: "Nous avons passé une semaine parfaite en famille. L'appartement était spacieux, propre et très bien équipé. Le personnel a été aux petits soins et le système de réservation était simple et efficace.",
    date: "23 juin 2025",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  }
];

export interface Service {
  id: number;
  name: string;
  description: string;
  icon: string;
}

export const services: Service[] = [
  {
    id: 1,
    name: "Conciergerie 24/7",
    description: "Notre équipe de concierges est à votre disposition jour et nuit pour répondre à toutes vos demandes.",
    icon: "concierge"
  },
  {
    id: 2,
    name: "Petit-déjeuner Gourmet",
    description: "Profitez d'un petit-déjeuner gastronomique avec des produits frais et locaux, servi dans votre appartement.",
    icon: "breakfast"
  },
  {
    id: 3,
    name: "Spa & Bien-être",
    description: "Accès à notre espace bien-être avec piscine intérieure, sauna, hammam et soins personnalisés.",
    icon: "spa"
  },
  {
    id: 4,
    name: "Navette Aéroport",
    description: "Service de navette privée pour vos transferts depuis et vers l'aéroport ou la gare.",
    icon: "shuttle"
  }
];
