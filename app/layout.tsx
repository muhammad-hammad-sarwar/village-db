import type { Metadata } from "next";
import { DM_Sans, Roboto_Slab } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "Village DB Food Mart",
    template: "%s | Village DB Food Mart",
  },
  description:
    "Everyday essentials, favorite snacks and fresh deli selections from your neighborhood store.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${robotoSlab.variable} h-full`}
    >
      <body className="min-h-full">
        {children}
        {/* Global toast notifications (order placement, auth notices, …) */}
        <Toaster
          position="top-center"
          toastOptions={{ duration: 4000 }}
        />
      </body>
    </html>
  );
}
