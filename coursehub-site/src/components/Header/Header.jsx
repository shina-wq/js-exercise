import React from "react";
import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.headerWrapper}>
      {/* Dark Top Bar */}
      <div className={styles.topBar}>
        <div className={styles.container}>
          <div className={styles.contactInfo}>
            <span>📞 (00) 875 784 5682</span>
            <span>✉️ edunity@gmail.com</span>
            <span>📍 238, Arimantab, Moska - USA</span>
          </div>
          <div className={styles.socials}>
            <a href="#">f</a> <a href="#">ig</a> <a href="#">in</a>{" "}
            <a href="#">yt</a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={styles.mainNav}>
        <div className={styles.container}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>⬢</span> edunity
          </div>
          <ul className={styles.navLinks}>
            <li className={styles.active}>Home</li>
            <li>About Us</li>
            <li>Courses</li>
            <li>Pages</li>
            <li>Blog</li>
            <li>Contact</li>
          </ul>
          <button className={styles.createAccountBtn}>
            Create Account <span>→</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
