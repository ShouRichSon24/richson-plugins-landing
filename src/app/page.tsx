import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import FeaturedProducts from "@/components/FeaturedProducts";
import AddonsGrid from "@/components/AddonsGrid";
import { ModelsGrid, BuildsGrid } from "@/components/ModelsBuilds";

// Sitemap landing page (PRD §6):
// marquee-top -> navbar -> #hero(+marquee bawah) -> #trusted-by ->
// #featured-products -> #addons -> #models -> #builds -> footer(+marquee atas)
//
// PENDING §12.2 (keputusan bisnis): Models & Builds (F6, Could-have) —
// hapus/aktifkan kedua komponen berikut sesuai keputusan launch.
export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <FeaturedProducts />
      <AddonsGrid />
      <ModelsGrid />
      <BuildsGrid />
    </>
  );
}