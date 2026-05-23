import { Lato, K2D } from "next/font/google";
import "./globals.css";

const latoSans = Lato({
  variable: "--font-lato-sans",
  subsets: ["latin"],
  weight: ["400", "700", "900"]
});

const k2dMono = K2D({
  variable: "--font-k2d-mono",
  subsets: ["latin"],
  weight: ["700"]
});

export const metadata = {
  title: "Zain A. Suliman",
  description: "Next.JS Frontend Web Developer.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${latoSans.variable} ${k2dMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
