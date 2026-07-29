import React from "react";
import { heroImage } from "../../../../data/homeData.js";
import styles from "./Hero.module.css";

export default function Hero() {
  const letters = ["z", "a", "j", "n", "o", "®"];

  return (
    <section className={styles.hero} id="top" data-home-hero>
      <div className={styles.brand} aria-label="Zajno" data-reveal data-home-msdf data-hero-hover>
        {letters.map((letter, index) => (
          <span key={`${letter}-${index}`} style={{ "--i": index }}>
            {letter}
          </span>
        ))}
      </div>
      <figure className={styles.image} data-parallax="42" data-home-media data-hero-hover>
        <img src={heroImage} alt="" />
      </figure>
      <button
        className={styles.showreel}
        type="button"
        aria-label="Watch Showreel"
        data-magnetic
        data-home-showreel
      >
        <span className={styles.playIcon} />
        <span>Watch Showreel</span>
        <span>2015-26</span>
      </button>
    </section>
  );
}
