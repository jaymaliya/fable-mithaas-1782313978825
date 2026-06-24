export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  tag?: string;
}

export const PRODUCTS: Product[] = [
  {
    "id": "p1",
    "name": "Motichoor Ladoo",
    "price": 199,
    "description": "Fine-grain saffron spheres, each one rolled by hand and topped with crushed pistachio. Sold per piece; minimum order of 6.",
    "image": "/product-1.jpg",
    "tag": "Today's batch"
  },
  {
    "id": "p2",
    "name": "Gulab Jamun",
    "price": 299,
    "description": "Elongated and amber-dark, dusted in desiccated coconut and pistachio flakes. The syrup soaks through without turning the dough soft — that's the difficult part.",
    "image": "/product-2.jpg",
    "tag": null
  },
  {
    "id": "p3",
    "name": "Imarti",
    "price": 399,
    "description": "Coiled and crisp at the edge, syrup-heavy at the centre. A recipe that demands a hot kadhai and a steady hand — made fresh every morning, finished by 8 am.",
    "image": "/product-3.jpg",
    "tag": "Festival favourite"
  },
  {
    "id": "p4",
    "name": "Mithai Platter",
    "price": 499,
    "description": "The glass-case assortment: almond caramel cream bars, cocoa-cream slices, and orange and rose jelly squares, packed in a single gifting box with a handwritten occasion card.",
    "image": "/product-4.jpg",
    "tag": "Gift-ready"
  }
];

export const formatINR = (n: number) => "₹" + n.toLocaleString("en-IN");
