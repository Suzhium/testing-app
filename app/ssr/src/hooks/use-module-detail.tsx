"use client";

import { ReactNode, createContext, useContext, useState } from "react";

import { TLearnModuleWithStatus } from "@/types/learn";

interface ModuleDetailContextProps {
  module: TLearnModuleWithStatus | null;
  setModule: (module: TLearnModuleWithStatus) => void;
}

const ModuleDetailContext = createContext<ModuleDetailContextProps | undefined>(undefined);

export const ModuleDetailProvider = ({
  children,
  initialData = null,
}: {
  children: ReactNode;
  initialData?: TLearnModuleWithStatus | null;
}) => {
  const [module, setModule] = useState<TLearnModuleWithStatus | null>(initialData);

  return <ModuleDetailContext.Provider value={{ module, setModule }}>{children}</ModuleDetailContext.Provider>;
};

export const useModuleDetail = (): ModuleDetailContextProps => {
  const context = useContext(ModuleDetailContext);

  if (!context) throw new Error("useModuleDetail must be used within an ModuleDetailProvider");

  return context;
};
