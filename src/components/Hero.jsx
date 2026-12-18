import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.blob1} aria-hidden="true" />
      <div className={styles.blob2} aria-hidden="true" />
      <p className={`${styles.tag} ${styles.delay1}`}>
        Backend Engineer · Mumbai, India
      </p>

      <h1 className={`${styles.name} ${styles.delay2}`}>
        Rohan
        <br />
        <span className={styles.accent}>Kegade</span>
      </h1>

      <p className={`${styles.sub} ${styles.delay3}`}>
        Software Engineer with 2+ years of experience in backend development,
        primarily working on REST API, third-party API integrations, workflow
        automation, and data ingestion pipelines for an e-commerce analytics
        platform.
      </p>

      <div className={`${styles.cta} ${styles.delay4}`}>
        <button
          className="btn btn-primary"
          onClick={() =>
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Get in touch ↗
        </button>
        <button
          className="btn btn-outline"
          onClick={() =>
            document
              .getElementById("experience")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          View work →
        </button>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        Scroll
      </div>
    </section>
  );
}
