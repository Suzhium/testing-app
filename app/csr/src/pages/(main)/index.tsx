import { useEffect } from "react";

import { env } from "@env";

export function Component() {
  useEffect(() => {
    window.location.href = env.VITE_SSR_URL;
  }, []);

  return null;
}
