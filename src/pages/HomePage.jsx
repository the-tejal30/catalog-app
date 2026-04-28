import React, { useState, useMemo } from "react";
import Header from "../components/Header";
import CategorySection from "../components/CategorySection";
import styles from "./HomePage.module.css";

const CATEGORY_ORDER = ["Cars", "Bikes", "Phones", "Computers"];

function HomePage({ items, onSelectItem }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = useMemo(() => {
    const grouped = {};
    CATEGORY_ORDER.forEach((cat) => {
      grouped[cat] = [];
    });
    items.forEach((item) => {
      if (grouped[item.category]) grouped[item.category].push(item);
      else grouped[item.category] = [item];
    });
    return grouped;
  }, [items]);

  const filters = ["All", ...CATEGORY_ORDER];

  const handleFilterClick = (f) => {
    setActiveFilter(f);
    if (f === "All") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(`cat-${f.toLowerCase()}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className={styles.page}>
      <Header
        onLogoClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      />

      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>
            {items.length} Products  <span>•</span> 4 Categories
          </p>
          <h1 className={styles.heroTitle}>
            THE APEX
            <br />
            <span className={styles.heroTitleAccent}>CATALOG</span>
          </h1>
          <p className={styles.heroSub}>
            From powerful machines to everyday tech, find it all here.
          </p>
        </div>
        <div className={styles.heroStats}>
          {CATEGORY_ORDER.map((cat) => (
            <button
              key={cat}
              className={`${styles.statItem} ${styles[cat]}`}
              onClick={() => handleFilterClick(cat)}
            >
              <span className={styles.statCount}>
                {categories[cat]?.length || 0}
              </span>
              <span className={styles.statLabel}>{cat}</span>
            </button>
          ))}
        </div>
      </div>

      <nav className={styles.filterNav} aria-label="Category filter">
        {filters.map((f) => (
          <button
            key={f}
            className={`${styles.filterBtn} ${activeFilter === f ? styles.filterActive : ""} ${styles[f] || ""}`}
            onClick={() => handleFilterClick(f)}
          >
            {f}
          </button>
        ))}
      </nav>

      <main className={styles.main}>
        {CATEGORY_ORDER.map((cat) =>
          categories[cat]?.length > 0 ? (
            <CategorySection
              key={cat}
              category={cat}
              items={categories[cat]}
              onSelectItem={onSelectItem}
            />
          ) : null,
        )}
      </main>

      <footer className={styles.footer}>
        <span>APEX CATALOG</span>
        <span className={styles.dot}>•</span>
        <span>Multi-Category Product Explorer</span>
        <span className={styles.dot}>•</span>
        <span>{items.length} Items</span>
      </footer>
    </div>
  );
}

export default HomePage;
