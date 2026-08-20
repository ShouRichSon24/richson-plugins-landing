"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AuthFormField from "@/components/AuthFormField";
import { DiscordIcon } from "@/components/icons";
import { mergeGuestCartIntoAccount } from "@/context/CartContext";
import { trackDiscord } from "@/lib/analytics";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

// Form /register (PRD §4.3). Auth backend belum ada — UI + validasi client-side
// lengkap, submit di-stub: sukses -> merge guest cart -> redirect ke home/asal.
export default function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirm?: string;
    terms?: string;
  }>({});
  const [discordNote, setDiscordNote] = useState(false);

  const validate = () => {
    const next: typeof errors = {};
    if (!name.trim()) next.name = "Name is required.";
    if (!email.trim()) next.email = "Email is required.";
    else if (!EMAIL_RE.test(email.trim()))
      next.email = "Enter a valid email address.";
    if (!password) next.password = "Password is required.";
    else if (password.length < MIN_PASSWORD_LENGTH)
      next.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
    if (!confirm) next.confirm = "Please confirm your password.";
    else if (confirm !== password) next.confirm = "Passwords do not match.";
    if (!agreed) next.terms = "You must agree to the Terms of Service.";
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // Stub — backend auth belum ada (PRD §4.4). Auto sign-in akan disambungkan
    // ke endpoint register + session ketika backend tersedia.
    await mergeGuestCartIntoAccount();
    const nextPath = new URLSearchParams(window.location.search).get("next");
    router.push(nextPath?.startsWith("/") ? nextPath : "/");
  };

  const handleDiscord = () => {
    trackDiscord("register");
    setDiscordNote(true);
  };

  return (
    <div>
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-pixel text-[9px] uppercase tracking-[0.2em] text-plum">
        Account
      </span>
      <h1 className="mt-5 font-display text-4xl font-bold text-white md:text-4xl">
        Create your account
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-white/50">
        Join 2.5K+ Minecraft server owners running on RichSon systems.
      </p>

      {/* Discord CTA — paling atas (PRD §4.3) */}
      <button
        type="button"
        onClick={handleDiscord}
        className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-plum py-3 text-base font-bold text-white transition-all duration-500 ease-spring hover:scale-[1.01] active:scale-[0.98]"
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
          label="Name"
          type="text"
          value={name}
          onChange={setName}
          error={errors.name}
          placeholder="Your name"
          autoComplete="name"
        />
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
          placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
          autoComplete="new-password"
        />
        <AuthFormField
          label="Confirm Password"
          type="password"
          value={confirm}
          onChange={setConfirm}
          error={errors.confirm}
          placeholder="Re-enter your password"
          autoComplete="new-password"
        />

        {/* Checkbox wajib Terms & Privacy */}
        <div>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              aria-invalid={errors.terms ? true : undefined}
              aria-describedby={errors.terms ? "terms-error" : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-white/5 accent-plum"
            />
            <span className="text-sm leading-relaxed text-white/55">
              I agree to the{" "}
              <Link
                href="#"
                className="font-medium text-white/85 transition-colors duration-300 ease-spring hover:text-mango"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="#"
                className="font-medium text-white/85 transition-colors duration-300 ease-spring hover:text-mango"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.terms && (
            <p id="terms-error" className="mt-2 text-sm text-coral">
              {errors.terms}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="group mt-1 inline-flex w-full items-center justify-center rounded-full bg-ink-950 py-3 text-base font-bold text-white ring-1 ring-white/10 transition-all duration-500 ease-spring hover:bg-plum hover:ring-plum active:scale-[0.98]"
        >
          Create Account
        </button>
      </form>

      <p className="mt-6 text-sm text-white/50">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-mango transition-colors duration-300 ease-spring hover:text-plum"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}