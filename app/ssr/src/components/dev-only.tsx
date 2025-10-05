import { notFound } from "next/navigation";

export default function DevOnly({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  // This is a dev-only component. It should not be used in production.
  return children;
}
