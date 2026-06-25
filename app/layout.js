import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "TicketBari | Transit Booking System",
  description: "Book bus, train, launch & flight tickets easily",
};

export default function RootLayout({ children }) {
  return (
    // Add suppressHydrationWarning here
    <html lang="en" suppressHydrationWarning>
      <body className="bg-slate-50 text-slate-900 min-h-screen flex flex-col antialiased">
        <Toaster position="top-right" />
        <Navbar />
        <main className="flex-grow pt-4 pb-12">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}