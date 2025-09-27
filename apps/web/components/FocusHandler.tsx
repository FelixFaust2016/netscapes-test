"use client";

import { useFocusMainOnRouteChange } from "@/hooks/focusOnRouteChange";

export default function FocusHandler({
  children,
}: {
  children: React.ReactNode;
}) {
  useFocusMainOnRouteChange();
  return <main id="main-content">{children}</main>;
}
