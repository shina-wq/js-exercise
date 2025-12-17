import React from "react";
import styles from "./ChooseCareer.module.css";

const ChooseCareer = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.header}>
          <span className={styles.badge}>CHOOSE YOUR CAREER</span>
          <h2 className={styles.title}>Discover Your Gain</h2>
        </div>

        <div className={styles.grid}>
          {/* Instructor Path */}
          <div className={`${styles.card} ${styles.purpleCard}`}>
            <div className={styles.content}>
              <span className={styles.subTitle}>Start From Today</span>
              <h3>Join Our Training Courses & Build Your Skill.</h3>
              <button className={styles.yellowBtn}>
                Join Now <span className={styles.arrow}>→</span>
              </button>
            </div>
            <div className={styles.imageWrapper}>
              {/* Image of instructor goes here */}
              <div className={styles.instructorImg}></div>
            </div>
          </div>

          {/* Student Path */}
          <div className={`${styles.card} ${styles.yellowCard}`}>
            <div className={styles.content}>
              <span className={styles.subTitle}>Start From Today</span>
              <h3>Join Our Training Courses & Build Your Skill.</h3>
              <button className={styles.purpleBtn}>
                Join Now <span className={styles.arrow}>→</span>
              </button>
            </div>
            <div className={styles.imageWrapper}>
              {/* Image of student goes here */}
              <div className={styles.studentImg}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChooseCareer;
