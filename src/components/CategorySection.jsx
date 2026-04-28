import React from 'react';
import ItemCard from './ItemCard';
import styles from './CategorySection.module.css';
import { FaCar, FaMotorcycle, FaMobileAlt, FaLaptop } from "react-icons/fa";

const CATEGORY_ICONS = {
  Cars: <FaCar />,
  Bikes: <FaMotorcycle />,
  Phones: <FaMobileAlt />,
  Computers: <FaLaptop />,
};

const CATEGORY_DESCRIPTIONS = {
  Cars: 'Sports cars, SUVs and electric vehicles',
  Bikes: 'Performance motorcycles and everyday riders',
  Phones: 'Smartphones built for speed, camera and battery',
  Computers: 'Laptops and desktops for work and creativity',
};

function CategorySection({ category, items, onSelectItem }) {
  return (
    <section className={`${styles.section} ${styles[category] || ''}`} id={`cat-${category.toLowerCase()}`}>
      <div className={styles.sectionHead}>
        <div className={styles.headLeft}>
          <div className={styles.accentBar} />
          <div>
            <div className={styles.categoryLabel}>
              <span className={styles.categoryIcon}>{CATEGORY_ICONS[category]}</span>
              <span className={styles.categoryTag}>{category}</span>
              <span className={styles.itemCount}>{items.length} items</span>
            </div>
            <p className={styles.categoryDesc}>{CATEGORY_DESCRIPTIONS[category] || ''}</p>
          </div>
        </div>
      </div>

      <div className={styles.grid}>
        {items.map((item) => (
          <ItemCard key={item.id} item={item} onClick={onSelectItem} />
        ))}
      </div>
    </section>
  );
}

export default CategorySection;
