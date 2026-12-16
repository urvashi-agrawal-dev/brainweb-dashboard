import Link from "next/link";
import { ChromeButton } from "@/components/site/ChromeButton";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import "./(site)/site.css";

export default function NotFound() {
  return (
    <div className="site">
      <SiteHeader />
      <main id="main" className="site-main">
        <section className="page-head" style={{ borderBottom: 0, paddingBottom: 120 }}>
          <div className="container">
            <p className="eyebrow">404</p>
            <h1>This page could not be found.</h1>
            <p>The link may be outdated. Try the homepage or the blog instead.</p>
            <div className="hero-ctas" style={{ justifyContent: "flex-start" }}>
              <Link href="/" className="btn btn-ghost btn-lg">Go to homepage</Link>
              <ChromeButton location="not-found" size="lg" />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
