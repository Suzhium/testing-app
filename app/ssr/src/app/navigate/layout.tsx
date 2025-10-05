import NavbarDesktop from "@/components/navbar-desktop";
import Wrapper from "@/components/wrapper";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Wrapper withMobileNavbar>
      <NavbarDesktop />
      {children}
    </Wrapper>
  );
}
