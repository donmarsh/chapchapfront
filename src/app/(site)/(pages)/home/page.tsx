import React from "react";

import { Metadata } from "next";
import Home from "@/components/Home";
export const metadata: Metadata = {
  title: "Shop Page | ChapChap Mall",
  description: "This is Shop Page for ChapChap Mall",
  // other metadata
};

const HomePage = () => {
  return (
    <main>
      <Home />
    </main>
  );
};

export default HomePage;
