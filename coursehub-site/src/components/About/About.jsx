import React from "react";
import styles from "./About.module.css";

const About = () => {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.container}>
        {/* Left Side: Image Collage */}
        <div className={styles.imageSide}>
          <div className={styles.imageGrid}>
            <div className={styles.smallImage1}></div>
            <div className={styles.smallImage2}></div>
            <div className={styles.largeImage}>
              <div className={styles.experienceCircle}>
                <span className={styles.expNumber}>8+</span>
                <span className={styles.expText}>Years Of Experiences</span>
              </div>
            </div>
          </div>
          {/* Background decoration dots */}
          <div className={styles.dotPattern}></div>
        </div>

        {/* Right Side: Content */}
        <div className={styles.contentSide}>
          <span className={styles.badge}>OUR ABOUT US</span>
          <h2 className={styles.title}>
            Learn & Grow Your <span className={styles.highlight}>Skills</span>{" "}
            From Anywhere
          </h2>
          <p className={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>

          <div className={styles.features}>
            <div className={styles.featureItem}>
              <h4>FLEXIBLE CLASSNAMEES</h4>
              <p>
                Suspendisse ultrice gravida dictum fusce placerat ultricies
                integer quis auctor elit sed vulputate mi sit.
              </p>
            </div>
            <div className={styles.featureItem}>
              <h4>FLEXIBLE CLASSNAMEES</h4>
              <p>
                Suspendisse ultrice gravida dictum fusce placerat ultricies
                integer quis auctor elit sed vulputate mi sit.
              </p>
            </div>
          </div>

          <button className={styles.loadMoreBtn}>
            Load More <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
