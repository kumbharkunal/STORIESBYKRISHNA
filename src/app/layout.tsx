import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Tiro_Devanagari_Marathi } from "next/font/google";
import { brand, flags, siteUrl } from "@/content/site";
import "./globals.css";

// Fontshare files are fetched by scripts/fetch-fonts.mjs (ITF FFL 2.0: no public-repo redistribution).
const zodiak = localFont({
  src: "../fonts/Zodiak-Variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-zodiak",
  display: "swap",
  preload: true, // the only preloaded face: the masthead
  adjustFontFallback: "Times New Roman",
});

const zodiakItalic = localFont({
  src: "../fonts/Zodiak-VariableItalic.woff2",
  weight: "100 900",
  style: "italic",
  variable: "--font-zodiak-italic",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

const satoshi = localFont({
  src: "../fonts/Satoshi-Variable.woff2",
  weight: "300 900",
  variable: "--font-satoshi",
  display: "swap",
  preload: false,
  adjustFontFallback: "Arial",
});

const tiro = Tiro_Devanagari_Marathi({
  weight: "400",
  subsets: ["devanagari"],
  variable: "--font-tiro",
  display: "swap",
  preload: false,
});

const FONTS_LATE = `try{var d=document.documentElement,l=function(){d.classList.add("fonts-late")};
if(d.classList.contains("seen")){l()}else{var P=window.PerformanceObserver,t=setTimeout(l,4000);
if(P&&P.supportedEntryTypes&&P.supportedEntryTypes.indexOf("largest-contentful-paint")>-1){
new P(function(_,o){o.disconnect();clearTimeout(t);setTimeout(l,0)}).observe({type:"largest-contentful-paint",buffered:true})}
else{addEventListener("load",function(){clearTimeout(t);l()})}}}catch(e){document.documentElement.classList.add("fonts-late")}`;

const title = `${brand.fullName} · Wedding photography & films, Maharashtra`;
const description =
  "Wedding and pre-wedding photography and films by Krishna Ghodmare in Maharashtra. Capturing moments that last a lifetime.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  // Demo uses the client's photos before sign-off: no indexing until flags.indexable flips.
  robots: flags.indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: brand.fullName,
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0B0908",
  viewportFit: "cover",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${zodiak.variable} ${zodiakItalic.variable} ${satoshi.variable} ${tiro.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Before first paint: skip the preloader on return visits (it is also hidden by CSS under reduced motion). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('sbk-seen')){document.documentElement.classList.add('seen')}}catch(e){}",
          }}
        />
        {/* The decorative faces (globals.css, .fonts-late) wait for the first contentful frame,
            so the hero print and the two text faces get the connection to themselves.
            Return visits have them cached and apply them at once. */}
        <script dangerouslySetInnerHTML={{ __html: FONTS_LATE }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
