import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Egg Freezing – Expert Guidance on Clinics and Costs | Zora Health",
  description: "Navigate egg freezing confidently with expert guidance. Learn about the process, costs, and how to find the right clinic.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
