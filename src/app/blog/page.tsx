import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Blog — RichSon Plugins",
  description:
    "Updates, guides, and behind-the-scenes from RichSon Plugins.",
};

// Placeholder ringan — filter, featured post & pagination menyusul (PRD §8).
const POSTS = [
  {
    tag: "Updates",
    title: "Tier & Honor System — Roadmap & What's Next",
    excerpt:
      "A look at the flagship plugin's roadmap and what the team is building next.",
    date: "Coming soon",
  },
  {
    tag: "Guides",
    title: "Setting Up Your First Paper Server",
    excerpt:
      "From zero to a running Paper server with RichSon plugins in minutes.",
    date: "Coming soon",
  },
  {
    tag: "Devlog",
    title: "Inside RichSon: How We Build Plugins",
    excerpt:
      "A peek into our workflow, tooling, and how we keep plugins fast and stable.",
    date: "Coming soon",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageBanner
        eyebrow="Blog"
        title="Updates, guides & devlogs"
        subtitle="News, tutorials, and behind-the-scenes from RichSon Plugins."
      />

      <section className="bg-ink-950 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-pixel text-[9px] uppercase tracking-[0.2em] text-mango">
                  Posts
                </span>
                <h2 className="mt-5 font-display text-3xl font-bold text-white md:text-5xl">
                  Latest from RichSon
                </h2>
              </div>
              <p className="max-w-sm text-base leading-relaxed text-white/50">
                First posts are on the way — check back soon.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {POSTS.map((post, i) => (
              <Reveal key={post.title} delay={(i % 3) * 90}>
                <article className="group flex h-full flex-col rounded-[1.75rem] bg-white/5 p-1.5 ring-1 ring-white/10 transition-all duration-700 ease-spring hover:ring-white/25">
                  <div className="flex h-full flex-col rounded-[calc(1.75rem-0.375rem)] bg-ink-900 p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center rounded-md bg-white/5 px-2 py-1 font-pixel text-[9px] uppercase tracking-[0.18em] text-mango">
                        {post.tag}
                      </span>
                      <span className="text-xs text-white/40">{post.date}</span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold leading-snug text-white">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/50">
                      {post.excerpt}
                    </p>
                    <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-mango">
                      Coming soon
                      <ArrowRightIcon
                        size={14}
                        className="transition-transform duration-700 ease-spring group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}