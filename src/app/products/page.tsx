import ProductCatalog from "@/components/ProductCatalog";

export const metadata = {
  title: "All Products — RichSon Plugins",
  description:
    "Browse every plugin, addon, model, and build from RichSon Plugins.",
};

// /products — katalog terfilter: sidebar filter (ProductSidebar) + grid hasil
// filter (ProductCatalog). Komponen grid rich (FeaturedProducts/Addons/Models/
// Builds) tetap dipakai di homepage (src/app/page.tsx).
export default function ProductsPage() {
  return (
    <>
      <section className="bg-ink-950 pb-4 pt-16 md:pt-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-pixel text-[9px] uppercase tracking-[0.2em] text-mango">
            Catalog
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold text-white md:text-6xl">
            All Products
          </h1>
          <p className="mt-4 max-w-xl text-white/50">
            Filter by category, price, tags, and Minecraft version. Core plugins
            purchase directly; addons, models &amp; builds go through cart
            checkout.
          </p>
        </div>
      </section>

      <ProductCatalog />
    </>
  );
}