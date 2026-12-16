// Every answer here reflects the extension's actual implementation (v0.4.1).
// Plain text so it can be reused verbatim in FAQPage structured data.

export const FAQS: { q: string; a: string }[] = [
  {
    q: "What is BrainWeb?",
    a: "BrainWeb is a free Chrome extension that shows how you spend your attention on X and LinkedIn. It measures your active time and counts the posts you actually see — split into text, image, video and article posts, and into organic versus sponsored content — then presents it in the extension popup and a dedicated dashboard.",
  },
  {
    q: "Is BrainWeb free?",
    a: "Yes. BrainWeb is currently free to use, with no paid plan, no trial and no account.",
  },
  {
    q: "Which platforms does BrainWeb support?",
    a: "BrainWeb currently tracks x.com and www.linkedin.com in Google Chrome on desktop. Other websites are not tracked, and BrainWeb does not run on mobile apps.",
  },
  {
    q: "Does BrainWeb collect my personal data?",
    a: "No. BrainWeb records numbers, not content: post counts, content types, organic and sponsored counts, and active seconds per platform and day. It does not store post text, messages, images, credentials or your browsing history, and the extension does not send your statistics to BrainWeb or any third party. To spot sponsored posts it checks the platform's own 'Promoted' or 'Sponsored' label on the page.",
  },
  {
    q: "Do I need an account?",
    a: "No. There is no sign-up, login or email. Install the extension and it starts working.",
  },
  {
    q: "How is active time measured?",
    a: "Time is counted only while an X or LinkedIn tab is the active tab in a focused Chrome window, the page is visible, and you have scrolled, clicked, typed or moved the mouse within the last 60 seconds. Counting stops when you switch tabs, leave the window, navigate away or go idle, so a tab left open in the background is not counted. A post counts as viewed once at least half of it has been on screen for about a second.",
  },
  {
    q: "Can I pause tracking?",
    a: "Yes. Use 'Pause tracking' in the extension popup or the tracking switch in the dashboard's Settings. While paused, BrainWeb records nothing. Resume whenever you like.",
  },
  {
    q: "Does BrainWeb block social media?",
    a: "No. BrainWeb does not block sites, set limits or send notifications. It gives you an honest picture of your habits and leaves the decisions to you.",
  },
  {
    q: "Where is my data stored?",
    a: "In your own browser, using Chrome's local extension storage for your current Chrome profile. It is not synced across devices or profiles. You can export it as CSV or JSON, or clear it, from the dashboard's Settings. Uninstalling the extension removes it.",
  },
  {
    q: "How can I suggest new features?",
    a: "Use the Feedback link in the footer to open an issue on GitHub, or leave a review on the Chrome Web Store listing. Suggestions from real users shape what gets built next.",
  },
];
