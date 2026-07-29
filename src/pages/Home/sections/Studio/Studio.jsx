import React from "react";
import { services, stats, studioImage } from "../../../../data/homeData.js";
import styles from "./Studio.module.css";

export default function Studio() {
  return (
    <section className={styles.section} id="studio">
      <div className={styles.divider} aria-hidden="true" />
      <div className={styles.intro} data-reveal data-home-section>
        <h2 className="split-title">
          Studio <span aria-hidden="true">&#8599;</span>
        </h2>
        <p className="masked-copy">
          We&apos;re a digital design studio that&apos;s all about breaking the mold! We don&apos;t do
          boring websites or ordinary apps - we specialize in crafting the wildest, most unconventional
          digital experiences out there.
        </p>
      </div>

      <div className={styles.body} data-reveal>
        <img src={studioImage} alt="" data-parallax="-34" data-home-media />
        <div className={styles.lists}>
          <div data-reveal>
            <h3>Services:</h3>
            <ul>
              {services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h3>Stats:</h3>
            <ul>
              {stats.map((stat) => (
                <li key={stat}>{stat}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
