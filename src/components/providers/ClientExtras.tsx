"use client";

import dynamic from "next/dynamic";

// Loaded after hydration in its own chunk; never server-rendered.
const CursorFollower = dynamic(() => import("@/components/motion/CursorFollower"), { ssr: false });

export function ClientExtras() {
  return <CursorFollower />;
}
