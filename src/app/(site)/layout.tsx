"use client";
import { useState, useEffect } from "react";
import "../css/euclid-circular-a-font.css";
import "../css/style.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";
import { Providers } from "@/app/providers";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  return (
    <Providers>
      <div className="flex flex-col min-h-screen">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white">
          <Header />
        </div>
        <main className="flex-grow mt-[160px] sm:mt-[80px]">
          {children}
        </main>
        <Footer />
        <Toaster position="top-center" />
      </div>
    </Providers>
  );
}
