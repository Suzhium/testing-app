import UserOnly from "@/components/user-only";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <UserOnly>{children}</UserOnly>;
}
