import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChromeButton } from "@/components/site/ChromeButton";
import { DemoPreview } from "@/components/site/DemoPreview";
import { Faq } from "@/components/site/Faq";
import { FAQS } from "@/components/site/faq-data";
import { Icon, type IconName } from "@/components/site/Icons";
import { JsonLd } from "@/components/site/JsonLd";
import { ProductVideo } from "@/components/site/ProductVideo";
import { pageMetadata } from "@/lib/seo";
import {
  CHROME_STORE_URL,
  DEMO_VIDEO_ID,
  FOUNDER,
  SITE_DESCRIPTION,
  SITE_NAME,
  absoluteUrl,
} from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: { absolute: "BrainWeb — LinkedIn & X time tracker and content consumption tracker" },
  description: SITE_DESCRIPTION,
  path: "/",
});

const FEATURES: { icon: IconName; title: string; body: string; visual: React.ReactNode }[] = [
  {
    icon: "clock",
    title: "Active time tracking",
    body: "Understand how much time you actually spend engaging with X and LinkedIn. Only focused, visible tabs you’re interacting with are counted — not tabs idling in the background.",
    visual: (
      <div className="fv-time">
        <span className="fv-time-value">41m 12s</span>
        <span className="fv-time-row"><i className="dot-live" />Counting · active tab</span>
        <span className="fv-time-row is-off"><i />Paused · tab in background</span>
      </div>
    ),
  },
  {
    icon: "layers",
    title: "Content consumption breakdown",
    body: "See how many posts, videos, articles, images and text posts you consume. A post counts once it has been at least half on screen for about a second.",
    visual: (
      <div className="fv-bars">
        {[["Text", 49], ["Images", 26], ["Videos", 16], ["Articles", 9]].map(([label, pct]) => (
          <div key={label}><span>{label}</span><i><b style={{ width: `${pct}%` }} /></i></div>
        ))}
      </div>
    ),
  },
  {
    icon: "megaphone",
    title: "Organic vs. sponsored",
    body: "Understand how much of your feed consists of sponsored content, based on the platforms’ own “Promoted” and “Sponsored” labels.",
    visual: (
      <div className="fv-split">
        <div className="fv-split-bar"><b style={{ width: "88%" }} /><i style={{ width: "12%" }} /></div>
        <div className="fv-split-legend"><span><b />Organic 88%</span><span><i />Sponsored 12%</span></div>
      </div>
    ),
  },
  {
    icon: "split",
    title: "Platform-specific insights",
    body: "Compare your consumption habits across X and LinkedIn — time, posts and content mix for each, by day or over the last 7 or 30 days.",
    visual: (
      <div className="fv-platforms">
        <div><span>X</span><i><b style={{ width: "62%" }} /></i><em>62%</em></div>
        <div><span>LinkedIn</span><i><b className="is-linkedin" style={{ width: "38%" }} /></i><em>38%</em></div>
      </div>
    ),
  },
  {
    icon: "lock",
    title: "Privacy-first architecture",
    body: "Your consumption statistics stay in your browser. No account, no servers storing your activity, and no post text ever recorded.",
    visual: (
      <div className="fv-code" aria-hidden="true">
        <span className="fv-code-key">chrome.storage.local</span>
        <span>totalPosts: <b>146</b></span>
        <span>activeSeconds: <b>4320</b></span>
        <span className="fv-code-muted">{"// no post text, no URLs"}</span>
      </div>
    ),
  },
  {
    icon: "pause",
    title: "You’re in control",
    body: "Pause and resume tracking whenever you want from the popup or dashboard. Export your data as CSV or JSON, or clear it in one step.",
    visual: (
      <div className="fv-control" aria-hidden="true">
        <span className="fv-status"><i />Paused</span>
        <span className="fv-pill">Resume tracking</span>
        <span className="fv-pill is-muted">Export CSV</span>
      </div>
    ),
  },
];

const STEPS = [
  { title: "Install BrainWeb", body: "Add BrainWeb to Chrome from the official Chrome Web Store. No account or setup." },
  { title: "Browse normally", body: "Continue using X and LinkedIn as usual. BrainWeb works quietly in the background." },
  { title: "Understand your consumption", body: "Open your BrainWeb dashboard to explore your digital habits by day, platform and content type." },
];

