import React from "react";
import styles from "./Categories.module.css";

const categoryData = [
  { title: "Business Management", icon: "⚙️", color: "#eef4ff" },
  { title: "Arts & Design", icon: "🎨", color: "#fff0f0" },
  { title: "Personal Development", icon: "🌱", color: "#f0fff4" },
  { title: "UI/UX Design", icon: "🖋️", color: "#fff9e6" },
  { title: "Graphic Design", icon: "📐", color: "#f5f0ff" },
  { title: "Digital Marketing", icon: "📈", color: "#fff0f7" },
];

const Categories = () => {
  return (
    <section className={styles.categoriesSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Browse By Categories</h2>
        <div className={styles.grid}>
          {categoryData.map((cat, index) => (
            <div
              key={index}
              className={styles.catCard}
              style={{ backgroundColor: cat.color }}
            >
              <div className={styles.iconWrapper}>{cat.icon}</div>
              <span className={styles.catTitle}>{cat.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
