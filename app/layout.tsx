import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Reštaurácia Jašterka Hlohovec | Denné menu, pizza a rozvoz",
    template: "%s | Reštaurácia Jašterka Hlohovec",
  },
  description: "Moderná reštaurácia a pizzeria v Hlohovci s denným menu, rozvozom, rezerváciami a priestormi na oslavy.",
  openGraph: {
    title: "Reštaurácia Jašterka Hlohovec",
    description: "Denné menu, pizza, rozvoz a príjemné posedenie v Hlohovci.",
    images: ["/images/restaurant/hero-restaurant.jpg"],
    locale: "sk_SK",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sk"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
