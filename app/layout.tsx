import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Maminiaina Mercia — Développeur fullstack",
  description:
    "Portfolio de RAFANDEFERANA Maminiaina Mercia, développeur fullstack web et mobile : React Native, Next.js, NestJS, Laravel.",
  openGraph: {
    title: "Maminiaina Mercia — Développeur fullstack",
    description:
      "Développeur fullstack web et mobile — React Native, Next.js, NestJS, Laravel.",
    type: "profile",
    locale: "fr_FR",
    images: ["/portrait.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      // `data-theme` est posé par le script ci-dessous avant l'hydratation :
      // l'écart avec le HTML serveur est voulu, pas une erreur.
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body>
        {/* Applique le thème avant le premier rendu : évite l'éclair blanc. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
