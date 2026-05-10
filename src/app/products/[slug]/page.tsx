import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { getProduct, products } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) return { title: "Not found — Sol" };
  return {
    title: `${product.name} — Sol`,
    description: product.description,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  return (
    <>
      <Header />
      <main className="bg-cream pb-24">
        <nav className="container-px mx-auto max-w-7xl pt-8 text-sm text-ink/60">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>{" "}
          <span className="px-1.5">/</span>
          <Link href="/#products" className="hover:text-ink">
            Shop
          </Link>{" "}
          <span className="px-1.5">/</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="container-px mx-auto mt-8 grid max-w-7xl gap-12 md:grid-cols-2 md:gap-16">
          <div
            className="relative aspect-[4/5] w-full overflow-hidden rounded-soft"
            style={{ background: product.heroBg }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/0 to-black/10" />
            <div className="absolute right-6 top-6 rounded-full bg-cream/85 px-3 py-1 text-[11px] tracking-wide text-ink">
              {product.colors.length} colors
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-ink/60">
              {product.tagline}
            </p>
            <h1 className="mt-3 font-serif text-4xl tracking-tightish md:text-5xl">
              {product.name}
            </h1>
            <p className="mt-5 font-serif text-2xl">${product.price}</p>

            <p className="mt-8 text-ink/75 leading-relaxed">{product.description}</p>

            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.18em] text-ink/55">
                Colorways
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <span
                    key={c.name}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-cream px-3 py-1.5 text-xs text-ink/75"
                  >
                    <span
                      className="h-3 w-3 rounded-full ring-1 ring-ink/15"
                      style={{ background: c.swatch }}
                      aria-hidden
                    />
                    {c.name}
                  </span>
                ))}
              </div>
            </div>

            <button type="button" className="btn-primary mt-10 w-full sm:w-auto">
              Add to bag — ${product.price}
            </button>

            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-ink/55">
                  Details
                </p>
                <ul className="mt-3 space-y-2 text-sm text-ink/75">
                  {product.features.map((f) => (
                    <li key={f} className="leading-relaxed">
                      — {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-ink/55">
                  Specs
                </p>
                <dl className="mt-3 space-y-2 text-sm">
                  {product.specs.map((s) => (
                    <div key={s.label} className="flex justify-between gap-4">
                      <dt className="text-ink/60">{s.label}</dt>
                      <dd className="text-ink/85">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
