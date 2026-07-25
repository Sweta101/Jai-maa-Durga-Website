"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { SiteContent } from "@/lib/site-types";
import { indiaSite } from "@/lib/content";

const SiteContext = createContext<SiteContent>(indiaSite);

export function SiteProvider({
  site,
  children,
}: {
  site: SiteContent;
  children: ReactNode;
}) {
  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}

export function useSite() {
  return useContext(SiteContext);
}
