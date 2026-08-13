import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "./components/navbar";
import ScrollRefresh from "./components/scroll-refresh";
import SiteFooter from "./components/site-footer";
import SmoothScroll from "./components/smooth-scroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "M.D. Fresh Veg — Perfectly Preserved Freshness",
    template: "%s | M.D. Fresh Veg",
  },
  description:
    "Premium frozen vegetables & fruits, flash-frozen at the peak of harvest with advanced IQF technology — nutrition, colour and taste, sealed and locked at −18°C. Established 2010, Aligarh.",
  icons: { icon: "/images/logo-gfresh-mark.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <Navbar />
        <ScrollRefresh />
        <SmoothScroll>
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
