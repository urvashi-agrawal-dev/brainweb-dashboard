import Link from "next/link";
import { cacheLife } from "next/cache";
import { CHROME_STORE_URL, FEEDBACK_URL, FOUNDER } from "@/lib/site";
import { Logo } from "./Logo";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer-top">
          <div className="site-footer-brand">
            <Logo />
            <p>Know what you consume on X and LinkedIn. Private by design.</p>
          </div>
          <nav className="site-footer-links" aria-label="Footer">
            <div>
              <h2>Product</h2>
              <ul>
                <li><Link href="/#features">Features</Link></li>
                <li><Link href="/dashboard">Dashboard</Link></li>
                <li>
                  <a href={CHROME_STORE_URL} target="_blank" rel="noopener noreferrer" data-cta="footer">
                    Chrome Web Store
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2>Resources</h2>
              <ul>
                <li><Link href="/blog">Blog</Link></li>
                <li><Link href="/privacy">Privacy policy</Link></li>
                <li><a href={FEEDBACK_URL} target="_blank" rel="noopener noreferrer">Feedback</a></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="site-footer-bottom">
          <p>
            © <CopyrightYear /> BrainWeb. Built by{" "}
            <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer">{FOUNDER.name}</a>.
          </p>
          <p>Not affiliated with X Corp. or LinkedIn Corporation.</p>
        </div>
      </div>
    </footer>
  );
}
