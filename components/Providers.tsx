"use client";

import { ReactNode } from "react";
import { useLenis } from "@/hooks/useLenis";
import { useCursor } from "@/hooks/useCursor";

export function Providers({ children }: { children: ReactNode }) {
  useLenis();
  useCursor();

  return <>{children}</>;
}
