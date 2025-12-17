import React from "react";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.badge}>WELCOME EDUNITY ONLINE COURSES</span>
          <h1 className={styles.title}>
            Achieving Your Dreams <br />
            <span>Through Education</span>
          </h1>
          <p className={styles.description}>
            We are experienced in education platform and skilled strategies for
            the success of our online learning.
          </p>
          <button className={styles.findBtn}>
            Find Courses <span>→</span>
          </button>

          {/* The floating instructor card shown in image */}
          <div className={styles.instructorCard}>
            <div className={styles.avatars}>
              <div className={styles.avatar}></div>
              <div className={styles.avatar}></div>
              <div className={styles.avatar}></div>
              <div className={styles.plusCount}>+</div>
            </div>
            <div>
              <strong>200+</strong> Instructor
            </div>
          </div>
        </div>

        <div className={styles.imageArea}>
          <div className={styles.mainImage}>
            {/* Background image goes here */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
