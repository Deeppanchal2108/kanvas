import type { Metadata } from "next";


import Script from "next/script";
import { Outfit, Poppins } from "next/font/google"

import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
}); 


const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: 'swap',
})

const poppins = Poppins({
  subsets: ["latin"],
  display: 'swap',
  weight: ["400", "600"],
  variable: "--font-poppins",
})


const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});


export const metadata: Metadata = {
  title: "Kanvas",
  description: "Similar to excildraw but much more too",

  openGraph: {
    title: "Kanvas",
    description: "Similar to excildraw but much more too",
    url: "https://kanvas.website",
    siteName: "Kanvas",
    images: [
      {
        url: "https://kanvas.website/og.png",
        width: 1200,
        height: 630,
        alt: "Kanvas preview",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Kanvas",
    description: "Similar to excildraw but much more too",
    images: ["https://kanvas.website/og.png"],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} ${poppins.variable}  antialiased `}>
      <body className="bg-secondary " >

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >

          {children}

          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id="6f25d587-4d36-45de-92d0-3089fca82604"
            strategy="afterInteractive"
          />

          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
