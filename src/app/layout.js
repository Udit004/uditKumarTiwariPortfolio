// app/layout.js
import { Inter, JetBrains_Mono, Space_Grotesk, Caveat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ClientLayout from "./layout-client";
import { SITE, OPEN_GRAPH } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  fallback: ["monospace"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

// Handwritten-style font for the "signature" line in the About section
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
  fallback: ["cursive"],
});

const fontVariables = [inter, jetbrainsMono, spaceGrotesk, caveat]
  .map((font) => font.variable)
  .join(" ");

export const viewport = {
  themeColor: "#05020d",
  width: "device-width",
  initialScale: 1,
};

// No canonical or og:url here: child pages would inherit them.
export const metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "Udit Kumar Tiwari",
    "Udit Tiwari",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js",
    "Web Developer India",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: OPEN_GRAPH,
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [SITE.ogImage.url],
    creator: "@uditkrtiwari",
  },
};

// Sitewide entities: the website and the person behind it.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: SITE.name,
      // Order = preference. The lowercase domain stays last as a backup.
      alternateName: [SITE.shortName, SITE.domain],
      description: SITE.description,
      publisher: { "@id": `${SITE.url}/#person` },
      inLanguage: "en-US",
    },
    {
      "@type": "Person",
      "@id": `${SITE.url}/#person`,
      name: SITE.name,
      alternateName: [SITE.shortName, "uditkrtiwari"],
      url: `${SITE.url}/`,
      image: {
        "@type": "ImageObject",
        "@id": `${SITE.url}/#personImage`,
        url: `${SITE.url}/assets/udit-kumar-tiwari.jpg`,
        contentUrl: `${SITE.url}/assets/udit-kumar-tiwari.jpg`,
        caption: SITE.ogImage.alt,
        width: 1200,
        height: 1200,
      },
      jobTitle: "Full Stack Developer & AI Specialist",
      description:
        "Full Stack Developer specializing in React, Next.js, and AI-powered web applications.",
      sameAs: [
        "https://github.com/Udit004",
        "https://www.linkedin.com/in/udit-kumar-tiwari-2b2a15216",
        "https://www.instagram.com/uditkumar_004/",
        "https://twitter.com/UditKrTiwari",
      ],
      knowsAbout: [
        "React.js",
        "Next.js",
        "Node.js",
        "Full Stack Development",
        "Artificial Intelligence Applications",
        "Web Architecture",
        "JavaScript",
        "TypeScript",
        "Tailwind CSS",
      ],
    },
  ],
};

// Runs before first paint to prevent a theme flash.
const themeScript = `
(function() {
  try {
    var savedTheme = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = savedTheme ? savedTheme === 'dark' : prefersDark;
    document.documentElement.classList.toggle('dark', isDark);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    // The theme script edits <html>'s class before React hydrates,
    // so the hydration warning is suppressed on this element.
    <html lang="en" className="dark" style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${fontVariables} antialiased font-sans`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-purple-600 focus:text-white focus:text-sm focus:font-medium focus:outline-none focus:ring-2 focus:ring-purple-300"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        <ClientLayout>{children}</ClientLayout>

        {/* Defer analytics until first user interaction or post-TTI */}
        <Script id="delayed-analytics" strategy="lazyOnload">
          {`
            (function() {
              var loaded = false;
              function loadAnalytics() {
                if (loaded) return;
                loaded = true;
                var s = document.createElement('script');
                s.async = true;
                s.src = 'https://www.googletagmanager.com/gtag/js?id=G-YYB08TT5QT';
                document.head.appendChild(s);
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', 'G-YYB08TT5QT');

                (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, 'clarity', 'script', 'z48prtjxpy');
              }
              ['pointerdown', 'keydown', 'scroll'].forEach(function(ev) {
                window.addEventListener(ev, loadAnalytics, { once: true, passive: true });
              });
              setTimeout(loadAnalytics, 9000);
            })();
          `}
        </Script>
      </body>
    </html>
  );
}