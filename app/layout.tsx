import "@fontsource-variable/mona-sans/wdth.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";

const description =
  "Software engineer in Toronto. I work on payment systems at Scotiabank and build Franco, a free French course.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jabhandari.github.io"),
  title: "Juhi Bhandari, software engineer",
  description,
  alternates: { canonical: "/" },
  openGraph: { title: "Juhi Bhandari, software engineer", description, url: "/", type: "website", images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f5b8cc" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
