import React from "react";
import styles from "./Courses.module.css";
import CourseCard from "../CourseCard/CourseCard";

const courses = [
  {
    title: "Statistics Data Science And Business Analysis",
    category: "Digital Marketing",
    price: "$50.00",
    lessons: 10,
    students: "20+",
    instructor: "Samantha",
    image: "https://via.placeholder.com/300x200",
  },
  {
    title: "Bilginer Adobe Illustrator For Graphic Design",
    category: "Graphic Design",
    price: "$50.00",
    lessons: 12,
    students: "15+",
    instructor: "Charles",
    image: "https://via.placeholder.com/300x200",
  },
  {
    title: "Starting SEO As Your Home Based Business",
    category: "Marketing",
    price: "$50.00",
    lessons: 8,
    students: "30+",
    instructor: "Morgan",
    image: "https://via.placeholder.com/300x200",
  },
  // Add more as needed...
];

const Courses = () => {
  return (
    <section className={styles.coursesSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.titleArea}>
            <span className={styles.badge}>TOP POPULAR COURSE</span>
            <h2 className={styles.title}>
              Edunity Course Student Can Join With Us.
            </h2>
          </div>
          <button className={styles.loadMore}>Load More Course →</button>
        </div>

        <div className={styles.grid}>
          {courses.map((course, index) => (
            <CourseCard key={index} data={course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
