import { Playfair_Display, Inter, Dancing_Script } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const dancingScript = Dancing_Script({
  variable: "--font-handwritten",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Happy Birthday Sakshi ❤️",
  description:
    "A special birthday surprise made with love — just for the most amazing person in the world.",
  keywords: ["birthday", "love", "surprise", "Sakshi"],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${dancingScript.variable} antialiased`}
    >
      <body className="min-h-screen bg-cream overflow-x-hidden">{children}</body>
    </html>
  );
}
