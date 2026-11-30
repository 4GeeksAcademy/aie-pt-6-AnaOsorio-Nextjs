export type Property = {
  id: string;
  title: string;
  location: string;
  latitude: number;
  longitude: number;
  price: number;
  rating: number;
  reviews: number;
  category: "Playa" | "Mansiones" | "Tendencias" | "Cabañas" | "Diseño";
  photos: string[];
  hostName: string;
  hostYears: number;
  amenities: string[];
  minGuests: number;
  maxGuests: number;
};

export const properties: Property[] = [
  {
    id: "casa-mar",
    title: "Casa luminosa frente al mar",
    location: "Costa de Cádiz, España",
    latitude: 36.5299,
    longitude: -6.2920,
    price: 185,
    rating: 4.9,
    reviews: 128,
    category: "Playa",
    photos: ["/properties/casa-mar-1.jpg", "/properties/casa-mar-2.jpg", "/properties/casa-mar-3.jpg"],
    hostName: "María",
    hostYears: 6,
    amenities: ["Wi-Fi", "Cocina", "Aire acondicionado", "Vistas al mar", "Parking", "Piscina"],
    minGuests: 1,
    maxGuests: 6,
  },
  {
    id: "villa-pinos",
    title: "Villa contemporánea entre pinos",
    location: "Mallorca, España",
    latitude: 39.5696,
    longitude: 2.6502,
    price: 320,
    rating: 4.8,
    reviews: 94,
    category: "Mansiones",
    photos: ["/properties/villa-pinos-1.jpg", "/properties/villa-pinos-2.jpg", "/properties/villa-pinos-3.jpg"],
    hostName: "Carlos",
    hostYears: 4,
    amenities: ["Wi-Fi", "Piscina", "Jacuzzi", "Cocina", "Parking", "Jardín"],
    minGuests: 2,
    maxGuests: 8,
  },
  {
    id: "loft-centro",
    title: "Loft tranquilo en el centro",
    location: "Madrid, España",
    latitude: 40.4168,
    longitude: -3.7038,
    price: 142,
    rating: 4.7,
    reviews: 213,
    category: "Tendencias",
    photos: ["/properties/loft-centro-1.jpg", "/properties/loft-centro-2.jpg", "/properties/loft-centro-3.jpg"],
    hostName: "Laura",
    hostYears: 5,
    amenities: ["Wi-Fi", "Cocina", "Lavadora", "Calefacción", "Ascensor", "TV"],
    minGuests: 1,
    maxGuests: 4,
  },
  {
    id: "cabaña-lago",
    title: "Cabaña acogedora junto al lago",
    location: "Pirineos, España",
    latitude: 42.6560,
    longitude: 0.0392,
    price: 118,
    rating: 4.9,
    reviews: 76,
    category: "Cabañas",
    photos: ["/properties/cabana-lago-1.jpg", "/properties/cabana-lago-2.jpg", "/properties/cabana-lago-3.jpg"],
    hostName: "Javier",
    hostYears: 8,
    amenities: ["Wi-Fi", "Chimenea", "Cocina", "Calefacción", "Terraza", "Parking"],
    minGuests: 1,
    maxGuests: 5,
  },
  {
    id: "atelier-arte",
    title: "Atelier creativo con patio",
    location: "Barcelona, España",
    latitude: 41.3874,
    longitude: 2.1686,
    price: 210,
    rating: 4.6,
    reviews: 58,
    category: "Diseño",
    photos: ["/properties/atelier-arte-1.jpg", "/properties/atelier-arte-2.jpg", "/properties/atelier-arte-3.jpg"],
    hostName: "Nerea",
    hostYears: 3,
    amenities: ["Wi-Fi", "Cocina", "Estudio", "Aire acondicionado", "Patio", "TV"],
    minGuests: 1,
    maxGuests: 3,
  },
  {
    id: "casa-bosque",
    title: "Casa moderna en el bosque",
    location: "Asturias, España",
    latitude: 43.3614,
    longitude: -5.8593,
    price: 165,
    rating: 4.8,
    reviews: 102,
    category: "Tendencias",
    photos: ["/properties/casa-bosque-1.jpg", "/properties/casa-bosque-2.jpg", "/properties/casa-bosque-3.jpg"],
    hostName: "Raúl",
    hostYears: 7,
    amenities: ["Wi-Fi", "Cocina", "Chimenea", "Jardín", "Parking", "Calefacción"],
    minGuests: 2,
    maxGuests: 6,
  },
];
