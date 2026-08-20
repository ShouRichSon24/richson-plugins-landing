"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { SOCIAL_LINKS } from "@/lib/data";
import { trackDiscord } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import {
  CartIcon,
  ChevronDownIcon,
  DiscordIcon,
  MenuIcon,
  UserIcon,
} from "@/components/icons";

// Z-index discipline (skill §6): navbar = z-40, overlay/modal/drawer = z-50.
// TODO: href docs/about/help/blog & portal member — halaman di luar scope PRD §6.
const NAV_LINKS = [
  { label: "Docs", href: "/docs" },
  { label: "About Us", href: "/about" },
  { label: "Help", href: "/help" },
  { label: "Blog", href: "/blog" },
];

const DROPDOWN_ITEMS = [
  { label: "All Products", href: "/products", hint: "Plugins + addons + builds" },
  { label: "Addons", href: "/products#addons", hint: "Expansions & add-on packs" },
  { label: "Models", href: "/products#models", hint: "Ready-to-use model packs" },
  { label: "Builds", href: "/products#builds", hint: "Spawns & arenas" },
];

export default function Navbar() {
  const { count, openCart } = useCart();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40">
        <div className="rounded-b-[1.25rem] border-b border-white/10 bg-ink-950/85 backdrop-blur-xl">
          <nav
            aria-label="Main navigation"
            className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6"
          >
            {/* Logo */}
            <Link
              href="/"
              className="group flex shrink-0 items-center"
              aria-label="RichSon Plugins — home"
            >
              <Image
                src="/logo_navbar.png"
                alt=""
                width={2160}
                height={504}
                priority
                className="h-8 w-auto transition-transform duration-700 ease-spring group-hover:scale-[1.03] md:h-9"
              />
            </Link>

            {/* Desktop nav */}
            <div className="hidden items-center gap-0.5 lg:flex">
              <div
                className="relative"
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  onMouseEnter={() => setDropdownOpen(true)}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="menu"
                  className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-white/80 transition-colors duration-300 ease-spring hover:text-white"
                >
                  Products
                  <ChevronDownIcon
                    size={14}
                    className={cn(
                      "transition-transform duration-500 ease-spring",
                      dropdownOpen && "rotate-180",
                    )}
                  />
                </button>

                <div
                  className={cn(
                    "absolute left-0 top-full pt-3 transition-all duration-500 ease-spring",
                    dropdownOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible -translate-y-3 opacity-0",
                  )}
                >
                  <div className="w-72 overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 p-1.5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-2xl">
                    <p className="px-3 pb-1 pt-2 font-pixel text-[9px] uppercase tracking-[0.2em] text-white/40">
                      Shopping
                    </p>
                    {DROPDOWN_ITEMS.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setDropdownOpen(false)}
                        className="group/item flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors duration-300 ease-spring hover:bg-white/5"
                      >
                        <span>
                          <span className="block text-sm font-medium text-white/90">
                            {item.label}
                          </span>
                          <span className="block text-xs text-white/40">
                            {item.hint}
                          </span>
                        </span>
                        <span className="text-mango opacity-0 transition-opacity duration-300 ease-spring group-hover/item:opacity-100">
                          →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-white/80 transition-colors duration-300 ease-spring hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 md:gap-3">
              <a
                href={SOCIAL_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackDiscord("navbar")}
                className="group hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 transition-all duration-500 ease-spring hover:border-mango/60 hover:bg-mango/10 hover:text-mango md:flex"
              >
                <DiscordIcon size={16} />
                Discord
              </a>

              <Link
                href="/login"
                title="Log in to your member portal"
                aria-label="Log in / account"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-all duration-500 ease-spring hover:border-mango/60 hover:text-mango"
              >
                <UserIcon size={18} />
              </Link>

              <button
                type="button"
                onClick={openCart}
                aria-label={`Open cart — ${count} item${count !== 1 ? "s" : ""}`}
                className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-all duration-500 ease-spring hover:border-coral/70 hover:text-coral"
              >
                <CartIcon size={19} />
                {count > 0 && (
                  <span
                    className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 font-pixel text-[9px] text-ink-950"
                    style={{ background: "#d9626b" }}
                  >
                    {count}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
              >
                <MenuIcon size={20} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile overlay — selalu ter-mount agar transisi morph & stagger berjalan. */}
      <div
        aria-hidden={!mobileOpen}
        className={cn(
          "fixed inset-0 z-50 bg-ink-950/95 backdrop-blur-3xl transition-opacity duration-500 ease-spring lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex h-full flex-col px-6 pb-8 pt-5">
          <div className="flex items-center justify-between">
            <span className="font-pixel text-[10px] uppercase tracking-[0.24em] text-white/50">
              Menu
            </span>
            {/* Hamburger morph -> X */}
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5"
            >
              <span
                className={cn(
                  "absolute h-px w-5 bg-white transition-all duration-500 ease-spring",
                  mobileOpen
                    ? "rotate-45"
                    : "-translate-y-[4px] rotate-0",
                )}
              />
              <span
                className={cn(
                  "absolute h-px w-5 bg-white transition-all duration-500 ease-spring",
                  mobileOpen
                    ? "-rotate-45"
                    : "translate-y-[4px] rotate-0",
                )}
              />
            </button>
          </div>

          <nav aria-label="Mobile menu" className="mt-14 flex flex-col gap-1.5">
            {[
              ...DROPDOWN_ITEMS.map((d) => ({ label: d.label, href: d.href })),
              ...NAV_LINKS,
            ].map((link, i) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "font-display text-4xl font-semibold text-white transition-all duration-700 ease-spring hover:text-mango",
                  mobileOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-12 opacity-0",
                )}
                style={{
                  transitionDelay: mobileOpen ? `${120 + i * 70}ms` : "0ms",
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto flex flex-wrap items-center gap-3">
            <a
              href={SOCIAL_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackDiscord("mobile-menu");
                setMobileOpen(false);
              }}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/90"
            >
              <DiscordIcon size={16} />
              Discord
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openCart();
              }}
              className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink-950"
              style={{ background: "#d9626b" }}
            >
              <CartIcon size={16} />
              Cart {count > 0 ? `(${count})` : ""}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}