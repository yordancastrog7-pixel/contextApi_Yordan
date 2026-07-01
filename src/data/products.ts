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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSauENDTN2SziH42RYCnQsbz4I4JiycecT37-IGIj5RB2_4efDd4eRRReM&s=10",
  },
  {
    id: 2,
    name: "Teclado Mecánico",
    price: 180000,
    image: "https://http2.mlstatic.com/D_Q_NP_2X_980246-MCO86177005067_062025-P.webp",
  },
  {
    id: 3,
    name: "Monitor 24 Pulgadas",
    price: 750000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo1ehyT6NthhnhKNc6v4rz_TeUUnnYRWU5ogdB3_e5Pt_P7h3tyjeLT_vP&s=10",
  },
  {
    id: 4,
    name: "Audífonos Bluetooth",
    price: 120000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTluo0rwk32rSvEUU-BI7GDd6GS0ECP6pqOKRgLlxMTmTBCw92f-Fc8f9fp&s=10",
  },
];