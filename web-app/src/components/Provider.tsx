// src/components/Provider.tsx
"use client";

import { NavigationProvider } from "@/store/NavigationContext";
import { ThemeProvider } from "next-themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export function Provider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
        <NavigationProvider>{children}</NavigationProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}