import { Icon } from "@/components/icon";
import { Tip } from "@/components/tip";
import { TLearnPageTooltip } from "@/types/learn";
import parse, { DOMNode, domToReact } from "html-react-parser";
import React from "react";

/**
 * Injects tooltips into the provided HTML string.
 * @param html - The original HTML string.
 * @param tooltips - An array of tooltips of type TLearnPageTooltip.
 * @returns The modified HTML string with tooltips injected.
 */
export function injectTooltip(html: string, tooltips: TLearnPageTooltip[]): string {
  if (!html || !tooltips || tooltips.length === 0) {
    return html;
  }

  let modifiedHtml = html;

  // biome-ignore lint/complexity/noForEach: <explanation>
  tooltips.forEach((tooltip) => {
    const { target_word, tooltip_content, case_sensitive = false, match_whole_word = false, first_occurrence_only = false } = tooltip;

    // Build the regex flags
    let flags = "g"; // global flag for multiple matches
    if (!case_sensitive) {
      flags += "i"; // case-insensitive flag
    }

    // Escape special characters in the target word
    let targetPattern = target_word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    // Add word boundaries if match_whole_word is true
    if (match_whole_word) {
      targetPattern = `\\b${targetPattern}\\b`;
    }

    // Create the regex
    const targetRegex = new RegExp(targetPattern, flags);

    // Replace the target text with a span containing the tooltip
    modifiedHtml = modifiedHtml.replace(targetRegex, (match, offset, string) => {
      // If first_occurrence_only is true, ensure only the first match is replaced
      if (first_occurrence_only) {
        const beforeMatch = string.slice(0, offset);
        if (beforeMatch.includes(`<span class="tooltip"`)) {
          return match; // Skip replacement if already wrapped
        }
      }
      return `<span class="tooltip" data-tooltip="${tooltip_content}">${match}</span>`;
    });

    // If first_occurrence_only is true, stop processing further matches
    if (first_occurrence_only) {
      return;
    }
  });

  return modifiedHtml;
}

/**
 * Converts HTML string with tooltips into React nodes with <Tip /> components.
 * @param html - The original HTML string.
 * @returns React nodes with <Tip /> components replacing <span class="tooltip">.
 */
export function convertTooltipToReact(html: string): React.ReactNode {
  if (!html) {
    return null;
  }

  return parse(html, {
    replace: (domNode) => {
      if (
        domNode.type === "tag" &&
        domNode.name === "span" &&
        domNode.attribs &&
        domNode.attribs.class === "tooltip" &&
        domNode.attribs["data-tooltip"]
      ) {
        const tooltipContent = domNode.attribs["data-tooltip"];
        return (
          <>
            <span className="inline-flex flex-row items-center justify-center gap-1">
              <span className="font-medium"> {domToReact(domNode.children as DOMNode[])}</span>

              <Tip content={tooltipContent} className="h-5">
                <Icon size="sm" className="mr-1">
                  help_outline
                </Icon>
              </Tip>
            </span>
          </>
        );
      }
    },
  });
}
