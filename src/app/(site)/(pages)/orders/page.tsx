import React from "react";

import { Metadata } from "next";
import MyOrders from "@/components/MyOrders";
export const metadata: Metadata = {
  title: "My Orders | ChapChap Mall",
  description: "This is My Orders page for ChapChap Mall",
  // other metadata
};

const Orders = () => {
  return (
    <main>
      <MyOrders />
    </main>
  );
};

export default Orders;
