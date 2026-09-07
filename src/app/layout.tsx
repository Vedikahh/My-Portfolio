import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vedika Bane - Full Stack Developer",
  description: "Computer Engineering student building scalable web applications and backend systems",
  openGraph: {
    title: "Vedika Bane - Full Stack Developer",
    description: "Computer Engineering student building scalable web applications",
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
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-background text-foreground antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
