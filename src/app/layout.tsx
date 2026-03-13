import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter", 
  display: "swap",
});

const manrope = Manrope({ 
  subsets: ["latin"],
  variable: "--font-manrope", 
  display: "swap",
});

export const metadata = {
  title: "RentalCar | Discover Your Perfect Ride",
  description: "Reliable and budget-friendly car rentals for any journey. Filter by brand, price, and mileage to find the best car for top trips.",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className={manrope.className}> 
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}