import Home from "@/components/Home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ChapChap Mall",
  description: "This is Home for ChapChap Mall",
  // other metadata
};

export default function HomePage() {
  return (
    <>
      <Home />
    </>
  );
}
