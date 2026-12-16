import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Your BrainWeb analytics dashboard. Reads statistics directly from the BrainWeb extension installed in this browser.",
  alternates: { canonical: "/dashboard" },
  // Personal, data-driven view: nothing useful for search engines to index.
  robots: { index: false, follow: true },
};

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return children;
}
