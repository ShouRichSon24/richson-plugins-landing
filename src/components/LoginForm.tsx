"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AuthFormField from "@/components/AuthFormField";
import { DiscordIcon } from "@/components/icons";
import { mergeGuestCartIntoAccount } from "@/context/CartContext";
import { trackDiscord } from "@/lib/analytics";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Form /login (PRD §4.2). Auth backend belum ada (PRD §4.4) — UI + validasi
// client-side lengkap, submit handler di-stub: validasi lulus -> panggil
// mergeGuestCartIntoAccount() (stub yang sudah ada) -> redirect ke halaman asal.
export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});
  const [discordNote, setDiscordNote] = useState(false);

  const validate = () => {
    const next: typeof errors = {};
    if (!email.trim()) next.email = "Email is required.";
    else if (!EMAIL_RE.test(email.trim()))
      next.email = "Enter a valid email address.";
    if (!password) next.password = "Password is required.";
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // Stub — backend auth belum ada (PRD §4.4). Setelah backend siap, ganti
    // blok ini dengan panggilan API login asli (pola sama seperti LicenseModal).
    await mergeGuestCartIntoAccount();
    const nextPath = new URLSearchParams(window.location.search).get("next");
    router.push(nextPath?.startsWith("/") ? nextPath : "/");
  };

  const handleDiscord = () => {
    trackDiscord("login");
    setDiscordNote(true);
  };

  return (
    <div>
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-pixel text-[9px] uppercase tracking-[0.2em] text-plum">
        Account
      </span>
      <h1 className="mt-5 font-display text-4xl font-bold text-white md:text-5xl">
        Welcome back
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-white/50">
        Log in to access your licenses, downloads, and member portal.
      </p>

      {/* Discord CTA — paling atas, paling menonjol (PRD §4.2) */}
      <button
        type="button"
        onClick={handleDiscord}
        className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-plum py-3 text-base font-bold text-white transition-all duration-500 ease-spring hover:scale-[1.01] active:scale-[0.98]"
      >
        <DiscordIcon size={18} />
        Continue with Discord
      </button>
      {discordNote && (
        <p className="mt-3 rounded-xl bg-white/5 px-4 py-3 text-xs leading-relaxed text-mango">
          Stub — Discord OAuth (backend auth §12.7) belum tersedia.
        </p>
      )}

      {/* Divider "or" */}
      <div className="my-6 flex items-center gap-4" role="separator" aria-label="or">
        <span className="h-px flex-1 bg-white/10" />
        <span className="font-pixel text-[9px] uppercase tracking-[0.2em] text-white/40">
          or
        </span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <AuthFormField
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
          placeholder="you@example.com"
          autoComplete="email"
        />
        <AuthFormField
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          placeholder="••••••••"
          autoComplete="current-password"
          hint={
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-white/50 transition-colors duration-300 ease-spring hover:text-mango"
            >
              Forgot password?
            </Link>
          }
        />

        <button
          type="submit"
          className="group mt-1 inline-flex w-full items-center justify-center rounded-full bg-ink-950 py-3 text-base font-bold text-white ring-1 ring-white/10 transition-all duration-500 ease-spring hover:bg-plum hover:ring-plum active:scale-[0.98]"
        >
          Log In
        </button>
      </form>

      <p className="mt-6 text-sm text-white/50">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-mango transition-colors duration-300 ease-spring hover:text-plum"
        >
          Register
        </Link>
      </p>
    </div>
  );
}