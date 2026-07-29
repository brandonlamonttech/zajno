import React from "react";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <h1>
        <a href="/" aria-label="Zajno, Digital Design Studio">
          zajno&reg;
        </a>
      </h1>
      <div>digital studio</div>
      <nav aria-label="Primary navigation">
        <a href="/work">work</a>
        <a href="/studio">studio</a>
        <a href="/contact">contact</a>
      </nav>
      <div className={styles.socials}>
        <a href="https://twitter.com/ZajnoCrew" target="_blank" rel="noreferrer">
          twitter
        </a>
        <a href="https://www.instagram.com/zajno" target="_blank" rel="noreferrer">
          instagram
        </a>
      </div>
      <div>los angeles, ca</div>
    </header>
  );
}
