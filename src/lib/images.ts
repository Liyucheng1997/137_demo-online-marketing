// Curated placeholder photography sourced from Unsplash for demo purposes only.
function unsplash(id: string, params = "w=1600&q=80&auto=format&fit=crop") {
  return `https://images.unsplash.com/photo-${id}?${params}`;
}

export const img = {
  heroPortrait: unsplash("1524504388940-b1c1722653e1"),
  heroPortraitAlt: unsplash("1515886657613-9f3515b0c78f"),
  editorialYellow: unsplash("1469334031218-e382a71b716b"),
  editorialGold: unsplash("1571908599407-cdb918ed83bf"),
  editorialCoat: unsplash("1608234808654-2a8875faa7fd"),
  editorialDenim: unsplash("1516257984-b1b4d707412e"),
  editorialStreet: unsplash("1596993100471-c3905dafa78e"),
  editorialHike: unsplash("1490578474895-699cd4e2cf59"),

  categoryWomen: unsplash("1515886657613-9f3515b0c78f"),
  categoryMen: unsplash("1516257984-b1b4d707412e"),
  categoryAccessories: unsplash("1479064555552-3ef4979f8908"),
  categoryShoes: unsplash("1552346154-21d32810aba3"),

  productWhiteTee: unsplash("1554568218-0f1715e72254"),
  productDenimFlat: unsplash("1516762689617-e1cffcef479d"),
  productBomber: unsplash("1591047139829-d91aecb6caea"),
  productJoggers: unsplash("1594633312681-425c7b97ccd1"),
  productFlatMinimal: unsplash("1544441893-675973e31985"),
  productTrench: unsplash("1608234808654-2a8875faa7fd"),
  productPortraitMan: unsplash("1552374196-c4e7ffc6e126"),
  productStriped: unsplash("1509631179647-0177331693ae"),
  productHeels: unsplash("1543163521-1bf539c55dd2"),
  productSneakerPair: unsplash("1600185365483-26d7a4cc7519"),
  productSneakerTrack: unsplash("1552346154-21d32810aba3"),
  productKnit: unsplash("1434389677669-e08b4cac3105"),
  productFoldedShirts: unsplash("1602810318383-e386cc2a3ccf"),
  productDenimJacketPortrait: unsplash("1516257984-b1b4d707412e"),
  productStreetwear: unsplash("1550246140-29f40b909e5a"),
  productShirtRack: unsplash("1523381210434-271e8be1f52b"),
  productJeansStore: unsplash("1560243563-062bfc001d68"),
  productBagPortrait: unsplash("1483985988355-763728e1935b"),

  storeInterior: unsplash("1441984904996-e0b6ba687e04"),
  storeRacks: unsplash("1445205170230-053b83016050"),
  clothesRackMinimal: unsplash("1490481651871-ab68de25d43d"),

  avatarMan1: unsplash("1552374196-c4e7ffc6e126", "w=200&q=80&auto=format&fit=crop"),
  avatarMan2: unsplash("1503341504253-dff4815485f1", "w=200&q=80&auto=format&fit=crop"),
  avatarWoman1: unsplash("1469334031218-e382a71b716b", "w=200&q=80&auto=format&fit=crop"),
} as const;

export type ProductCategory = "Women" | "Men" | "Accessories" | "Shoes";

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  compareAt?: number;
  image: string;
  imageAlt: string;
  colors: string[];
  isNew?: boolean;
  description: string;
}

