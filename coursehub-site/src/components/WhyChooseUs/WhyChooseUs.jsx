import React from "react";
import styles from "./WhyChooseUs.module.css";

const features = [
  {
    title: "World Class Trainers",
    desc: "Gravida dictum fusce placerat ultricies integer",
  },
  {
    title: "Easy Learning",
    desc: "Gravida dictum fusce placerat ultricies integer",
  },
  {
    title: "Flexible",
    desc: "Gravida dictum fusce placerat ultricies integer",
  },
  {
    title: "Affordable Price",
    desc: "Gravida dictum fusce placerat ultricies integer",
  },
];

const WhyChooseUs = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Left Content */}
        <div className={styles.contentSide}>
          <span className={styles.badge}>WHY CHOOSE US</span>
          <h2 className={styles.title}>
            Creating A Community Of Life Long{" "}
            <span className={styles.highlight}>Learners</span>.
          </h2>
          <p className={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <div className={styles.featureGrid}>
            {features.map((f, i) => (
              <div key={i} className={styles.featureCard}>
                <div className={styles.featureHeader}>
                  <span className={styles.check}>✓</span>
                  <h4>{f.title}</h4>
                </div>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image with Decorative Border */}
        <div className={styles.imageSide}>
          <div className={styles.imageWrapper}>
            <div className={styles.mainImage}></div>
            <div className={styles.yellowBorder}></div>
            <div className={styles.dotPattern}></div>
          </div>
        </div>
      </div>

      {/* Statistics Bar */}
      <div className={styles.statsBar}>
        <div className={styles.statItem}>
          <div className={styles.statIcon}>👤</div>
          <div>
            <h3>3K+</h3>
            <p>Successfully Trained</p>
          </div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statIcon}>🤝</div>
          <div>
            <h3>15K+</h3>
            <p>Classes Completed</p>
          </div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statIcon}>⭐</div>
          <div>
            <h3>97K+</h3>
            <p>Satisfaction Rate</p>
          </div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statIcon}>📖</div>
          <div>
            <h3>102K+</h3>
            <p>Students Community</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
