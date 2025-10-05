"use client";

import { Suspense } from "react";
import InventoryContent from "./InventoryContent";

export default function InventoryPage() {
  return (
    <Suspense fallback={<div className="pt-28 text-center">Loading inventory...</div>}>
      <InventoryContent />
    </Suspense>
  );
}
