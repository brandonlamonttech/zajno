import React from "react";
import { caseCopy, workRows } from "../../data/siteData.js";
import Header from "../Home/sections/Header/Header.jsx";
import Footer from "../Home/sections/Footer/Footer.jsx";
import styles from "./CaseStudyPage.module.css";

function fallbackCase(path) {
  const row = workRows.find((item) => item.href === path) || workRows[0];
  return {
    title: row.client,
    role: row.type,
    timeframe: row.year,
    tools: ["Strategy", "Design", "Motion", "Development"],
    text: `${row.client} is part of Zajno's selected work archive, built around focused storytelling, interaction design, and polished digital production.`,
    media: [row.image],
  };
}

export default function CaseStudyPage({ path }) {
  const slug = path.split("/").pop();
  const item = caseCopy[slug] || fallbackCase(path);

  return (
    <>
      <Header />
      <main className={styles.page}>
        <header className={styles.hero} data-reveal>
          <h1>{item.title}</h1>
          <div className={styles.meta}>
            <ul>
              <li><span>Timeframe</span>{item.timeframe}</li>
              <li><span>Zajno role</span>{item.role}</li>
            </ul>
            <ul>
              {item.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
            <p>{item.text}</p>
          </div>
        </header>
        <section className={styles.media}>
          {item.media.map((media, index) => (
            <figure key={media} className={index % 2 ? styles.small : styles.large} data-reveal>
              <img src={media} alt="" data-parallax={index % 2 ? "-24" : "36"} />
              <figcaption>{String(index + 1).padStart(2, "0")}</figcaption>
            </figure>
          ))}
        </section>
        <section className={styles.next} data-reveal>
          <a href="/work">All work</a>
        </section>
      </main>
      <Footer />
    </>
  );
}
