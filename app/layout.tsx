import type { Metadata } from "next";
import { Josefin_Sans } from "next/font/google";
import "./globals.css";

const josefin = Josefin_Sans({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal"],
  display: "block",
  preload: true,
});

export const metadata: Metadata = {
  title: "Sukhavati — Ayurveda Wellness Retreat, Bali",
  description:
    "Award-winning Ayurvedic healing in a secluded Bali sanctuary. Personalised Rejuvenation Stays and Panchakarma programs in luxury private villas.",
  icons: { icon: "/img/favicon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={josefin.variable}>
      <body>{children}</body>
    </html>
  );
}
