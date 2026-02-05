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
  const [productCategories, setProductCategories] = useState<any[]>([]);
  const [serviceCategories, setServiceCategories] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/header");
        const data = await res.json();
        const { productCategories, serviceCategories } = data;

        setProductCategories(productCategories || []);
        setServiceCategories(serviceCategories || []);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <Providers>
      <div className="flex flex-col min-h-screen">
        <Header productCategories={productCategories} serviceCategories={serviceCategories} />
        <main className="flex-grow mt-[245px] md:mt-[170px] sm:mt-[140px]">
          {children}
        </main>
        <Footer />
        <Toaster position="top-center" />
      </div>
    </Providers>
  );
}
