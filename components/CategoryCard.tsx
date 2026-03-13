import Link from "next/link";
import Image from "next/image";
import styles from "./CategoryCard.module.css";

export type CategoryCardSize = "large" | "small";

export type CategoryCardProps = {
  title: string;
  image: string;
  href: string;
  size?: CategoryCardSize;
  moreLabel?: string;
};

const sizeClassMap: Record<CategoryCardSize, string> = {
  large: styles.card_large,
  small: styles.card_small,
};

export function CategoryCard({
  title,
  image,
  href,
  size = "large",
  moreLabel = "MORE",
}: CategoryCardProps) {
  const sizeClass = sizeClassMap[size];

  return (
    <Link
      href={href}
      className={`${styles.card} ${sizeClass}`}
      aria-label={`${title} - ${moreLabel}`}
    >
      <div className={styles.card__bg}>
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 658px"
          className={styles.card__image}
        />
        <div className={styles.card__overlay} aria-hidden />
      </div>
      <span className={styles.card__title}>{title}</span>
      <span className={styles.card__more}>{moreLabel}</span>
    </Link>
  );
}
