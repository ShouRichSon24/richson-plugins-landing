import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { DiscordIcon } from "@/components/icons";
import { SOCIAL_LINKS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Help Center — RichSon Plugins",
  description:
    "FAQs, troubleshooting, and support for RichSon plugins. Chat with us on Discord or check the docs.",
};

// Placeholder ringan — FAQ accordion & form kontak menyusul (PRD §6).
const FAQS = [
  {
    q: "How do I install a plugin after purchase?",
    a: "Download the .jar from the member portal, upload it to your server's /plugins folder, restart, and verify your license. Full guides are coming to the Docs.",
  },
  {
    q: "Can I use my license on multiple servers?",
    a: "One license is bound to one server/domain. Move it or add another server, and a new license is required. Details are being finalized.",
  },
  {
    q: "What is your refund policy?",
    a: "Refund policy details are being finalized and will be published here soon.",
  },
  {
    q: "My plugin isn't loading — what do I do?",
    a: "Check your server log for errors, make sure you're on Paper/Spigot, and reach out on Discord — we reply fast.",
  },
];

export default function HelpPage() {
  return (
    <>
      <PageBanner
        eyebrow="Help"
        title="How can we help?"
        subtitle="Answers to common questions, plus direct support on Discord."
      />

      <section className="bg-ink-950 py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-pixel text-[9px] uppercase tracking-[0.2em] text-mango">
              FAQ
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold text-white md:text-5xl">
              Frequently asked
            </h2>
          </Reveal>

          <div className="mt-12 space-y-4">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} delay={i * 70}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h3 className="font-display text-lg font-bold text-white">
                    {f.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/50">
                    {f.a}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className="mt-14">
            <div className="flex flex-col items-start gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-1.5">
              <div className="flex w-full flex-col items-start gap-4 rounded-[calc(2rem-0.375rem)] bg-ink-900 p-8 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Still stuck?
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-white/50">
                    The fastest way to get help is our Discord community.
                    Contact form is coming soon.
                  </p>
                </div>
                <a
                  href={SOCIAL_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-mango py-2.5 pl-6 pr-2.5 text-sm font-bold text-ink-950 transition-all duration-500 ease-spring hover:scale-[1.02] active:scale-[0.98]"
                >
                  Chat with us on Discord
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