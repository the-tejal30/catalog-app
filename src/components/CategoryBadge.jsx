import React from "react";
import styles from "./CategoryBadge.module.css";
import { FaCar, FaMotorcycle, FaMobileAlt, FaLaptop } from "react-icons/fa";

const CATEGORY_ICONS = {
  Cars: <FaCar />,
  Bikes: <FaMotorcycle />,
  Phones: <FaMobileAlt />,
  Computers: <FaLaptop />,
};

function CategoryBadge({ category, size = "sm" }) {
  const icon = CATEGORY_ICONS[category] || "📦";
  return (
    <span
      className={`${styles.badge} ${styles[size]} ${styles[category] || styles.default}`}
      data-category={category}
    >
      <span className={styles.icon}>{icon}</span>
      {category}
    </span>
  );
}

export default CategoryBadge;
