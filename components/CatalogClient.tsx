"use client";

import { useState } from "react";
import type { Product } from "@/lib/constants";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import CategoryShowcase from "./CategoryShowcase";
import ProductCatalogSection from "./ProductCatalogSection";
import Footer from "./Footer";

interface CatalogClientProps {
  initialProducts: Product[];
  initialDbError?: string | null;
}

export default function CatalogClient({
  initialProducts,
  initialDbError = null,
}: CatalogClientProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection totalProducts={products.length} />
        <CategoryShowcase
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <ProductCatalogSection
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onProductsChange={setProducts}
          initialDbError={initialDbError}
        />
      </main>
      <Footer />
    </div>
  );
}
