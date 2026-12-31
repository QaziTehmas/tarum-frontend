import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata = {
  title: "Fomi — AI Image & Video Generation Studio | Tarum",
  description:
    "Create, edit, transform, enhance, and upscale images and videos using state-of-the-art AI models. Frontend technical assessment for Tarum / Fomi.art.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${plusJakartaSans.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-fomi-canvas text-fomi-ink transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
