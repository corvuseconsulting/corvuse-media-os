import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Corvuse Media OS",
  description:
    "A founder-led media operating system that recommends the next highest-leverage asset to create."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
