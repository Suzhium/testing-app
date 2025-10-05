import address from "@/assets/account/address.svg";
import personal from "@/assets/account/personal.svg";
import preferences from "@/assets/account/preferences.svg";
import security from "@/assets/account/security.svg";

import { Address, Personal, Preferences, Security } from "../sections";

export const sections = [
  {
    icon: personal,
    title: "Personal Details",
    description: "Update your information and understand how it’s used",
    link: "personal_details",
  },
  {
    icon: security,
    title: "Password and Security",
    description: "Update your password to secure your account, or delete your account",
    link: "password_security",
  },
  {
    icon: address,
    title: "Delivery Address",
    description: "Add and manage delivery addresses for a faster checkout",
    link: "delivery_address",
  },
  {
    icon: preferences,
    title: "Preferences",
    description: "Set your default language, currency and topic preferences",
    link: "preferences",
  },
];

export const accountComponents: Record<string, JSX.Element> = {
  personal_details: <Personal />,
  password_security: <Security />,
  delivery_address: <Address />,
  preferences: <Preferences />,
};
