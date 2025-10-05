export function preloadImage(src: string) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      resolve(null);
    };
    img.onerror = img.onabort = () => {
      console.error("Failed to preload image:", src);
      resolve(null);
    };
    img.src = src;
  });
}
