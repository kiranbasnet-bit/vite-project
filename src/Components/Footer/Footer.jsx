import React from "react";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <a href="#" className={styles.logo}>
          Kiran
        </a>

        <ul className={styles.footerNav}>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects" className={styles.navLink}><i className="ri-id-card-line"></i> Projects</a></li>
          <li><a href="#service">Service</a></li>
          <li><a href="#testimonial">Testimonial</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className={styles.socials}>
          <a href="https://www.linkedin.com/in/basnet-kiran/" target="_blank" rel="noopener noreferrer">
            <i className="ri-linkedin-fill"></i>
          </a>
          <a href="https://github.com/kiranbasnet-bit" target="_blank" rel="noopener noreferrer">
            <i className="ri-github-fill"></i>
          </a>
          <a href="mailto:kiranbira122@gmail.com">
            <i className="ri-mail-line"></i>
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} Kiran Basnet. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
