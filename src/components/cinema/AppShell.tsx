"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { CmsProvider, useCms } from "@/components/cms/CmsProvider";
import { SiteHeadSync } from "@/components/cms/SiteHeadSync";
import { LenisBridge } from "./LenisBridge";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingContactWidget } from "./FloatingContactWidget";
import { Preloader } from "./Preloader";

function ShellFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { ready } = useCms();
  const [bootDone, setBootDone] = useState(false);
  const isAdmin = pathname?.startsWith("/app") || pathname?.startsWith("/admin");

  if (isAdmin) {
    return (
      <main id="main-content" className="relative min-h-screen bg-[var(--bg-alabaster)]">
        {children}
      </main>
    );
  }

  // Never render public pages with build-time default demo data!
  // On cPanel `/public/index.php`, `window.__PORTFOLIO_CMS__` resolves synchronously
  // in `useLayoutEffect` before paint; on other hosts `/api/cms` resolves first.
  // Once ready, the real site mounts UNDER the preloader, which then lifts away
  // for a smooth cinematic reveal instead of a hard cut.
  return (
    <>
      {(ready || bootDone) && (
        <>
          <LenisBridge />
          <Header />
          <main id="main-content" className="relative min-h-screen">
            {children}
          </main>
          <Footer />
          <FloatingContactWidget />
          <div aria-hidden="true" className="paper-grain" />
        </>
      )}
      {!bootDone && <Preloader ready={ready} onDone={() => setBootDone(true)} />}
    </>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <CmsProvider>
      <SiteHeadSync />
      <ShellFrame>{children}</ShellFrame>
    </CmsProvider>
  );
}
