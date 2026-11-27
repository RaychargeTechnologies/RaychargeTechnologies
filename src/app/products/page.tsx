import type { Metadata } from "next";
import { ProductsView } from "@/components/products/ProductsView";
import { productsPage } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description: productsPage.body,
};

export default function ProductsPage() {
  return <ProductsView />;
}
