import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Documentation — RichSon Plugins",
  description:
    "Everything you need to set up and configure RichSon plugins: installation, configuration, licensing, and troubleshooting.",
};

// Placeholder ringan — isi kategori & artikel menyusul (PRD §5).
const DOC_CATEGORIES = [
  {
    name: "Getting Started",
    desc: "Buying, licensing, and the member portal.",
  },
  {
    name: "Installation",
    desc: "Upload, restart, and license verification.",
  },
  {
    name: "Plugins",
    desc: "Tier & Honor, Crates, Daily Rewards.",
  },
  {
    name: "Addons",
    desc: "Expansions & add-on packs.",
  },
  {
    name: "Models & Builds",
    desc: "Ready-to-use packs and worlds.",
  },
  {
    name: "Licensing & Domains",
    desc: "How per-domain licenses work.",
  },
  {
    name: "Troubleshooting",
    desc: "Common issues and fixes.",
  },
];

export default function DocsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Docs"
        title="Documentation"
        subtitle="Everything you need to set up and configure RichSon plugins."
      />

      <section className="bg-ink-950 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-pixel text-[9px] uppercase tracking-[0.2em] text-mango">
                  Categories
                </span>
                <h2 className="mt-5 font-display text-3xl font-bold text-white md:text-5xl">
                  Browse the docs
                </h2>
              </div>
              <p className="max-w-sm text-base leading-relaxed text-white/50">
                Guides and references are being written. Each category will
                link to full articles.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DOC_CATEGORIES.map((cat, i) => (
              <Reveal key={cat.name} delay={(i % 3) * 90}>
                <Link
                  href="#"
                  className="group block h-full rounded-[1.75rem] bg-white/5 p-1.5 ring-1 ring-white/10 transition-all duration-700 ease-spring hover:ring-white/25"
                >
                  <div className="flex h-full flex-col rounded-[calc(1.75rem-0.375rem)] bg-ink-900 p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                    <h3 className="font-display text-lg font-bold text-white">
                      {cat.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/50">
                      {cat.desc}
                    </p>
                    <span className="mt-6 flex items-center gap-2 text-sm font-semibold text-mango">
                      Coming soon
                      <ArrowRightIcon
                        size={14}
                        className="transition-transform duration-700 ease-spring group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}