import { HEADER_HEIGHT } from "@/config/ui/header";

type ScrollToElementOptions = {
  elementId: string;
  headerOffset?: number;
  extraSpacing?: number;
  updateUrlHash?: boolean;
};

const DEFAULT_EXTRA_SPACING = 24;

function scrollToElement(options: ScrollToElementOptions): void {
  const {
    elementId,
    headerOffset = HEADER_HEIGHT,
    extraSpacing = DEFAULT_EXTRA_SPACING,
    updateUrlHash = true
  } = options;

  requestAnimationFrame(() => {
    const element = document.getElementById(elementId);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset - extraSpacing;
      const finalPosition = Math.max(0, offsetPosition);
      window.scrollTo({ top: finalPosition, behavior: "smooth" });

      if (updateUrlHash) {
        // Update URL with hash without adding to browser history
        window.history.replaceState(null, "", `#${elementId}`);
      }
    }
  });
}

export { scrollToElement, type ScrollToElementOptions };
