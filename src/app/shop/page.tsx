import { Suspense } from "react";
import ShopContent from "@/components/product/ShopContent";

export default function ShopPage() {
  return (
    <Suspense>
      <ShopContent />
    </Suspense>
  );
}
