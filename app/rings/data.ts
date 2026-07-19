export type Ring = {
  id: number;
  name: string;
  category: "Engagement" | "Wedding" | "Diamond" | "Gold";
  price: number;
  image: string;
};

export const rings: Ring[] = [
  {
    id: 1,
    name: "Aurora Diamond Ring",
    category: "Engagement",
    price: 2450,
    image: "/rings/img2.jpg",
  },
  {
    id: 2,
    name: "Celeste Gold Ring",
    category: "Gold",
    price: 1580,
    image: "/rings/img3.jpg",
  },
  {
    id: 3,
    name: "Royal Solitaire",
    category: "Diamond",
    price: 3290,
    image: "/rings/img4.jpg",
  },
  {
    id: 4,
    name: "Infinity Wedding Band",
    category: "Wedding",
    price: 1290,
    image: "/rings/img5.jpg",
  },
  {
    id: 5,
    name: "Luna Diamond Ring",
    category: "Diamond",
    price: 2890,
    image: "/rings/img6.jpg",
  },
  {
    id: 6,
    name: "Grace Gold Ring",
    category: "Gold",
    price: 1740,
    image: "/rings/img7.jpg",
  },
  {
    id: 7,
    name: "Eternal Love",
    category: "Wedding",
    price: 1490,
    image: "/rings/img8.jpg",
  },
  {
    id: 8,
    name: "Victoria Solitaire",
    category: "Engagement",
    price: 3790,
    image: "/rings/img9.jpg",
  },
];
