import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rosyth Taxis | Reliable 24/7 Local Taxi & Airport Transfers",
  description: "Need a taxi in Rosyth, Dunfermline, or Edinburgh? Rosyth Taxis offers dependable 24-hour taxi services, airport transfers, and private hire. Book online or call 01383 410088.",
  keywords: "Rosyth taxis, taxi Rosyth, Dunfermline taxi, Edinburgh airport transfer, local taxi, book taxi online, Rosyth cab",
  openGraph: {
    title: "Rosyth Taxis | Reliable 24/7 Local Taxi & Airport Transfers",
    description: "Dependable 24-hour local taxi and airport transfers serving Rosyth, Dunfermline, Edinburgh, and surrounding areas. Card and cash accepted.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-bg-dark text-white antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
