import type { Metadata } from "next";
import CartProvider from "../components/cart-context";
import CartDrawer from "../components/cart-drawer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mithaas",
  description: "Fresh from the kadhai. At your door by noon.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-base">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@400&family=Hanken+Grotesk:wght@400;500&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;1,400&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: "if(location.search.includes('screenshot=1'))document.documentElement.setAttribute('data-screenshot','1')" }} />
        
      </head>
      <body className="bg-base text-ink font-body antialiased">
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
