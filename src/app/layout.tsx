import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Listas de Compras - Kraemer Supermercados",
  description: "Organize suas compras no Kraemer Supermercados de forma simples e eficiente",
  keywords: ["listas de compras", "Kraemer", "supermercado", "compras de mercado", "organização", "shopping list"],
  authors: [{ name: "Kraemer Supermercados" }],
  openGraph: {
    title: "Listas de Compras - Kraemer Supermercados",
    description: "Organize suas compras no Kraemer Supermercados de forma simples e eficiente",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Listas de Compras - Kraemer Supermercados",
    description: "Organize suas compras no Kraemer Supermercados de forma simples e eficiente",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Kraemer Listas",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#2563eb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body
        className="antialiased bg-background text-foreground"
      >
        {children}
        <Toaster />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').then(function(registration) {
                    console.log('ServiceWorker registration successful with scope: ', registration.scope);
                  }, function(err) {
                    console.log('ServiceWorker registration failed: ', err);
                  });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
