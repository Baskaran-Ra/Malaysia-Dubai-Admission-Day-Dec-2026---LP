
import { Bebas_Neue, Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { asset } from "@/lib/asset";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

// ========================================
// TRACKING CONFIGURATION
// ========================================

const GTM_ID = "GTM-59CXKZB8";
const GOOGLE_ADS_ID = "AW-16843173709";

// Replace with your actual Meta Pixel ID
const META_PIXEL_ID = "YOUR_META_PIXEL_ID";

export const metadata = {
  title: " Malaysia & Dubai Admission Day (Dec 2026) | PFEC Kolkata",
  icons: {
    icon: {
      url: asset("/PFEC-Favicon.webp"),
      type: "image/webp",
    },
    apple: asset("/PFEC-Favicon.webp"),
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export const viewport = {
  themeColor: "#100694",
};

export default function RootLayout({ children }) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${bebas.variable} ${montserrat.variable} scroll-smooth antialiased`}
    >
      <head>
        {/* ========================================
            GOOGLE TAG MANAGER
        ======================================== */}

        <Script
          id="google-tag-manager"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){
                w[l]=w[l]||[];
                w[l].push({
                  'gtm.start': new Date().getTime(),
                  event:'gtm.js'
                });
                var f=d.getElementsByTagName(s)[0],
                    j=d.createElement(s),
                    dl=l!='dataLayer'?'&l='+l:'';
                j.async=true;
                j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />

        {/* ========================================
            GOOGLE ADS GLOBAL TAG
        ======================================== */}

        <Script
          id="google-ads-library"
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="afterInteractive"
        />

        <Script
          id="google-ads-config"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];

              function gtag(){
                dataLayer.push(arguments);
              }

              gtag('js', new Date());

              gtag('config', '${GOOGLE_ADS_ID}');
            `,
          }}
        />

        {/* ========================================
            META FACEBOOK PIXEL
        ======================================== */}

        <Script
          id="meta-facebook-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {
                if(f.fbq)return;

                n=f.fbq=function(){
                  n.callMethod
                    ? n.callMethod.apply(n,arguments)
                    : n.queue.push(arguments)
                };

                if(!f._fbq)f._fbq=n;

                n.push=n;
                n.loaded=!0;
                n.version='2.0';
                n.queue=[];

                t=b.createElement(e);
                t.async=!0;
                t.src=v;

                s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s);

              }(window,document,'script',
                'https://connect.facebook.net/en_US/fbevents.js'
              );

              fbq('init', '${META_PIXEL_ID}');
              fbq('track', 'PageView');
            `,
          }}
        />

      </head>

      <body
        suppressHydrationWarning
        className="min-h-full bg-white font-sans text-ink"
      >
        {/* GOOGLE TAG MANAGER NOSCRIPT */}

        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{
              display: "none",
              visibility: "hidden",
            }}
            title="Google Tag Manager"
          />
        </noscript>

        {/* META PIXEL NOSCRIPT */}

        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>

        {/* WEBSITE CONTENT */}
        {children}
      </body>
    </html>
  );
}
