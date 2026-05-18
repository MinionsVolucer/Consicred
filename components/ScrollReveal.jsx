"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const selectors = [
  ".reveal",
  ".subpage-section .info-card",
  ".contact-panel > *",
  ".feature-list > div",
  ".steps-list > li",
  ".audience-tags > span",
];

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = selectors.flatMap((selector) => Array.from(document.querySelectorAll(selector)));
    const uniqueElements = [...new Set(elements)];

    if (!uniqueElements.length) {
      return;
    }

    uniqueElements.forEach((element) => element.classList.add("scroll-reveal"));

    if (!("IntersectionObserver" in window)) {
      uniqueElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.12,
      }
    );

    uniqueElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
