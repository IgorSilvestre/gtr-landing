import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import localFont from "next/font/local";
import LenisProvider from "@/app/LenisProvider";
import "./globals.css";


const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-ibm-plex-sans",
});

const rockwell = localFont({
  src: [
    {
      path: "./fonts/Rockwell-Bold.woff",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/ROCK.woff",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-rockwell",
});

export const metadata: Metadata = {
  title: "GTR Investimentos",
  description: "",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" > 
      <body className={`${ibmPlexSans.variable} ${rockwell.variable} antialiased`}>
          <LenisProvider /> 
        {children}</body>
    </html>
  );
}
