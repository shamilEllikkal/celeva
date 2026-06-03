import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { AppSessionProvider } from "@/components/session-provider";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Celeva | Premium Celebrity Booking",
    template: "%s | Celeva",
  },
  description:
    "Discover, compare, and request world-class celebrities, creators, speakers, and performers for premium events.",
  openGraph: {
    title: "Celeva",
    description:
      "A premium entertainment concierge for celebrity booking and talent discovery.",
    siteName: "Celeva",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full bg-[color:var(--background)] text-[color:var(--ink)]">
        <AppSessionProvider>{children}</AppSessionProvider>
      </body>
    </html>
  );
}
