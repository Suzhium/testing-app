import { TLearnPillar } from "@/types/learn";
import { ReactNode, createContext, useContext, useState } from "react";

interface PilarContextProps {
  pillars: TLearnPillar[] | null;
  setPillars: (pillars: TLearnPillar[]) => void;
}

const PilarContext = createContext<PilarContextProps | undefined>(undefined);

export const PilarProvider = ({ children }: { children: ReactNode }) => {
  const [pillars, setPillars] = useState<TLearnPillar[] | null>(null);

  return <PilarContext.Provider value={{ pillars, setPillars }}>{children}</PilarContext.Provider>;
};

export const usePillar = (): PilarContextProps => {
  const context = useContext(PilarContext);

  if (!context) throw new Error("usePillar must be used within an PilarProvider");

  return context;
};
