import React from "react";
import Header from "./sections/Header/Header.jsx";
import Hero from "./sections/Hero/Hero.jsx";
import Work from "./sections/Work/Work.jsx";
import Studio from "./sections/Studio/Studio.jsx";
import Playground from "./sections/Playground/Playground.jsx";
import Footer from "./sections/Footer/Footer.jsx";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Studio />
        <Playground />
      </main>
      <Footer />
    </>
  );
}
