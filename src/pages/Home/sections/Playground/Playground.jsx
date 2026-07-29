import React from "react";
import { playgroundItems } from "../../../../data/homeData.js";
import styles from "./Playground.module.css";

export default function Playground() {
  return (
    <section className={styles.section}>
      <div className={styles.divider} aria-hidden="true" />
      <div className={styles.intro} data-reveal data-home-section>
        <h2 className="split-title">
          Playground Z15&trade; <span aria-hidden="true">&#8599;</span>
        </h2>
        <p className="masked-copy">
          We dare to be different: to experiment, innovate, bring things into being, and spark emotions
          in the hearts of people interacting with us. We proudly stand with our heads up in the midst
          of today&apos;s reality that is oversaturated with templated solutions, and we invite you to
          join us in creating something truly unique.
        </p>
      </div>

      <div className={styles.body}>
        <div className={styles.grid} data-drag-scroll data-reveal data-home-slider>
          {playgroundItems.map((item, index) => (
            <a href="#work" key={item.title} style={{ "--i": index }}>
              <span className={styles.image}>
                <img src={item.image} alt="" data-parallax={index % 2 ? "-18" : "24"} data-home-media />
              </span>
              <span className={styles.caption}>
                <span>{item.title}</span>
                <span>{item.meta}</span>
              </span>
            </a>
          ))}
        </div>
        <div className={styles.z15} aria-hidden="true">
          Z15
        </div>
      </div>
    </section>
  );
}
