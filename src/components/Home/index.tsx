import React from "react";
import Hero from "./Hero";
import Categories from "./Categories";
import FeaturedProducts from "./FeaturedProducts";
import Brands from "./Brands";
import StoreTypes from "./StoreTypes";

const Home = () => {
  return (
    <main>
      <Hero />
      <StoreTypes />
      <FeaturedProducts />
      <Categories />
      <Brands />
    </main>
  );
};

export default Home;
