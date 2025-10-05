"use client";

import { notFound } from "next/navigation";

import { ITokenAtom } from "@/atoms";
import { getStorage } from "@/lib/jotai";

export interface UserOnlyProps {
  children: React.ReactNode;
  requireToLogin?: boolean;
}

/**
 * A React component that renders its children only if the user has a valid access token
 * with the role of "user". If the token is not present or the role is not "user", it
 * redirects the user to the home page.
 *
 * @param {Object} props - The props object.
 * @param {React.ReactNode} props.children - The child components to be rendered.
 * @returns {React.ReactNode} The child components if the user has a valid token, otherwise redirects to the home page.
 */
export default function UserOnly({ children, requireToLogin }: UserOnlyProps) {
  // Atom for access token can't wait until the whole atom is loaded. Thus
  // we need to use getStorage to get the value of the atom directly from the
  // local storage.
  const token = getStorage<ITokenAtom>("token", {}, "cookie");

  if (!token || token.role !== "user") {
    if (requireToLogin) {
      window.location.replace(`/login?redirectTo=${window.location.pathname}`);
      return;
    }

    notFound();
  }

  return children;
}
