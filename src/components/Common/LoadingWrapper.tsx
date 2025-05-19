"use client";

import { useState, useEffect } from "react";
import PreLoader from "./PreLoader";
import { Providers } from "@/app/providers";
import { CartModalProvider } from "@/app/context/CartSidebarModalContext";
import { ModalProvider } from "@/app/context/QuickViewModalContext";
import { PreviewSliderProvider } from "@/app/context/PreviewSliderContext";
import QuickViewModal from "./QuickViewModal";
import CartSidebarModal from "./CartSidebarModal";
import PreviewSliderModal from "./PreviewSliderModal";
import ScrollToTop from "./ScrollToTop";

export default function LoadingWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) {
    return <PreLoader />;
  }

  return (
    <Providers>
      <CartModalProvider>
        <ModalProvider>
          <PreviewSliderProvider>
            {children}
            <QuickViewModal />
            <CartSidebarModal />
            <PreviewSliderModal />
          </PreviewSliderProvider>
        </ModalProvider>
      </CartModalProvider>
      <ScrollToTop />
    </Providers>
  );
} 