export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Mouse Gamer",
    price: 85000,
    image: "https://picsum.photos/200?random=1",
  },
  {
    id: 2,
    name: "Teclado Mecánico",
    price: 180000,
    image: "https://picsum.photos/200?random=2",
  },
  {
    id: 3,
    name: "Monitor 24 Pulgadas",
    price: 750000,
    image: "https://picsum.photos/200?random=3",
  },
  {
    id: 4,
    name: "Audífonos Bluetooth",
    price: 120000,
    image: "https://picsum.photos/200?random=4",
  },
];