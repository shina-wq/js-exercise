import React from "react";
import styles from "./Testimonials.module.css";

const testimonialData = [
  {
    text: "Lorem ipsum dolor sit amet, elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Orci nulla pellentesque dignissim enim. Amet consectetur adipiscing",
    name: "Kathy Sullivan",
    title: "CEO at ordian It",
  },
  {
    text: "Lorem ipsum dolor sit amet, elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Orci nulla pellentesque dignissim enim. Amet consectetur adipiscing",
    name: "Elsie Stroud",
    title: "CEO at Edwards",
  },
  {
    text: "Lorem ipsum dolor sit amet, elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Orci nulla pellentesque dignissim enim. Amet consectetur adipiscing",
    name: "Kathy Sullivan",
    title: "CEO at ordian It",
  },
];

const Testimonials = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>TESTIMONIAL</span>
          <h2 className={styles.title}>
            Creating A Community Of Life Long Learners.
          </h2>
        </div>

        <div className={styles.grid}>
          {testimonialData.map((item, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.quoteIcon}>“</div>
              <p className={styles.text}>“{item.text}”</p>
              <h4 className={styles.name}>{item.name}</h4>
              <p className={styles.authorTitle}>{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
