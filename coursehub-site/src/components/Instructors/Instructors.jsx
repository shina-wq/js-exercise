import React from "react";
import styles from "./Instructors.module.css";

const instructorData = [
  { name: "Esther Howard", role: "Junior Instructor", image: "/inst1.jpg" },
  { name: "Beverly Hathcock", role: "Junior Instructor", image: "/inst2.jpg" },
  { name: "Donald Gonzales", role: "Junior Instructor", image: "/inst3.jpg" },
  { name: "Eddie Lenz", role: "Junior Instructor", image: "/inst4.jpg" },
];

const Instructors = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Left Content Area */}
        <div className={styles.content}>
          <span className={styles.badge}>OUR INSTRUCTOR</span>
          <h2 className={styles.title}>Meet Our Expert Instructor</h2>
          <p className={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <div className={styles.btnGroup}>
            <button className={styles.contactBtn}>
              Contact Us <span>→</span>
            </button>
            <button className={styles.findBtn}>
              Find Courses <span>→</span>
            </button>
          </div>
        </div>

        {/* Right Grid Area */}
        <div className={styles.grid}>
          {instructorData.map((inst, index) => (
            <div key={index} className={styles.instCard}>
              <div className={styles.imagePlaceholder}>
                <div className={styles.socialShare}>+</div>
              </div>
              <div className={styles.infoBadge}>
                <div>
                  <h4>{inst.name}</h4>
                  <span>{inst.role}</span>
                </div>
                <div className={styles.arrowIcon}>→</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Instructors;
