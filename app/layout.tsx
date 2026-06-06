import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bundle Profit Analyzer — Track Real Shopify Bundle Margins",
  description: "Analyze Shopify product bundles to reveal true profit margins after all fees, shipping, and component costs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c0620ed1-22f1-4b7c-aa54-6f623605ff99"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
