import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="container-px mx-auto grid max-w-7xl items-center gap-12 py-16 md:grid-cols-2 md:py-28">
        <div className="max-w-xl">
          <p className="mb-6 text-xs uppercase tracking-[0.2em] text-ink/60">
            Pilates, made beautiful
          </p>
          <h1 className="font-serif text-5xl leading-[1.05] tracking-tightish text-ink md:text-6xl lg:text-7xl">
            Move with the sun.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">
            Quietly luxurious mats and reformer pads, made for daily practice.
            Designed in warm tones, built to last beyond the trend.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="#products" className="btn-primary">
              Shop the collection
            </Link>
            <Link href="#why-sol" className="btn-ghost">
              Why Sol
            </Link>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-soft bg-blush md:aspect-[5/6]">
      <div className="absolute inset-0 bg-gradient-to-br from-blush via-peach/40 to-sand" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-center pb-12">
        <div
          aria-hidden
          className="h-[78%] w-20 rounded-t-full bg-gradient-to-b from-blush to-[#E5B7B1] shadow-[0_30px_50px_-25px_rgba(61,54,49,0.35)]"
          style={{ marginInlineEnd: "-30px", transform: "rotate(-8deg)" }}
        />
        <div
          aria-hidden
          className="h-[70%] w-24 rounded-t-full bg-gradient-to-b from-[#EDE4D6] to-[#D9C9B5] shadow-[0_30px_50px_-25px_rgba(61,54,49,0.35)]"
        />
      </div>
      <div className="absolute right-6 top-6 rounded-full bg-cream/80 px-4 py-1.5 text-xs tracking-wide text-ink">
        New · 8 colorways
      </div>
    </div>
  );
}
