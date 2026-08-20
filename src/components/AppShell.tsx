"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import AuthNavbar from "@/components/AuthNavbar";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import MiniCartDrawer from "@/components/MiniCartDrawer";
import Navbar from "@/components/Navbar";
import { MARQUEE_ITEMS } from "@/lib/data";

// Shell rute-aware: halaman auth (/login, /register) memakai AuthNavbar minimal
// dan menonaktifkan Footer (fokus konversi, PRD §4.1); halaman lain memakai
// shell standar (marquee-top + Navbar + Footer).
const AUTH_ROUTES = ["/login", "/register"];

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAuth = AUTH_ROUTES.includes(pathname);

  return (
    <>
      {isAuth ? (
        <AuthNavbar />
      ) : (
        <>
          <Marquee
            items={MARQUEE_ITEMS}
            className="relative border-b border-white/10 bg-ink-950 text-mango"
          />
          <Navbar />
        </>
      )}
      <main id="main" className="overflow-x-clip">
        {children}
      </main>
      {!isAuth && <Footer />}
      <MiniCartDrawer />
    </>
  );
}