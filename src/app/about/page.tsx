import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { CheckIcon, DiscordIcon, ShieldIcon, SparkleIcon } from "@/components/icons";
import { SOCIAL_LINKS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us — RichSon Plugins",
  description:
    "RichSon Plugins builds premium plugins, addons, models, and builds for Minecraft servers. Built by players, for players.",
};

// Placeholder ringan — stats & story menyusul (PRD §7).
const VALUES = [
  {
    icon: <CheckIcon size={18} />,
    title: "Lifetime updates",
    desc: "Buy once, keep every future update free.",
  },
  {
    icon: <ShieldIcon size={18} />,
    title: "1-minute setup",
    desc: "Drop the jar in, restart, and play.",
  },
  {
    icon: <SparkleIcon size={18} />,
    title: "Community-first",
    desc: "Built alongside the servers that run it.",
  },
  {
    icon: <DiscordIcon size={18} />,
    title: "Paper / Spigot native",
    desc: "Performance-first, plug & play.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        logo
        eyebrow="About Us"
        title="Built by players, for players"
        subtitle="RichSon Plugins makes premium tools for Minecraft server owners — so you can focus on growing your community instead of fighting your plugins."
      />

      <section className="bg-ink-950 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-pixel text-[9px] uppercase tracking-[0.2em] text-mango">
                  Why RichSon
                </span>
                <h2 className="mt-5 font-display text-3xl font-bold text-white md:text-5xl">
                  What we stand for
                </h2>
              </div>
              <p className="max-w-sm text-base leading-relaxed text-white/50">
                More details about our story and team are coming soon.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={(i % 4) * 70}>
                <div className="flex h-full flex-col rounded-[1.75rem] bg-white/5 p-1.5 ring-1 ring-white/10 transition-all duration-700 ease-spring hover:ring-white/25">
                  <div className="flex h-full flex-col rounded-[calc(1.75rem-0.375rem)] bg-ink-900 p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-mango">
                      {v.icon}
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold text-white">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/50">
                      {v.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className="mt-14">
            <div className="flex flex-col items-start gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-1.5">
              <div className="flex w-full flex-col items-start gap-4 rounded-[calc(2rem-0.375rem)] bg-ink-900 p-8 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Join our community
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-white/50">
                    Get support, plugin requests, and early previews on
                    Discord.
                  </p>
                </div>
                <a
                  href={SOCIAL_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-mango py-2.5 pl-6 pr-2.5 text-sm font-bold text-ink-950 transition-all duration-500 ease-spring hover:scale-[1.02] active:scale-[0.98]"
                >
                  Join Discord
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-950 text-mango">
                    <DiscordIcon size={15} />
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}