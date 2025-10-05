import type React from "react";
import { useCallback, useEffect, useState } from "react";

import { semverGreaterThan } from "@/lib/cache-buster";

// Declare global interface to include appVersion
declare global {
  interface Window {
    appVersion: string;
  }
}

import packageJson from "../../package.json";
import Spin from "./common/spin";

// biome-ignore lint:
(global as any).appVersion = packageJson.version;

interface CacheBusterProps {
  children: React.ReactNode;
}

const CacheBuster: React.FC<CacheBusterProps> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [, setIsLatestVersion] = useState(false);

  const refreshCacheAndReload = useCallback(() => {
    console.log("Clearing cache and hard reloading...");
    if (caches) {
      caches.keys().then((names) => {
        for (const name of names) caches.delete(name);
      });
    }
    window.location.reload();
  }, []);

  useEffect(() => {
    fetch("/meta.json", { cache: "no-cache" })
      .then((response) => response.json())
      .then((meta) => {
        const latestVersion = meta.version;
        // biome-ignore lint:
        const currentVersion = (global as any).appVersion;

        console.log(`Current version: ${currentVersion}`);
        console.log(`Latest version: ${latestVersion}`);

        const shouldForceRefresh = semverGreaterThan(latestVersion, currentVersion);
        if (shouldForceRefresh && latestVersion !== currentVersion) {
          console.info(`We have a new version - ${latestVersion} (current version ${currentVersion}). Should force refresh...`);
          setLoading(false);
          setIsLatestVersion(false);
          refreshCacheAndReload();
        } else {
          console.info(`You already have the latest version - ${latestVersion}. No cache refresh needed.`);
          setLoading(false);
          setIsLatestVersion(true);
        }
      });
  }, [refreshCacheAndReload]);

  if (loading) return <Spin />;

  return <>{children}</>;
};

export default CacheBuster;
