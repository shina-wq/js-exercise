import React from "react";
import styles from "./CourseCard.module.css";

const CourseCard = ({ data }) => {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={data.image} alt={data.title} className={styles.courseImage} />
        <span className={styles.tag}>{data.category}</span>
      </div>

      <div className={styles.content}>
        <div className={styles.metaTop}>
          <span className={styles.rating}>⭐⭐⭐⭐⭐ 4.5k</span>
          <span className={styles.price}>{data.price}</span>
        </div>

        <h3 className={styles.title}>{data.title}</h3>

        <div className={styles.stats}>
          <span>📖 Lesson {data.lessons}</span>
          <span>👥 Students {data.students}</span>
        </div>

        <div className={styles.footer}>
          <div className={styles.instructor}>
            <div className={styles.avatar}></div>
            <span>{data.instructor}</span>
          </div>
          <button className={styles.enrollBtn}>
            Enroll <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
