import Link from "next/link";
import { profile } from "@/data/content";
import ThemeToggle from "./ThemeToggle";

/** Header for article and case study pages: name, one way back, theme switch. */
export default function SubHeader({ back }: { back: { href: string; label: string } }) {
  return (
    <header className="site-header is-scrolled">
      <nav className="container nav" aria-label="Main">
        <Link href="/" className="brand">
          {profile.name}
        </Link>
        <div className="nav-actions">
          <Link href={back.href} className="btn btn-ghost btn-sm">
            {back.label}
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
