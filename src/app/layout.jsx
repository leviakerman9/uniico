import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Uniico Glass India Pvt Ltd | Industrial Glass Manufacturing — Gwalior",
    template: "%s | Uniico Glass India",
  },
  description:
    "Leading glass manufacturing and processing company in Gwalior, Madhya Pradesh. Specialists in toughened glass, laminated glass, structural glazing, and architectural glass solutions for architects, builders, and contractors.",
  keywords: [
    "glass manufacturer Gwalior",
    "toughened glass India",
    "laminated glass",
    "structural glazing",
    "architectural glass",
    "glass processing Madhya Pradesh",
    "Uniico Glass",
    "industrial glass manufacturing",
    "float glass",
    "insulated glass units",
  ],
  authors: [{ name: "Uniico Glass India Pvt Ltd" }],
  creator: "Uniico Glass India Pvt Ltd",
  metadataBase: new URL("https://uniicoglass.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://uniicoglass.com",
    siteName: "Uniico Glass India Pvt Ltd",
    title: "Uniico Glass India Pvt Ltd | Industrial Glass Manufacturing",
    description:
      "Premium glass manufacturing and processing solutions. Toughened, laminated, structural and architectural glass — Gwalior, MP.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`} suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
