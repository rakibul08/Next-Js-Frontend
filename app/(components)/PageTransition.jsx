"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

function normalizePath(path) {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
}

function isPageReload() {
  if (typeof window === "undefined" || typeof performance === "undefined") {
    return false;
  }
  const entries = performance.getEntriesByType?.("navigation");
  if (entries && entries.length > 0) {
    return entries[0].type === "reload";
  }
  return false;
}

export default function PageTransition({ children }) {
  const pathname = normalizePath(usePathname());
  const router = useRouter();
  const [phase, setPhase] = useState("idle");
  const handledReloadRef = useRef(false);
  const redirectingRef = useRef(false);

  useEffect(() => {
    if (!handledReloadRef.current) {
      if (isPageReload() && pathname !== "/") {
        let didFire = false;
        redirectingRef.current = true;
        const rafId = requestAnimationFrame(() => {
          setPhase("exiting");
        });
        const timerId = setTimeout(() => {
          didFire = true;
          handledReloadRef.current = true;
          window.scrollTo({ top: 0, behavior: "smooth" });
          router.replace("/");
        }, 220);

        return () => {
          cancelAnimationFrame(rafId);
          clearTimeout(timerId);
          if (!didFire) {
            redirectingRef.current = false;
          }
        };
      }

      handledReloadRef.current = true;
    }

    if (redirectingRef.current && pathname === "/") {
      redirectingRef.current = false;
      let innerRafId = 0;
      const outerRafId = requestAnimationFrame(() => {
        setPhase("entering");
        innerRafId = requestAnimationFrame(() => {
          setPhase("idle");
        });
      });

      return () => {
        cancelAnimationFrame(outerRafId);
        if (innerRafId) {
          cancelAnimationFrame(innerRafId);
        }
      };
    }
  }, [pathname, router]);

  const transitionClass =
    phase === "exiting" || phase === "entering"
      ? "opacity-0 translate-y-2"
      : "opacity-100 translate-y-0";

  return (
    <div className={`transition-all duration-300 ease-out ${transitionClass}`}>
      {children}
    </div>
  );
}
