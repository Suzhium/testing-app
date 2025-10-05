import address from "@/assets/account/address.svg";
import book2 from "@/assets/account/book_2.svg";
import personal from "@/assets/account/personal.svg";
import preferences from "@/assets/account/preferences.svg";
import security from "@/assets/account/security.svg";

import { env } from "@env";
import Address from "../section/Address";
import Personal from "../section/Personal";
import Preferences from "../section/Preferences";
import Security from "../section/Security";

export const account_sections = [
  {
    icon: personal,
    title: "Personal Details",
    link: "personal_details",
  },
  {
    icon: security,
    title: "Password and Security",
    link: "password_security",
  },
  {
    icon: address,
    title: "Delivery Address",
    link: "delivery_address",
  },
  {
    icon: preferences,
    title: "Preferences",
    link: "preferences",
  },
];

export const membership__sections: Array<{
  icon: string;
  title: string;
  link: string;
  external?: boolean;
}> = [
  // {
  //   icon: membership,
  //   title: "Membership",
  //   link: "membership",
  // },
  {
    icon: book2,
    title: "Manage Learn Subscription",
    link: `${env.VITE_SSR_URL}/subscription`,
    external: true,
  },
];

export const accountComponents: Record<string, JSX.Element> = {
  personal_details: <Personal />,
  password_security: <Security />,
  delivery_address: <Address />,
  preferences: <Preferences />,
};
