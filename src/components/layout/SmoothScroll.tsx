"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Inertial scrolling for wheel/trackpad input. Touch devices keep their
 * native scroll, nested scrollers (menus, strips) scroll natively, and the
 * instance pauses itself whenever an overlay locks <html> overflow.
 * Reduced-motion visitors get plain 1:1 scrolling (Lenis honours the setting).
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.11,
      anchors: { offset: -72 },
      autoToggle: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });
    lenis.current = instance;
    return () => {
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  // New page, new document height.
  useEffect(() => {
    lenis.current?.resize();
  }, [pathname]);

  return null;
}
