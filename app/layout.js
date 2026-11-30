import "./globals.css";
import dynamic from "next/dynamic";
import Script from "next/script";
import { Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/layout/Footer/Footer";
import Navbar from "@/components/layout/Navbar/Navbar";
import { Toaster } from "sonner";

const FloatingActions = dynamic(() => import("@/components/layout/FloatingActions"));

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

export const metadata = {
  metadataBase: new URL("https://drdesigntech.com"),
  title: {
    default: "Dr. Design Technology - Website Design, App Development & Digital Marketing Agency",
    template: "%s | Dr. Design Technology",
  },
  description:
    "Dr. Design Technology (DDPL) is an ISO-certified IT services firm in Dehradun & Delhi offering custom web design, mobile app development, SEO, performance marketing, AI chatbots, and GIS solutions across India.",
  keywords: [
    "website design company dehradun",
    "mobile app development company",
    "digital marketing agency dehradun",
    "web development services india",
    "custom software development",
    "seo services india",
    "erp crm development",
    "ai chatbots",
    "gis geospatial solutions",
    "dr design technology",
    "ddpl",
  ],
  authors: [{ name: "Dr. Design Technology", url: "https://drdesigntech.com" }],
  creator: "Dr. Design Technology",
  publisher: "Dr. Design Technology",
  openGraph: {
    title: "Dr. Design Technology - Website Design, App Development & Digital Marketing Agency",
    description:
      "Empowering businesses with custom web design, iOS/Android mobile apps, enterprise ERPs, and data-driven digital marketing.",
    url: "https://drdesigntech.com",
    siteName: "Dr. Design Technology",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Design Technology - Website Design, App Development & Digital Marketing Agency",
    description:
      "Custom web development, mobile apps, enterprise ERPs, and performance marketing.",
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
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",

  verification: {
    google: "WGiEyhTVDZRSBQyUph4lRHzHJxErptE-TnWnCP7Qxpo",
  },
};

export const viewport = {
  themeColor: "#0b4db5",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('error', function(e) {
                if (e && e.message && /Loading chunk .* failed|Failed to fetch dynamically imported module/i.test(e.message)) {
                  if (!window.__chunkReloaded) {
                    window.__chunkReloaded = true;
                    window.location.reload();
                  }
                }
              });
            `,
          }}
        />
      </head>
      <body className={plusJakartaSans.className}>
        {/* Google Tag Manager / Ads */}
        <Script
          id="gtm-script"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MRG3MFWH"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>

        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1027300750422495');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1027300750422495&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        <div className="site flex flex-col min-h-screen overflow-x-clip">
          <Navbar />
          <main className="grow flex flex-col overflow-x-clip">
            {children}
          </main>
          <Footer />
          <FloatingActions />
          <Toaster position="bottom-right" richColors closeButton />
        </div>
      </body>
    </html>
  );
}
