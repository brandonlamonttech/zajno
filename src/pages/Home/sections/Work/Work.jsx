import React from "react";
import { projects } from "../../../../data/homeData.js";
import styles from "./Work.module.css";

export default function Work() {
  return (
    <section className={styles.section} id="work">
      <div className={styles.intro} data-reveal data-home-section>
        <h2 className="split-title">
          Work <span aria-hidden="true">&#8599;</span>
        </h2>
        <p className="masked-copy">
          At Zajno, we know your time is precious, and that&apos;s why we prioritize simplicity and
          efficiency. Our team has the expertise and creativity to handle everything from research and
          planning to custom design and development, freeing you from the burden of micromanagement.
        </p>
        <span className={styles.years}>&copy;2015-26</span>
      </div>

      <ul className={styles.list}>
        {projects.map((project, index) => (
          <li key={project.no} data-reveal style={{ "--i": index }}>
            <a href={project.href} className={styles.card} data-tilt>
              <span className={styles.no}>{project.no}</span>
              <span className={styles.info}>
                <span className={styles.role}>{project.role}</span>
                <span className={styles.awards}>
                  {project.awards.map((award) => (
                    <span key={award}>{award}</span>
                  ))}
                </span>
              </span>
              <span className={styles.name}>
                <strong>{project.name}</strong>
                <em>{project.category}</em>
              </span>
              <span className={styles.thumb} data-home-media>
                <img src={project.image} alt="" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
