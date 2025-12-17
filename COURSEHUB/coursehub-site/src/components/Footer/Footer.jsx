import React from "react";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footerWrapper}>
      {/* Newsletter Bar */}
      <div className={styles.newsletter}>
        <div className={styles.container}>
          <div className={styles.newsLeft}>
            <h2>Join Our Newsletter</h2>
            <p>Subscribe our newsletter to get our latest update & news.</p>
          </div>
          <div className={styles.inputArea}>
            <input type="email" placeholder="Enter your email:" />
            <button>Subscribe Now</button>
          </div>
        </div>
      </div>

      {/* Main Site Map */}
      <div className={styles.mainFooter}>
        <div className={styles.container}>
          <div className={styles.brandCol}>
            <h2 className={styles.logo}>edunity</h2>
            <p>
              Interdum velit laoreet id donec ultrices tincidunt arcu. Tincidunt
              tortor aliquam nulla facilisi cras fermentum odio eu.
            </p>
            <div className={styles.socials}>
              <span>f</span>
              <span>ig</span>
              <span>p</span>
              <span>tw</span>
            </div>
          </div>
          <div className={styles.linksCol}>
            <h4>Our Services:</h4>
            <ul>
              <li>Web Development</li>
              <li>UI/UX Design</li>
              <li>Management</li>
              <li>Digital Marketing</li>
            </ul>
          </div>
          <div className={styles.linksCol}>
            <h4>Quick Links:</h4>
            <ul>
              <li>Templates</li>
              <li>Blog And Article</li>
              <li>Integrations</li>
              <li>Webinars</li>
            </ul>
          </div>
          <div className={styles.galleryCol}>
            <h4>Gallery</h4>
            <div className={styles.galleryGrid}>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className={styles.thumb}></div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        Copyright © 2024 <strong>edunity</strong> || All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
