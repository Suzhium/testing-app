import type { IProductMetadata } from "@/models";

export type ParsedProductMetadata = {
  title: string;
  content: string;
  isDescription?: boolean;
};

const preprocessTitle = (title: string): string => {
  return title.replace(/[*_]/g, "").toLowerCase().trim();
};

const cleanTitle = (title: string): string => {
  // Remove Markdown formatting
  return title.replace(/[*_]/g, "").trim();
};

export const parseProductMetadata = (metadata: IProductMetadata[]): ParsedProductMetadata[] => {
  // Duplicate and sort metadata by key
  const sortedMetadata = [...metadata].sort((a, b) => a.key.localeCompare(b.key));

  const parsedMetadata: ParsedProductMetadata[] = [];
  let currentTitle = "";
  let currentContent = "";

  for (const item of sortedMetadata) {
    if (item.key.endsWith(".0.0")) {
      if (currentTitle && currentContent) {
        parsedMetadata.push({
          title: cleanTitle(currentTitle),
          content: currentContent.trim(),
          isDescription: preprocessTitle(currentTitle).includes("description"),
        });
      }
      currentTitle = item.value;
      currentContent = "";
    } else {
      currentContent += `\n${item.value}\n&nbsp;`;
    }
  }

  if (currentTitle && currentContent) {
    parsedMetadata.push({
      title: cleanTitle(currentTitle),
      content: currentContent.trim(),
      isDescription: preprocessTitle(currentTitle).includes("description"),
    });
  }

  return parsedMetadata;
};