const PRIVACY_POINTS: { icon: IconName; title: string; body: string }[] = [
  { icon: "database", title: "Local browser storage", body: "Statistics live in Chrome’s local extension storage, in your browser profile." },
  { icon: "user", title: "No account required", body: "No sign-up, no email, no login. Nothing to identify you." },
  { icon: "cloudOff", title: "No external analytics", body: "The extension makes no network requests — no telemetry, trackers or third-party analytics." },
  { icon: "ban", title: "No selling of data", body: "There is nothing to sell: your statistics never leave your browser." },
  { icon: "toggle", title: "User-controlled tracking", body: "Pause anytime, export your data, or clear it from the dashboard." },
];

export default function HomePage() {
  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    applicationCategory: "BrowserApplication",
    applicationSubCategory: "Digital wellbeing",
    operatingSystem: "Google Chrome (desktop)",
    url: absoluteUrl("/"),
    downloadUrl: CHROME_STORE_URL,
    installUrl: CHROME_STORE_URL,
    image: absoluteUrl("/brainweb-logo.png"),
    screenshot: absoluteUrl("/screens/dashboard-overview.webp"),
    softwareVersion: "0.4.1",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: [
      "Active time tracking on X and LinkedIn",
      "Post counts by content type: text, image, video, article",
      "Organic vs. sponsored content breakdown",
      "Platform-specific and daily analytics",
      "Pause and resume tracking",
      "Local browser storage, no account required",
    ],
    author: { "@type": "Person", name: FOUNDER.name, url: FOUNDER.website },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <JsonLd data={[softwareJsonLd, faqJsonLd]} />

      {/* HERO */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero-inner">
          <p className="eyebrow">Your feed. Your data. Your control.</p>
          <h1 id="hero-title" className="hero-title">
            Know what you consume.
            <span>Not just how long you scroll.</span>
          </h1>
          <p className="hero-lede">
            BrainWeb helps you understand your digital consumption habits on X and LinkedIn — from active time to
            the content you consume, without compromising your privacy.
          </p>
          <div className="hero-ctas">
            <ChromeButton location="hero" size="lg" />
            <a href="#how-it-works" className="btn btn-ghost btn-lg">
              See how it works <Icon name="arrowRight" size={16} />
            </a>
          </div>
          <ul className="trust-row" aria-label="Highlights">
            <li><Icon name="check" size={14} />No account required</li>
            <li><Icon name="check" size={14} />Local data storage</li>
            <li><Icon name="check" size={14} />Free to use</li>
          </ul>
        </div>
        <div className="container hero-visual">
          <DemoPreview />
          <p className="demo-note">
            Interactive preview with sample data — not your statistics. Your real numbers appear in your own dashboard
            after you install BrainWeb.
          </p>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="milestones" aria-labelledby="milestones-title">
        <div className="container">
          <h2 id="milestones-title" className="milestones-title">First week on the Chrome Web Store</h2>
          <dl className="milestone-grid">
            <div><dt>Installs in the first week</dt><dd>170+</dd></div>
            <div><dt>Store page views</dt><dd>507</dd></div>
            <div>
              <dt>Average rating at launch</dt>
              <dd>
                5.0
                <span className="stars" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" size={15} />)}
                </span>
              </dd>
            </div>
          </dl>
          <p className="milestones-note">
            Historical launch milestones from BrainWeb’s first week, not live figures. Five reviews, all 5-star, at
            the time.{" "}
            <a href={CHROME_STORE_URL} target="_blank" rel="noopener noreferrer" className="text-link">
              Read the reviews on the Chrome Web Store <Icon name="arrowUpRight" size={14} />
            </a>
          </p>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="section" aria-labelledby="problem-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">The missing half of screen time</p>
            <h2 id="problem-title">You’re tracking your screen time. But what about your digital diet?</h2>
            <p>
              Screen time tools tell you how long a site was open. They can’t tell you whether that hour was spent
              reading thoughtful articles, watching videos or scrolling past ads. BrainWeb looks at what you actually
              consumed, so the number finally means something.
            </p>
          </div>

          <div className="compare">
            <div className="compare-card">
              <div className="compare-head">
                <span className="compare-kicker">Traditional screen time</span>
                <h3>Tells you how long</h3>
              </div>
              <ul className="compare-rows">
                <li><span>linkedin.com</span><i><b style={{ width: "100%" }} /></i><em>1h 12m</em></li>
                <li><span>x.com</span><i><b style={{ width: "71%" }} /></i><em>51m</em></li>
              </ul>
              <ul className="compare-gaps">
                <li><Icon name="x" size={14} />What kind of content?</li>
                <li><Icon name="x" size={14} />How much was sponsored?</li>
                <li><Icon name="x" size={14} />Were you engaged, or was the tab just open?</li>
              </ul>
            </div>

            <div className="compare-card is-brainweb">
              <div className="compare-head">
                <span className="compare-kicker">BrainWeb</span>
                <h3>Shows you what</h3>
              </div>
              <div className="compare-stats">
                <div><strong>2h 03m</strong><span>active time</span></div>
                <div><strong>312</strong><span>posts viewed</span></div>
                <div><strong>11%</strong><span>sponsored</span></div>
              </div>
              <div className="compare-mix" aria-hidden="true">
                <b style={{ width: "48%" }} /><b style={{ width: "25%" }} /><b style={{ width: "17%" }} /><b style={{ width: "10%" }} />
              </div>
              <p className="compare-mix-legend">
                <span><i className="c1" />Text 48%</span><span><i className="c2" />Images 25%</span>
                <span><i className="c3" />Video 17%</span><span><i className="c4" />Articles 10%</span>
              </p>
              <ul className="compare-gaps is-good">
                <li><Icon name="check" size={14} />Only engaged, focused time is counted</li>
                <li><Icon name="check" size={14} />Split by platform and by day</li>
              </ul>
            </div>
          </div>
          <p className="fineprint">Illustrative example.</p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section section-alt" id="features" aria-labelledby="features-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Features</p>
            <h2 id="features-title">Everything you need to see your habits clearly</h2>
            <p>A LinkedIn time tracker, an X usage tracker and a content consumption tracker — in one lightweight extension.</p>
          </div>
          <ul className="feature-grid">
            {FEATURES.map((feature) => (
              <li key={feature.title} className="feature">
                <div className="feature-visual" aria-hidden="true">{feature.visual}</div>
                <div className="feature-text">
                  <h3><Icon name={feature.icon} size={17} />{feature.title}</h3>
                  <p>{feature.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PRODUCT DEMO */}
      <section className="section" id="demo" aria-labelledby="demo-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Product</p>
            <h2 id="demo-title">See BrainWeb in action</h2>
            <p>Real screenshots of the BrainWeb extension popup and dashboard.</p>
          </div>

          {DEMO_VIDEO_ID && (
            <div className="demo-video">
              <ProductVideo youtubeId={DEMO_VIDEO_ID} />
            </div>
          )}

          <div className="shots">
            <figure className="shot shot-wide">
              <div className="shot-frame">
                <Image
                  src="/screens/dashboard-activity.webp"
                  alt="BrainWeb dashboard Activity view showing active time, posts viewed, most active platform, a daily active time chart and daily history."
                  width={1537}
                  height={848}
                  sizes="(min-width: 1100px) 760px, 100vw"
                />
              </div>
              <figcaption><b>Dashboard</b> Active time, posts viewed and daily history, filterable by period.</figcaption>
            </figure>
            <figure className="shot shot-popup">
              <div className="shot-pair">
                <div className="shot-frame">
                  <Image
                    src="/screens/popup-today.webp"
                    alt="BrainWeb extension popup showing today's content viewed, active time today and the per-platform breakdown."
                    width={500}
                    height={741}
                    sizes="(min-width: 1100px) 180px, 45vw"
                  />
                </div>
                <div className="shot-frame">
                  <Image
                    src="/screens/popup-week.webp"
                    alt="BrainWeb extension popup showing per-platform posts and videos, a last-7-days chart, lifetime totals and the pause tracking button."
                    width={497}
                    height={741}
                    sizes="(min-width: 1100px) 180px, 45vw"
                  />
                </div>
              </div>
              <figcaption><b>Extension popup</b> Today at a glance, the last 7 days, and pause tracking.</figcaption>
            </figure>
            <figure className="shot">
              <div className="shot-frame">
                <Image
                  src="/screens/content-breakdown.webp"
                  alt="Content breakdown panel listing counts of text posts, videos, articles and images."
                  width={914}
                  height={335}
                  sizes="(min-width: 1100px) 560px, 100vw"
                />
              </div>
              <figcaption><b>Content breakdown</b> Text, videos, articles and images.</figcaption>
            </figure>
            <figure className="shot">
              <div className="shot-frame">
                <Image
                  src="/screens/platform-comparison.webp"
                  alt="Platform comparison panel showing active time, posts and organic versus sponsored counts for X and LinkedIn."
                  width={555}
                  height={374}
                  sizes="(min-width: 1100px) 360px, 100vw"
                />
              </div>
              <figcaption><b>Platform comparison</b> Time share, organic and sponsored per platform.</figcaption>
            </figure>
          </div>
          <p className="fineprint">Screenshots captured from BrainWeb v0.4 during development, with the founder’s own data.</p>
          <div className="section-cta">
            <ChromeButton location="demo" />
            <Link href="/dashboard" className="text-link">Already installed? Open your dashboard <Icon name="arrowRight" size={14} /></Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section section-alt" id="how-it-works" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2 id="how-title">Up and running in under a minute</h2>
          </div>
          <ol className="steps">
            {STEPS.map((step, index) => (
              <li key={step.title} className="step">
                <span className="step-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3><span className="sr-only">Step {index + 1}: </span>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="section-cta">
            <ChromeButton location="how-it-works" />
          </div>
        </div>
      </section>

      {/* PRIVACY */}
      <section className="section" id="privacy" aria-labelledby="privacy-title">
        <div className="container privacy-layout">
          <div className="section-head is-left">
            <p className="eyebrow">Privacy</p>
            <h2 id="privacy-title">Your browsing habits belong to you.</h2>
            <p>
              BrainWeb is built so your activity never has to leave your computer. The extension counts and
              classifies posts on the page, stores only the resulting numbers in your browser, and your dashboard
              reads them directly from the extension.
            </p>
            <Link href="/privacy" className="text-link">Read the privacy policy <Icon name="arrowRight" size={14} /></Link>
          </div>

          <div className="privacy-side">
            <ol className="flow" aria-label="How your data flows">
              <li>
                <span className="flow-icon"><Icon name="browser" /></span>
                <div><b>X or LinkedIn tab</b><span>Counts visible posts and active time. Stores no post text.</span></div>
              </li>
              <li>
                <span className="flow-icon is-accent"><Icon name="database" /></span>
                <div><b>Your browser</b><span>Numbers saved in chrome.storage.local, in your profile only.</span></div>
              </li>
              <li>
                <span className="flow-icon"><Icon name="chart" /></span>
                <div><b>Your dashboard</b><span>Reads the numbers from the extension and shows them on your screen.</span></div>
              </li>
              <li className="is-blocked">
                <span className="flow-icon"><Icon name="cloudOff" /></span>
                <div><b>BrainWeb servers</b><span>None involved. The extension makes no network requests.</span></div>
              </li>
            </ol>
            <ul className="privacy-points">
              {PRIVACY_POINTS.map((point) => (
                <li key={point.title}>
                  <Icon name={point.icon} size={17} />
                  <div><b>{point.title}</b><span>{point.body}</span></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="section section-alt" aria-labelledby="founder-title">
        <div className="container founder">
          <p className="eyebrow" id="founder-title">Why BrainWeb exists</p>
          <blockquote>
            <p>
              I was spending hours on X and LinkedIn searching for opportunities and staying updated. Both platforms
              were always open in my browser, but I had no idea how much time I was actually spending or whether the
              content I consumed was valuable.
            </p>
            <p>So I built BrainWeb for myself. After using it personally, I decided to make it available to everyone.</p>
          </blockquote>
          <div className="founder-sig">
            <span className="founder-mark" aria-hidden="true">UA</span>
            <div>
              <b>Built by {FOUNDER.name}</b>
              <span>
                <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                {" · "}
                <a href={FOUNDER.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div className="section-head is-left">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title">Questions, answered</h2>
            <p>
              Something else? <Link href="/privacy" className="text-link">Read the privacy policy</Link> or use the
              feedback link at the bottom of the page.
            </p>
          </div>
          <Faq />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta" aria-labelledby="final-title">
        <div className="final-glow" aria-hidden="true" />
        <div className="container">
          <h2 id="final-title">Scroll smarter. Consume consciously.</h2>
          <p>Start understanding your digital habits today.</p>
          <div className="hero-ctas">
            <ChromeButton location="final-cta" size="lg" />
            <Link href="/dashboard" className="btn btn-ghost btn-lg">Open Dashboard</Link>
          </div>
        </div>
      </section>
    </>
  );
}
