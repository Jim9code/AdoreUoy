import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AdoreUoy — Don't just send a message. Give them a moment.",
  description:
    "Create a beautiful, personal digital experience for someone you love—one they'll want to open slowly and remember for a long time.",
  openGraph: {
    title: "AdoreUoy — Give Them a Moment",
    description:
      "Create a beautiful, personal digital experience for someone you love.",
    url: "https://adoreuoy.com",
    siteName: "AdoreUoy",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=DM+Sans:wght@300;400;500;600&family=Italiana&family=Manrope:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen bg-[#f4f0e8] text-[#2a1c1b]">
        {children}
      </body>
    </html>
  );
}
