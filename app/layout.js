import "./globals.css";
import { brand } from "@/lib/brand";

export const metadata = {
  title: brand.name,
  description: brand.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
