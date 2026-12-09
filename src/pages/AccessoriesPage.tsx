import { useEffect } from "react";
import ProductHero from "@/components/ui/sneaker-product-hero";
import { accessoryKits } from "@/lib/accessories";

export default function AccessoriesPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Aligner Accessories | Crystalign";
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <main>
      <ProductHero title="Aligner Accessories" variants={accessoryKits} enquiryHref="/contact-us/" />
    </main>
  );
}
