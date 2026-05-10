import Link from "next/link";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-cream/85 backdrop-blur">
      <div className="container-px mx-auto flex h-16 max-w-7xl items-center justify-between">
        <Link href="/" aria-label="Sol home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-ink/80 md:flex">
          <Link href="/#products" className="hover:text-ink">
            Shop
          </Link>
          <Link href="/#why-sol" className="hover:text-ink">
            Why Sol
          </Link>
          <Link href="/#journal" className="hover:text-ink">
            Journal
          </Link>
          <Link href="/#contact" className="hover:text-ink">
            Contact
          </Link>
        </nav>
        <Link
          href="/#products"
          className="rounded-full border border-ink/15 px-4 py-2 text-xs font-medium tracking-wide text-ink transition hover:bg-sand"
        >
          Shop
        </Link>
      </div>
    </header>
  );
}
