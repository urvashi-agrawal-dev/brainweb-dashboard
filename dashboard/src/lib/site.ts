// Central place for URLs and copy reused across the marketing site.

export const EXTENSION_ID = "cfgbifakngcommldcpanbjomajbklpon";

/** Every "Add to Chrome" button must use this exact URL. */
export const CHROME_STORE_URL = `https://chromewebstore.google.com/detail/${EXTENSION_ID}`;

/** Canonical origin. Override with NEXT_PUBLIC_SITE_URL if you add a custom domain. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://brainweb-dashboard.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "BrainWeb";
export const SITE_TAGLINE = "Know what you consume. Not just how long you scroll.";
export const SITE_DESCRIPTION =
  "BrainWeb is a free, privacy-first Chrome extension that tracks your active time and the content you consume on X and LinkedIn — posts, videos, articles, images and sponsored content — with all data stored locally in your browser.";

export const FOUNDER = {
  name: "Urvashi Agrawal",
  linkedin: "https://linkedin.com/in/uraviva/",
  github: "https://github.com/urvashi-agrawal-dev",
  website: "https://urvashi-agrawal.dev",
};

/** Where feature requests and bug reports go. */
export const FEEDBACK_URL = "https://github.com/urvashi-agrawal-dev/brainweb-dashboard/issues";

/**
 * YouTube ID of the product demo video. Leave null to hide the video block.
 * Example: "dQw4w9WgXcQ" (the part after ?v= in a YouTube URL).
 */
export const DEMO_VIDEO_ID: string | null = null;

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
