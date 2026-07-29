import React from "react";
import Header from "../Home/sections/Header/Header.jsx";
import styles from "./ContactPage.module.css";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <section className={styles.panel} data-reveal>
          <h1>Let’s make something strange and useful.</h1>
          <form>
            <label><span>01 Name</span><input placeholder="Your name" /></label>
            <label><span>02 Email</span><input placeholder="you@example.com" /></label>
            <label><span>03 Project</span><textarea placeholder="Tell us what you want to build" /></label>
            <button type="button" data-magnetic>Submit</button>
          </form>
          <a href="/">zajno®</a>
        </section>
      </main>
    </>
  );
}
