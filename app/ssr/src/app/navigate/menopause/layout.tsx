import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menopause Care – Hormone Therapy & Symptom Relief | Zora Health",
  description: "Navigate menopause confidently with expert guidance. Learn about hormone therapy and symptom relief options.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
