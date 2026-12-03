"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { whenMotion } from "@/lib/motion";

// Its own chunk, never server-rendered.
const CursorFollower = dynamic(() => import("@/components/motion/CursorFollower"), { ssr: false });

/** The cursor ring: desktops with a fine pointer only, once GSAP has loaded. Phones never fetch it. */
export function ClientExtras() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) return;
    let dead = false;
    whenMotion().then(() => {
      if (!dead) setOn(true);
    });
    return () => {
      dead = true;
    };
  }, []);

  return on ? <CursorFollower /> : null;
}
