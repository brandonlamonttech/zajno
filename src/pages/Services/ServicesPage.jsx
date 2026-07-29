import React from "react";
import { serviceRows } from "../../data/siteData.js";
import Header from "../Home/sections/Header/Header.jsx";
import Footer from "../Home/sections/Footer/Footer.jsx";
import styles from "./ServicesPage.module.css";

const serviceDetails = {
  "/services/web-design": {
    title: "Web design",
    intro: "We use web design to clarify ideas, build trust, and turn attention into real business outcomes.",
    stats: ["300+ Clients", "62 Awwwards", "12 Countries", "2015 Founded"],
  },
  "/services/web-development": {
    title: "Web development",
    intro: "We build scalable, animated web products with sharp interaction details and dependable frontend systems.",
    stats: ["React", "WebGL", "Webflow", "CMS"],
  },
  "/services/branding": {
    title: "Branding",
    intro: "We shape visual systems that make digital products recognizable, memorable, and ready to move.",
    stats: ["Identity", "Strategy", "Guidelines", "Motion"],
  },
  "/services/motion-graphics": {
    title: "Motion graphics",
    intro: "We use motion to explain, energize, and make interfaces feel alive without losing clarity.",
    stats: ["3D", "Lottie", "Video", "Showreels"],
  },
  "/services/3d-illustration": {
    title: "3D Illustration",
    intro: "We craft custom 3D visuals for stories, products, and brand systems.",
    stats: ["C4D", "Art direction", "Product", "Campaign"],
  },
};

export default function ServicesPage({ path }) {
  const detail = serviceDetails[path];

  return (
    <>
      <Header />
      <main className={styles.page}>
        <header className={styles.hero} data-reveal>
          <h1>{detail ? detail.title : "Select work 2015/current"}</h1>
        </header>

        {detail ? (
          <>
            <section className={styles.detailIntro} data-reveal>
              <h2>Why {detail.title} matters</h2>
              <p>{detail.intro}</p>
            </section>
            <section className={styles.stats} data-reveal>
              <h2>Stats:</h2>
              <ul>
                {detail.stats.map((stat) => (
                  <li key={stat}>{stat}</li>
                ))}
              </ul>
            </section>
            <section className={styles.cta} data-reveal>
              <a href="/contact">Contact Us</a>
            </section>
          </>
        ) : (
          <section className={styles.list} data-reveal>
            <div className={styles.head}>
              <span>project</span>
              <span>client</span>
              <span>work type</span>
              <span>year</span>
            </div>
            <ul>
              {serviceRows.map((row, index) => (
                <li key={row.href} data-reveal style={{ "--i": index }}>
                  <a href={row.href} className={styles.row}>
                    <span>{row.no}</span>
                    <span>{row.name}</span>
                    <span>{row.type}</span>
                    <span>{row.year}</span>
                    <span className={styles.overlay} aria-hidden="true">
                      <span>{row.no}</span>
                      <span>{row.name}</span>
                      <span>{row.type}</span>
                      <span>{row.year}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
