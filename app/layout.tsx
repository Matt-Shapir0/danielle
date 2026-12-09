import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Danielle Goldman | Client Relations",
  description: "Danielle Goldman's experience in institutional client relations and asset management.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
