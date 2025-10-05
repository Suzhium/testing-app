import Footer from "@/components/footer";
import NavbarDesktop from "@/components/navbar-desktop";
import NavbarMobile from "@/components/navbar-mobile";

type TWrapperProps = {
  children: React.ReactNode;
  withMobileNavbar?: boolean;
  withDesktopNavbar?: boolean;
  withMobileFooter?: boolean;
};

export default function Wrapper({ children, withMobileNavbar = false, withDesktopNavbar = false, withMobileFooter = false }: TWrapperProps) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Main content */}
      <main className="flex-grow">
        {withDesktopNavbar && <NavbarDesktop />}
        {children}
      </main>

      <Footer withMobileFooter={withMobileFooter} />
      {withMobileNavbar && <NavbarMobile />}
    </div>
  );
}
