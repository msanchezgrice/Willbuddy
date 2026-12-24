import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { ClerkProvider } from "@clerk/nextjs";
import { siteConfig } from "@/lib/site";
import { Providers } from "./providers";
import "./globals.css";

const libreBaskerville = localFont({
  variable: "--font-heading",
  src: [
    { path: "./fonts/LibreBaskerville-Regular.woff2", weight: "400" },
    { path: "./fonts/LibreBaskerville-Bold.woff2", weight: "700" },
  ],
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/apple-icon.png`,
  description: siteConfig.description,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "support@mywillbuddy.com",
    url: `${siteConfig.url}/contact`,
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  publisher: { "@type": "Organization", name: siteConfig.name },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "estate planning",
    "Texas will",
    "online will",
    "guardianship",
    "power of attorney",
    "medical power of attorney",
    "HIPAA authorization",
    "estate plan for parents",
    "Texas guardianship designation",
    "WillBuddy",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  appleWebApp: {
    capable: true,
    title: siteConfig.name,
    statusBarStyle: "default",
  },
  // No title/description here: Next fills them from each page's own metadata.
  openGraph: {
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "WillBuddy: put your wishes in writing, one question at a time",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider afterSignOutUrl="/">
      <html lang="en" className={`${libreBaskerville.variable} h-full antialiased`}>
        <head>
          <script
            src="https://analytics.ahrefs.com/analytics.js"
            data-key="S+xmJrUNKoNEccYeMdhjvw"
            async
          />
        </head>
        <body className="min-h-full flex flex-col bg-[#FAF8F5] text-[#2D2A26]">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
            }}
          />
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2542612909548568');
window.dispatchEvent(new Event('willbuddy:meta-pixel-ready'));`}
          </Script>
          <Script
            async
            src="https://www.googletagmanager.com/gtag/js?id=G-T00BH5C80B"
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
var wbPath = window.location.pathname || '/';
var wbRoute = wbPath
  .replace(/^\\/session\\/[^/]+$/, '/session/[id]')
  .replace(/^\\/summary\\/[^/]+$/, '/summary/[id]')
  .replace(/^\\/share\\/[^/]+$/, '/share/[token]')
  .replace(/^\\/couple\\/join\\/[^/]+$/, '/couple/join/[token]')
  .replace(/^\\/couple\\/compare\\/[^/]+$/, '/couple/compare/[id]')
  .replace(/^\\/sign-in(?:\\/.*)?$/, '/sign-in')
  .replace(/^\\/sign-up(?:\\/.*)?$/, '/sign-up');
var wbLocation = window.location.origin + wbRoute;
gtag('set', { page_path: wbRoute, page_location: wbLocation });
gtag('config', 'G-T00BH5C80B', {'send_page_view': false, page_path: wbRoute, page_location: wbLocation});
gtag('config', 'AW-18323307402', {'send_page_view': false, page_path: wbRoute, page_location: wbLocation});
window.dispatchEvent(new Event('willbuddy:google-tag-ready'));`}
          </Script>
          <Providers>{children}</Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}
