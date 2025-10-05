export type TMenuStep = "home" | "account_settings" | "country";

export type TMenuItem = {
  icon: string;
  label: string;
  description?: string;
  path?: string;
  mobileOpenStep?: TMenuStep;
  userOnly?: boolean;
  nonUserRedirect?: string;
  openInNewTab?: boolean;
};

export const NAVS_PRIMARY: Array<TMenuItem> = [
  { icon: "overview", label: "Activities", path: "/activity", userOnly: true },
  { icon: "local_mall", label: "Shop", path: "/shop", userOnly: false },
  { icon: "stethoscope", label: "Find a Doctor", path: "/doctors" },
  { icon: "home_health", label: "Find a Clinic", path: "/clinics" },
];

export const NAVS_SECONDARY: Array<TMenuItem> = [
  { icon: "person", label: "Account Settings", mobileOpenStep: "account_settings", userOnly: true },
  {
    icon: "language",
    label: "{{COUNTRY_CURRENCY}}",
    path: "/accounts/country",
    userOnly: false,
    nonUserRedirect: "/register?redirectTo=/accounts/country",
  },
  { icon: "id_card", label: "Corporate Membership", path: "/memberships", userOnly: true },
  { icon: "book_2", label: "Manage Learn Subscription", path: "/subscription", userOnly: true },
  // { icon: "contact_support", label: "Help & Support", path: "" },
  // { icon: "verified_user", label: "Privacy", path: "" },
];

export const NAVS_TERTIARY: Array<TMenuItem> = [
  { icon: "gpp_maybe", label: "Disclaimers", path: "https://zorahealth.co/disclaimer/", userOnly: false, openInNewTab: true },
  { icon: "contract", label: "Terms of Use", path: "https://zorahealth.co/terms-of-use/", userOnly: false, openInNewTab: true },
  { icon: "verified_user", label: "Privacy Policy", path: "https://zorahealth.co/privacy-policy/", userOnly: false, openInNewTab: true },
];

export const NAVS_QUATERNARY: Array<TMenuItem> = [{ icon: "logout", label: "Log Out", path: "/logout", userOnly: true }];

export const NAVS_ITEMS_ACCOUNT_SETTING: Array<TMenuItem> = [
  {
    icon: "person",
    label: "Personal Details",
    description: "Update your information and understand how it's used",
    path: "/account?section=personal_details",
  },
  {
    icon: "verified_user",
    label: "Password and Security",
    description: "Update your password to secure your account, or delete your account",
    path: "/account?section=password_security",
  },
  // {
  //   icon: "credit_card",
  //   label: "Payment Methods",
  //   description: "Add and manage payment methods to make it easier when you purchase with us",
  //   path: "",
  // },
  {
    icon: "location_on",
    label: "Delivery Address",
    description: "Add and manage delivery addresses for a faster checkout",
    path: "/account?section=delivery_address",
  },
  // {
  //   icon: "notifications",
  //   label: "Notifications",
  //   description: "Decide what you want to be notified about, and how you want to be contacted",
  //   path: "",
  // },
  { icon: "tune", label: "Preferences", description: "Select your country, and set your topic preferences.", path: "/account?section=preferences" },
];
