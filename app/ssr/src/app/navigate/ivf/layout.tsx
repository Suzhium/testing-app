import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IVF – Personalized Fertility Support & Treatment Plans | Zora Health",
  description: "Navigate IVF confidently with expert guidance Find the right clinic and create a personalized fertility plan.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
