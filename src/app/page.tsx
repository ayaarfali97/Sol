import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedProducts />
        <WhySol />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function WhySol() {
  const pillars = [
    {
      title: "Considered materials",
      body: "Premium PU top, natural rubber base. Made to outlast the trend cycle.",
    },
    {
      title: "Quiet design",
      body: "Tone-on-tone embossing, warm colorways, and a logo you'd actually want on your floor.",
    },
    {
      title: "Built for daily practice",
      body: "Sized right, weighted right, easy to clean. Designed around how you actually move.",
    },
  ];
  return (
    <section id="why-sol" className="bg-sand/40 py-20 md:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.2em] text-ink/60">Why Sol</p>
        <h2 className="mt-3 max-w-2xl font-serif text-4xl tracking-tightish md:text-5xl">
          The quiet luxury of equipment you don't have to hide.
        </h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title}>
              <h3 className="font-serif text-2xl tracking-tightish">{p.title}</h3>
              <p className="mt-3 text-ink/75 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journal() {
  const entries = [
    {
      tag: "Practice",
      title: "Five minutes on the reformer, every morning.",
      excerpt:
        "A small ritual that compounds. How to make the first five minutes count when you don't have an hour.",
    },
    {
      tag: "Materials",
      title: "Why we chose PU over PVC.",
      excerpt:
        "A note on why our mats feel different underfoot — and why that matters past the first session.",
    },
    {
      tag: "Studio",
      title: "Designing a home studio without a studio.",
      excerpt:
        "A corner, a mat, and a way of seeing it. Building practice into the room you already live in.",
    },
  ];
  return (
    <section id="journal" className="bg-cream py-20 md:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-ink/60">Journal</p>
            <h2 className="mt-3 font-serif text-4xl tracking-tightish md:text-5xl">
              Notes on practice.
            </h2>
          </div>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {entries.map((e) => (
            <article key={e.title} className="group">
              <div className="aspect-[5/4] w-full overflow-hidden rounded-soft bg-gradient-to-br from-blush via-peach/40 to-sand" />
              <p className="mt-5 text-xs uppercase tracking-[0.18em] text-ink/55">
                {e.tag}
              </p>
              <h3 className="mt-2 font-serif text-2xl leading-snug tracking-tightish">
                {e.title}
              </h3>
              <p className="mt-3 text-ink/75 leading-relaxed">{e.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-sand/40 py-20 md:py-28">
      <div className="container-px mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/60">Stay close</p>
          <h2 className="mt-3 font-serif text-4xl tracking-tightish md:text-5xl">
            New colorways, quietly announced.
          </h2>
          <p className="mt-5 max-w-md text-ink/75 leading-relaxed">
            One email a season. New releases, restocks, and the occasional note on practice.
          </p>
        </div>
        <form className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            className="flex-1 rounded-full border border-ink/15 bg-cream px-5 py-3.5 text-sm text-ink placeholder:text-ink/40 focus:border-ink/40 focus:outline-none"
          />
          <button type="submit" className="btn-primary">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream py-12">
      <div className="container-px mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 text-sm text-ink/65 md:flex-row md:items-center">
        <p>© {new Date().getFullYear()} Sol. Made for daily practice.</p>
        <nav className="flex gap-6">
          <a href="#products" className="hover:text-ink">
            Shop
          </a>
          <a href="#why-sol" className="hover:text-ink">
            Why Sol
          </a>
          <a href="#journal" className="hover:text-ink">
            Journal
          </a>
          <a href="#contact" className="hover:text-ink">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
