import React from "react";
import { studioSlides } from "../../data/siteData.js";
import Header from "../Home/sections/Header/Header.jsx";
import Footer from "../Home/sections/Footer/Footer.jsx";
import styles from "./StudioPage.module.css";

export default function StudioPage() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <header className={styles.hero} data-reveal>
          <h1>
            <span>Studio</span>
            <span>2026©</span>
          </h1>
        </header>
        <section className={styles.about} data-reveal>
          <h2>About us</h2>
          <p>What makes us unique is not our design skills, tech stack, illustrations or motion design, or even our communication abilities. It’s our team members that truly make Zajno one of the best studios around.</p>
        </section>
        <section className={styles.slider} data-reveal>
          <div className={styles.track} data-drag-scroll>
            {studioSlides.map((slide, index) => (
              <img key={slide} src={slide} alt="" data-parallax={index % 2 ? "-28" : "32"} />
            ))}
          </div>
          <p>Party animals in the wild&nbsp;&nbsp; 01 / 04</p>
        </section>
        <section className={styles.copyGrid} data-reveal>
          <p>We believe in the power of honesty and openness. It’s what allows us to create beautiful and meaningful work that inspires others.</p>
          <p>Every day, we power up with caffeine and fuel, remembering our identity and mission. We partner with like-minded rebels and build work with teeth.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
