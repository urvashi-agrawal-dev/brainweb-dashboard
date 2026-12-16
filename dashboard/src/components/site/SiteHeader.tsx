import Link from "next/link";
import { ChromeButton } from "./ChromeButton";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NAV_LINKS } from "./nav";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Logo />
        <nav className="site-nav" aria-label="Primary">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header-actions">
          <Link href="/dashboard" className="btn btn-ghost btn-sm">
            Open Dashboard
          </Link>
          <ChromeButton location="nav" label="Add to Chrome" size="sm" />
        </div>
        <MobileNav />
      </div>
    </header>
  );
}
