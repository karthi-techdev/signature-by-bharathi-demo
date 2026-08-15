import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LuxuryNavbar } from "@/components/navbar/LuxuryNavbar";
import { LuxuryFooter } from "@/components/footer/LuxuryFooter";
import { WhatsAppConcierge } from "@/components/common/WhatsAppConcierge";
import { CurrencyProvider } from "@/components/common/CurrencyProvider";
import { WishlistProvider } from "@/components/common/WishlistProvider";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import { SchemaJsonLd } from "@/components/common/SchemaJsonLd";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://signaturebybharathi.com"),
  title: {
    default: "Signature by Bharathi | Luxury Designer Sarees & Bespoke Bridal Couture Chennai",
    template: "%s | Signature by Bharathi Haute Couture",
  },
  description:
    "Signature by Bharathi is Chennai's premier luxury couture brand founded by Sangeetha & Divya Bharathi. Specializing in handcrafted Organza sarees, bridal Zardozi, beaten Pitta embroidery, and celebrity red carpet styling with worldwide shipping.",
  keywords: [
    "Designer sarees Chennai",
    "Bridal sarees Chennai",
    "Luxury sarees India",
    "Custom designer sarees",
    "Hand embroidered sarees",
    "Bridal couture Chennai",
    "Celebrity designer sarees",
    "Signature by Bharathi",
    "Organza saree Chennai",
    "Tissue saree online",
    "Custom bridal blouse tailoring Chennai",
  ],
  authors: [{ name: "Sangeetha Bharathi & Divya Bharathi" }],
  creator: "Signature by Bharathi",
  publisher: "Signature by Bharathi Haute Couture",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://signaturebybharathi.com",
    siteName: "Signature by Bharathi",
    title: "Signature by Bharathi | Luxury Designer Sarees & Bespoke Bridal Couture",
    description:
      "Handcrafted luxury ethnic couture, celebrity styled sarees, and bespoke bridal trousseaus from Chennai, India. Worldwide express shipping.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "Signature by Bharathi Luxury Couture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Signature by Bharathi | Luxury Designer Sarees",
    description:
      "Handcrafted luxury ethnic couture & bespoke bridal sarees from Chennai, India.",
    images: ["https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${cormorant.variable} ${jakarta.variable} scroll-smooth`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var theme = localStorage.getItem('sbb_theme');
                if (theme === 'light') {
                  document.documentElement.classList.add('light');
                  document.documentElement.classList.remove('dark');
                  document.documentElement.setAttribute('data-theme', 'light');
                } else {
                  document.documentElement.classList.add('dark');
                  document.documentElement.classList.remove('light');
                  document.documentElement.setAttribute('data-theme', 'dark');
                }
              } catch (e) {
                document.documentElement.classList.add('dark');
              }
            `,
          }}
        />
        <SchemaJsonLd />
      </head>
      <body className="bg-[var(--bg-page)] text-[var(--text-primary)] font-sans antialiased min-h-screen flex flex-col transition-colors duration-300 selection:bg-[#C5A059] selection:text-white">
        <ThemeProvider>
          <CurrencyProvider>
            <WishlistProvider>
              <LuxuryNavbar />
              <main className="flex-1">{children}</main>
              <LuxuryFooter />
              <WhatsAppConcierge />
            </WishlistProvider>
          </CurrencyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
