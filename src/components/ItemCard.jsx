import React, { useState } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import CategoryBadge from "./CategoryBadge";
import styles from "./ItemCard.module.css";

function ItemCard({ item, onClick }) {
  const [imgError, setImgError] = useState(false);
  const previewProps = item.itemprops.slice(0, 3);

  return (
    <article
      className={`${styles.card} ${styles[item.category] || ""}`}
      onClick={() => onClick(item)}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${item.itemname}`}
      onKeyDown={(e) => e.key === "Enter" && onClick(item)}
    >
      <div className={styles.imageWrap}>
        {!imgError ? (
          <img
            src={item.image}
            alt={item.itemname}
            className={styles.image}
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className={styles.imageFallback}>
            <span>{item.category[0]}</span>
          </div>
        )}
        <div className={styles.imageOverlay} />
        <div className={styles.badgeWrap}>
          <CategoryBadge category={item.category} size="sm" />
        </div>
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{item.itemname}</h3>
        <ul className={styles.propList}>
          {previewProps.map((prop, idx) => (
            <li key={idx} className={styles.propItem}>
              <span className={styles.propLabel}>{prop.label}</span>
              <span className={styles.propValue}>{prop.value}</span>
            </li>
          ))}
        </ul>
        <div className={styles.footer}>
          {item.itemprops.length > 3 ? (
            <span className={styles.propCount}>
              +{item.itemprops.length - 3} more specs
            </span>
          ) : (
            <span className={styles.propCount}>
              {item.itemprops.length} spec
              {item.itemprops.length !== 1 ? "s" : ""}
            </span>
          )}
          <span className={styles.cta}>View Details <MdOutlineKeyboardArrowRight size={16} /></span>
        </div>
      </div>
    </article>
  );
}

export default ItemCard;
