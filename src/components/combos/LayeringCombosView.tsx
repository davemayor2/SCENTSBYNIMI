"use client";

import React from "react";
import type { LayeringCombosPageData } from "@/data/layeringCombosData";
import { EditorialCollectionView } from "@/components/catalog/EditorialCollectionView";

interface LayeringCombosViewProps {
  data: LayeringCombosPageData;
}

export function LayeringCombosView({ data }: LayeringCombosViewProps) {
  return (
    <EditorialCollectionView
      data={{
        hero: data.hero,
        editorial: data.editorial,
        productsSection: {
          id: "the-combos",
          heading: data.combosSection.heading,
          products: data.combosSection.products,
        },
        crossNav: data.crossNav,
      }}
    />
  );
}
