"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function useFocusMainOnRouteChange() {
  const pathname = usePathname();

  useEffect(() => {
    const mainHeading = document.querySelector("h1");
    if (mainHeading) {
      mainHeading.setAttribute("tabindex", "-1");
      (mainHeading as HTMLElement).focus();
    }
  }, [pathname]);
}
