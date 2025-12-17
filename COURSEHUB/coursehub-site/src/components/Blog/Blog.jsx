import React from "react";
import styles from "./Blog.module.css";

const blogData = [
  {
    date: "14 June 2023",
    comments: "06",
    title:
      "velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat",
  },
  {
    date: "21 April 2024",
    comments: "08",
    title:
      "velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat",
  },
  {
    date: "14 June 2023",
    comments: "05",
    title:
      "velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat",
  },
];

const Blog = () => {
  return (
    <section className={styles.blogSection}>
      <div className={styles.container}>
        <div className={styles.blogHeader}>
          <div>
            <span className={styles.badge}>BLOG POST</span>
            <h2 className={styles.title}>Most Popular Post.</h2>
          </div>
          <button className={styles.allPostsBtn}>All Blog Post →</button>
        </div>
        <div className={styles.grid}>
          {blogData.map((post, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.imgPlaceholder}></div>
              <div className={styles.cardBody}>
                <div className={styles.meta}>
                  <span>📅 {post.date}</span>
                  <span>💬 Comment ({post.comments})</span>
                </div>
                <h3>{post.title}</h3>
                <button className={styles.readMore}>Read More →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