export const products: Product[] = [
  {
    slug: "essential-cotton-tee",
    name: "Essential Cotton Tee",
    category: "Women",
    price: 48,
    image: img.productWhiteTee,
    imageAlt: img.productFlatMinimal,
    colors: ["#f5f1ea", "#1b1815", "#b5623f"],
    isNew: true,
    description:
      "Cut from heavyweight organic cotton with a relaxed drape, the Essential Tee is built to layer and last. Garment-washed for a broken-in feel from day one.",
  },
  {
    slug: "raw-selvedge-denim",
    name: "Raw Selvedge Denim",
    category: "Men",
    price: 168,
    compareAt: 210,
    image: img.productDenimFlat,
    imageAlt: img.productDenimJacketPortrait,
    colors: ["#38455a", "#1b1815"],
    description:
      "Japanese selvedge denim woven on vintage shuttle looms, finished with a tapered leg. Ages beautifully with wear.",
  },
  {
    slug: "rust-bomber-jacket",
    name: "Rust Bomber Jacket",
    category: "Men",
    price: 224,
    image: img.productBomber,
    imageAlt: img.productStreetwear,
    colors: ["#b5623f", "#4a453e"],
    isNew: true,
    description:
      "A wardrobe anchor in brushed twill with a satin lining. Ribbed collar and cuffs for a clean, considered silhouette.",
  },
  {
    slug: "cloud-jogger-pant",
    name: "Cloud Jogger Pant",
    category: "Women",
    price: 96,
    image: img.productJoggers,
    imageAlt: img.productFlatMinimal,
    colors: ["#dcc8bd", "#1b1815", "#767c5f"],
    description:
      "Featherweight French terry joggers with a tapered fit and internal drawcord. Engineered for travel and everyday ease.",
  },
  {
    slug: "long-line-trench",
    name: "Long-Line Trench",
    category: "Women",
    price: 286,
    compareAt: 340,
    image: img.productTrench,
    imageAlt: img.editorialCoat,
    colors: ["#c9beac", "#1b1815"],
    description:
      "A modern take on the classic trench in water-resistant cotton gabardine. Belted waist, storm flap, fully lined.",
  },
  {
    slug: "striped-wide-leg-set",
    name: "Striped Wide-Leg Set",
    category: "Women",
    price: 158,
    image: img.productStriped,
    imageAlt: img.heroPortraitAlt,
    colors: ["#1b1815", "#f5f1ea"],
    isNew: true,
    description:
      "A matching set in fluid crepe with a vertical stripe. Wear together or split for endless outfit combinations.",
  },
  {
    slug: "italian-knit-poncho",
    name: "Italian Knit Poncho",
    category: "Accessories",
    price: 132,
    image: img.productKnit,
    imageAlt: img.categoryAccessories,
    colors: ["#e8e1d3"],
    description:
      "Hand-loomed from Italian merino wool with delicate fringe detailing. One size, endlessly versatile.",
  },
  {
    slug: "heritage-oxford-shirt",
    name: "Heritage Oxford Shirt",
    category: "Men",
    price: 118,
    image: img.productFoldedShirts,
    imageAlt: img.productShirtRack,
    colors: ["#7c8a9a", "#f5f1ea", "#4a453e"],
    description:
      "A refined oxford in brushed cotton poplin, cut for a tailored-but-easy fit. Mother-of-pearl buttons throughout.",
  },
  {
    slug: "floral-block-heel",
    name: "Floral Block Heel",
    category: "Shoes",
    price: 214,
    image: img.productHeels,
    imageAlt: img.categoryShoes,
    colors: ["#3a6b8a", "#b5623f"],
    isNew: true,
    description:
      "Hand-painted floral leather uppers on a walkable block heel. Cushioned footbed for all-day wear.",
  },
  {
    slug: "cloud-runner-sneaker",
    name: "Cloud Runner Sneaker",
    category: "Shoes",
    price: 148,
    image: img.productSneakerPair,
    imageAlt: img.productSneakerTrack,
    colors: ["#e6906b", "#f5f1ea"],
    description:
      "Knit upper construction with a responsive foam sole. Designed for the commute and the weekend alike.",
  },
  {
    slug: "portrait-crew-knit",
    name: "Portrait Crew Knit",
    category: "Men",
    price: 138,
    image: img.productPortraitMan,
    imageAlt: img.productStreetwear,
    colors: ["#1b1815", "#dcd3c3"],
    description:
      "A relaxed crewneck knit in a cotton-cashmere blend. Ribbed trims hold their shape wash after wash.",
  },
  {
    slug: "structured-tote",
    name: "Structured Tote",
    category: "Accessories",
    price: 176,
    image: img.productBagPortrait,
    imageAlt: img.categoryAccessories,
    colors: ["#4a453e", "#b5623f"],
    description:
      "Full-grain leather tote with an interior organizer and detachable pouch. Ages into a rich patina over time.",
  },
];

export const categories: {
  name: ProductCategory;
  image: string;
  count: number;
}[] = [
  { name: "Women", image: img.categoryWomen, count: 128 },
  { name: "Men", image: img.categoryMen, count: 96 },
  { name: "Accessories", image: img.categoryAccessories, count: 54 },
  { name: "Shoes", image: img.categoryShoes, count: 72 },
];
