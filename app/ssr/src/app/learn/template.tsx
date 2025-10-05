"use client";

import { PilarProvider } from "@/hooks/use-pillar";

export default function Template({ children }: { children: React.ReactNode }) {
  return <PilarProvider>{children}</PilarProvider>;
}
