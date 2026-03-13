import Link from "next/link";
import styles from "./CarCard.module.css";

type CarCardProps = {
  title: string;
  price: string;
  year: string;
  brand: string;
  badge?: string;
  image?: string;
  href?: string;
};

export function CarCard({
  title,
  price,
  year,
  brand,
  badge = "NEW",
  image,
  href = "/desktop-2",
}: CarCardProps) {
  return (
    <Link href={href} className={styles.card}>
      <div className={styles.card__imageWrap}>
        {image ? (
          <img src={image} alt={title} className={styles.card__image} />
        ) : (
          <div className={styles.card__imagePlaceholder} />
        )}
        <span className={styles.card__badge}>{badge}</span>
        <span className={styles.card__brand}>{brand}</span>
      </div>
      <div className={styles.card__info}>
        <h3 className={styles.card__title}>{title}</h3>
        <span className={styles.card__year}>{year}</span>
      </div>
      <p className={styles.card__price}>{price}</p>
    </Link>
  );
}
