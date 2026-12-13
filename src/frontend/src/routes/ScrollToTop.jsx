import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// Start each new page at the top. Instant on purpose: animating the scroll while the page swaps feels jumpy.
export default function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
