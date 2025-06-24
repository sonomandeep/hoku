import { Analytics } from "@vercel/analytics/next";
import { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://tryhoku.com"),
  title: "Hoku Clipboard",
  description:
    "Keep your clipboard in sync across Mac, Windows, Linux and mobile — in real time, with zero setup.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        {children}

        <Analytics />
      </body>
    </html>
  );
}
