import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import "./site.css";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="site">
      <a href="#main" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main" className="site-main">{children}</main>
      <SiteFooter />
    </div>
  );
}
