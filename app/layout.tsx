import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "goodthings® — Thoughtful things for everyday",
  description: "Thoughtful pieces for slower mornings, spontaneous plans, and all the lovely in-between.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
