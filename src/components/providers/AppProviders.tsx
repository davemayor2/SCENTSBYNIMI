"use client";

import React, { createContext, useContext, useMemo } from "react";
import { MotionConfig } from "motion/react";

const ImageRegistryContext = createContext<Set<string> | null>(null);

export function useImageRegistry(): Set<string> | null {
  return useContext(ImageRegistryContext);
}

interface AppProvidersProps {
  availableImages: string[];
  children: React.ReactNode;
}

export function AppProviders({ availableImages, children }: AppProvidersProps) {
  const imageSet = useMemo(() => new Set(availableImages), [availableImages]);

  return (
    <MotionConfig reducedMotion="user">
      <ImageRegistryContext.Provider value={imageSet}>
        {children}
      </ImageRegistryContext.Provider>
    </MotionConfig>
  );
}
