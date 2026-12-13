"use client";

import React, { createContext, useContext, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

type NavContextType = {
  isNavigating: boolean;
  isUploading: boolean;
  setIsUploading: (v: boolean) => void;
  isResponding: boolean;
  setIsResponding: (v: boolean) => void;
  navigate: (path: string) => void;
};

const NavigationContext = createContext<NavContextType | null>(null);

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isUploading, setIsUploading] = useState(false);
  const [isResponding, setIsResponding] = useState(false);

  const navigate = (path: string) => {
    startTransition(() => {
      router.push(path);
    });
  };

  return (
    <NavigationContext.Provider
      value={{
        isNavigating: isPending,
        isUploading,
        setIsUploading,
        isResponding,
        setIsResponding,
        navigate,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error("useNavigation must be used inside NavigationProvider");
  return ctx;
}