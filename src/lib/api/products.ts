import { Product } from "@/lib/types/product";

interface DummyProductRaw {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  tags: string[];
  thumbnail: string;
  images: string[];
  rating: number;
  stock: number;
}

interface DummyProductsResponse {
  products: DummyProductRaw[];
  total: number;
  skip: number;
  limit: number;
}

function formatearTag(tag: string): string {
  return tag
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function mapearCategoria(raw: DummyProductRaw): string {
  if (raw.tags && raw.tags.length > 0) {
    return formatearTag(raw.tags[0]);
  }
  return formatearTag(raw.category);
}

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/products/category/groceries`
  );

  if (!res.ok) {
    throw new Error("No se pudo obtener el catálogo de productos");
  }

  const data: DummyProductsResponse = await res.json();

  return data.products.map((p) => ({
    id: p.id,
    title: p.title,
    price: p.price,
    description: p.description,
    category: mapearCategoria(p),
    thumbnail: p.thumbnail,
    images: p.images,
    rating: p.rating,
    stock: p.stock,
  }));
}
