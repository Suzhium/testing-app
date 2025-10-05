import AddressModal from "@/components/account/desktop/sections/address/AddressModal";
import NavbarCheckout from "@/pages/(authenticated)/navbar-checkout";

export default function GuestAddressDesktop() {
  return (
    <div>
      <NavbarCheckout />
      <AddressModal state="GUEST" onCloseModal={() => {}} />
    </div>
  );
}
