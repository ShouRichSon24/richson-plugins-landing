import Image from "next/image";
import Link from "next/link";

// Navbar minimal khusus halaman auth (PRD §4.1): logo kiri saja (klik -> home),
// tanpa menu/cart/account (mencegah loop saat user sedang proses auth).
// Tetap sticky, rounded-b, bg ink-950 — konsisten secara visual dengan Navbar utama.
export default function AuthNavbar() {
  return (
    <header className="sticky top-0 z-40">
      <div className="rounded-b-[1.25rem] border-b border-white/10 bg-ink-950/85 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6"
        >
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
        </nav>
      </div>
    </header>
  );
}