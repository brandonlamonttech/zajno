import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact" data-reveal>
      <div className={styles.divider} aria-hidden="true" />
      <a className={styles.logo} href="/" aria-label="Zajno home">
        zajno&reg;
      </a>
      <nav aria-label="Footer navigation">
        <a href="/work">Work</a>
        <a href="/studio">Studio</a>
        <a href="/contact">Contact</a>
      </nav>
      <span>&copy;zajno 2026</span>
      <nav aria-label="Social links">
        <a href="https://www.instagram.com/zajno" target="_blank" rel="noreferrer">
          Instagram
        </a>
        <a href="https://twitter.com/ZajnoCrew" target="_blank" rel="noreferrer">
          Twitter
        </a>
        <a href="https://www.linkedin.com/company/zajno" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href="https://clutch.co/profile/zajno" target="_blank" rel="noreferrer">
          Clutch
        </a>
        <a href="https://dribbble.com/zajno" target="_blank" rel="noreferrer">
          Dribbble
        </a>
        <a href="https://www.behance.net/zajno_crew" target="_blank" rel="noreferrer">
          Behance
        </a>
      </nav>
    </footer>
  );
}
