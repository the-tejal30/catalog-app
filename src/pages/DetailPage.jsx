import React, { useState, useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { MdCircle, MdOutlineKeyboardArrowLeft } from "react-icons/md";
import Header from "../components/Header";
import CategoryBadge from "../components/CategoryBadge";
import ItemCard from "../components/ItemCard";
import styles from "./DetailPage.module.css";

function DetailPage({ item, onBack, allItems, onSelectItem }) {
  const [imgError, setImgError] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 30);
    return () => clearTimeout(t);
  }, [item.id]);

  useEffect(() => {
    const img = new Image();

    img.onload = () => {
      setIsPortrait(img.naturalHeight > img.naturalWidth);
    };

    img.src = item.image;
  }, [item.image]);

  const related = allItems
    .filter((i) => i.category === item.category && i.id !== item.id)
    .slice(0, 3);

  return (
    <div className={`${styles.page} ${visible ? styles.visible : ""}`}>
      <Header onLogoClick={onBack} />

      <div className={styles.breadcrumb}>
        <button className={styles.backBtn} onClick={onBack}>
          <MdOutlineKeyboardArrowLeft size={16} /> All Products
        </button>
        <span>•</span>
        <CategoryBadge category={item.category} size="sm" />
        <span>•</span>
        <span className={styles.breadcrumbCurrent}>{item.itemname}</span>
      </div>

      <div className={`${styles.detailHero} ${styles[item.category] || ""}`}>
        <div className={styles.imageSection}>
          {!imgError ? (
            <img
              src={item.image}
              alt={item.itemname}
              className={`${styles.heroImg} ${
                isPortrait ? styles.portraitImg : ""
              }`}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className={styles.imgFallback}>
              <span>{item.category[0]}</span>
            </div>
          )}
          <div className={styles.imgGradient} />
        </div>

        <div className={styles.infoSection}>
          <div className={styles.infoTop}>
            <CategoryBadge category={item.category} size="lg" />
            <h1 className={styles.itemName}>{item.itemname}</h1>
            <p className={styles.specCount}>
              {item.itemprops.length} specification
              {item.itemprops.length !== 1 ? "s" : ""}
            </p>
          </div>

          <div className={styles.specsBlock}>
            <h2 className={styles.specsHeading}>Specifications</h2>
            <ul className={styles.specsList}>
              {item.itemprops.map((prop, idx) => (
                <li key={idx} className={styles.specRow}>
                  <span className={styles.specLabel}>{prop.label}</span>
                  <span className={styles.specDivider} />
                  <span className={styles.specValue}>{prop.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className={styles.related}>
          <div className={styles.relatedHead}>
            <h3 className={styles.relatedTitle}>More in {item.category}</h3>
          </div>
          <div className={styles.relatedGrid}>
            {related.map((r) => (
              <ItemCard key={r.id} item={r} onClick={onSelectItem} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default DetailPage;
