import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fuzail Portfolio",
  description: "Personal portfolio website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-[#0a0a0a]">
      <body className="bg-[#0a0a0a] text-gray-200">
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
