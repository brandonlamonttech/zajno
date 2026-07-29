import React from "react";
import { workRows } from "../../data/siteData.js";
import Header from "../Home/sections/Header/Header.jsx";
import Footer from "../Home/sections/Footer/Footer.jsx";
import styles from "./WorkPage.module.css";

function SplitTitle({ children }) {
  return (
    <span className={styles.titleLine}>
      {[...children].map((letter, index) => (
        <span key={`${letter}-${index}`} style={{ "--i": index }}>
          {letter === " " ? "\u00a0" : letter}
        </span>
      ))}
    </span>
  );
}

export default function WorkPage() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <header className={styles.hero} data-reveal>
          <h1>
            <SplitTitle>Select work</SplitTitle>
            <SplitTitle>2015/current</SplitTitle>
          </h1>
        </header>
        <section className={styles.list} data-reveal>
          <div className={styles.head}>
            <span>projects</span>
            <span>client</span>
            <span>work type</span>
            <span>year</span>
          </div>
          <ul>
            {workRows.map((row, index) => (
              <li key={row.href} data-reveal style={{ "--i": index }}>
                <a href={row.href} className={styles.row} data-tilt>
                  <img src={row.image} alt="" />
                  <span>{row.no}</span>
                  <span>{row.client}</span>
                  <span>{row.type}</span>
                  <span>{row.year}</span>
                  <span className={styles.overlay} aria-hidden="true">
                    <span>{row.no}</span>
                    <span>{row.client}</span>
                    <span>{row.type}</span>
                    <span>{row.year}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
