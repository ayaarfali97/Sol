import Link from "next/link";
import { products } from "@/data/products";

export default function FeaturedProducts() {
  return (
    <section id="products" className="bg-cream py-20 md:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-ink/60">
              The collection
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-tightish md:text-5xl">
              Made to move with you.
            </h2>
          </div>
          <Link
            href="#products"
            className="hidden text-sm text-ink/70 underline underline-offset-4 hover:text-ink md:block"
          >
            View all
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative block overflow-hidden rounded-soft bg-sand transition hover:shadow-[0_30px_60px_-30px_rgba(61,54,49,0.25)]"
    >
      <div
        className="relative aspect-[4/5] w-full"
        style={{ background: product.heroBg }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/0 to-black/10" />
        <div className="absolute bottom-6 left-6 flex gap-1.5">
          {product.colors.slice(0, 6).map((c) => (
            <span
              key={c.name}
              className="h-3 w-3 rounded-full ring-1 ring-ink/15"
              style={{ background: c.swatch }}
              aria-label={c.name}
            />
          ))}
          {product.colors.length > 6 && (
            <span className="ml-1 text-[10px] text-ink/70">
              +{product.colors.length - 6}
            </span>
          )}
        </div>
        <div className="absolute right-6 top-6 rounded-full bg-cream/85 px-3 py-1 text-[11px] tracking-wide text-ink">
          {product.colors.length} colors
        </div>
      </div>
      <div className="flex items-end justify-between p-6">
        <div>
          <h3 className="font-serif text-2xl tracking-tightish">{product.name}</h3>
          <p className="mt-1 text-sm text-ink/70">{product.tagline}</p>
        </div>
        <p className="font-serif text-xl">${product.price}</p>
      </div>
    </Link>
  );
}
