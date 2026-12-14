import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Goodthings | Considered products for everyday living",
  description: "Shop carefully selected clothing, accessories, and home products designed for everyday use.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
