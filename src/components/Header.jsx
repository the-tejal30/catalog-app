import React from "react";
import styles from "./Header.module.css";

function Header({ onLogoClick }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <button
          className={styles.logo}
          onClick={onLogoClick}
          aria-label="Go to Home"
        >
          <img
            src="/logo.png"
            alt="Apex Catalog"
            className={styles.logoImg}
          />
        </button>

        <div className={styles.tagline}>
          <span>Multi Category</span>
          <span className={styles.dot}>•</span>
          <span>Product Explorer</span>
        </div>
      </div>

      <div className={styles.ticker}>
        <div className={styles.track}>
          <span>CARS</span>
          <span>•</span>
          <span>BIKES</span>
          <span>•</span>
          <span>PHONES</span>
          <span>•</span>
          <span>COMPUTERS</span>

          <span>•</span>
          <span>CARS</span>
          <span>•</span>
          <span>BIKES</span>
          <span>•</span>
          <span>PHONES</span>
          <span>•</span>
          <span>COMPUTERS</span>
        </div>

        <div className={styles.track} aria-hidden="true">
          <span>CARS</span>
          <span>•</span>
          <span>BIKES</span>
          <span>•</span>
          <span>PHONES</span>
          <span>•</span>
          <span>COMPUTERS</span>

          <span>•</span>
          <span>CARS</span>
          <span>•</span>
          <span>BIKES</span>
          <span>•</span>
          <span>PHONES</span>
          <span>•</span>
          <span>COMPUTERS</span>
        </div>
      </div>
    </header>
  );
}

export default Header;