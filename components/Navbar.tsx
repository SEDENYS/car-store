import Link from "next/link";
import styles from "./Navbar.module.css";

type NavbarProps = {
  variant?: "default" | "hero";
};

export function Navbar({ variant = "default" }: NavbarProps) {
  const isHero = variant === "hero";
  return (
    <div className={`${styles.navbar} ${isHero ? styles.navbar_hero : ""}`}>
      <div className={styles.navbar__inner}>
        <Link href="/" className={styles.navbar__logo}>
          Car Store
        </Link>
        <nav className={styles.navbar__nav}>
          <Link href="/desktop-1" className={styles.navbar__link}>
            FOR SALE
          </Link>
          <Link href="/desktop-1#autoparts" className={styles.navbar__link}>
            AUTOPARTS
          </Link>
          <Link href="/desktop-1#servicing" className={styles.navbar__link}>
            SERVICING
          </Link>
        </nav>
      </div>
    </div>
  );
}
