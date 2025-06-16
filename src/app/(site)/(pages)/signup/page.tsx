import Signup from "@/components/Auth/SignUp";
import React from "react";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Signup Page | ChapChap Mall",
  description: "This is Signup Page for ChapChap Mall",
  // other metadata
};

const SignupPage = () => {
  return (
    <main>
      <Signup />
    </main>
  );
};

export default SignupPage;
