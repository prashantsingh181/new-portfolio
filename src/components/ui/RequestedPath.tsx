"use client";

import { usePathname } from "next/navigation";

/** Prints the path that 404'd (falls back to a generic one before hydration). */
export default function RequestedPath() {
  const pathname = usePathname();
  return <>{pathname && pathname !== "/" ? pathname : "/this-page"}</>;
}
