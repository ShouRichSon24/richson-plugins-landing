import type { CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import { TRUSTED_SERVERS } from "@/lib/data";
import { cn } from "@/lib/utils";

// Trusted By (F3, §7.3): carousel logo server + avg players.
// - Auto-scroll horizontal, pause on hover (CSS utility marquee-track).
// - Nama server masih placeholder (§12.1) — ganti dengan logo resmi bila tersedia.
function ServerPill({
  name,
  avgPlayers,
}: {
  name: string;
  avgPlayers: number;
}) {
  return (
    <div className="shrink-0 rounded-2xl p-1 ring-1 ring-white/10 transition-transform duration-500 ease-spring hover:scale-[1.03]">
      <div className="flex items-center gap-4 rounded-xl bg-ink-900 px-5 py-3.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
        <span className="h-2.5 w-2.5 rounded-[3px] bg-mango" aria-hidden="true" />
        <span className="whitespace-nowrap text-sm font-semibold text-white/90">
          {name}
        </span>
        <span className="flex items-center gap-1.5 whitespace-nowrap font-pixel text-[9px] tracking-wider text-mango">
          {avgPlayers.toLocaleString()} avg
        </span>
      </div>
    </div>
  );
}

function Row({
  servers,
  reverse = false,
  duration = 42,
}: {
  servers: typeof TRUSTED_SERVERS;
  reverse?: boolean;
  duration?: number;
}) {
  const doubled = [...servers, ...servers];
  const style = { "--marquee-duration": `${duration}s` } as CSSProperties;
  return (
    <div className="overflow-hidden" aria-hidden="true">
      <div
        className={cn(
          "flex w-max items-center gap-4",
          reverse ? "marquee-track-reverse" : "marquee-track",
        )}
        style={style}
      >
        {doubled.map((s, i) => (
          <ServerPill key={`${s.name}-${i}`} {...s} />
        ))}
      </div>
    </div>
  );
}

export default function TrustedBy() {
  return (
    <section id="trusted-by" className="bg-ink-950 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-pixel text-[9px] uppercase tracking-[0.2em] text-mango">
              Social proof
            </span>
            <h2 className="mt-5 max-w-xl font-display text-3xl font-bold text-white md:text-5xl">
              Trusted by{" "}
              <span className="text-mango">2.5K+</span> Minecraft servers
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-white/50">
            From home survival servers to large networks — thousands of
            players online every day run on RichSon systems.
          </p>
        </Reveal>
      </div>

      <Reveal delay={120} className="mt-14 space-y-5">
        <Row servers={TRUSTED_SERVERS} duration={44} />
        <Row servers={[...TRUSTED_SERVERS].reverse()} reverse duration={52} />
      </Reveal>
    </section>
  );
}