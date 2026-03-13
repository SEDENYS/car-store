import { PrimaryButton } from "./PrimaryButton";
import styles from "./TopBar.module.css";

type TopBarProps = {
  variant?: "default" | "hero";
};

export function TopBar({ variant = "default" }: TopBarProps) {
  const isHero = variant === "hero";
  return (
    <div className={`${styles.topBar} ${isHero ? styles.topBar_hero : ""}`}>
      <div className={styles.topBar__inner}>
        {!isHero && (
          <div className={styles.topBar__left}>
            <span className={styles.topBar__lang}>English</span>
            <span className={styles.topBar__sep}>|</span>
            <span className={styles.topBar__currency}>Currency: AED</span>
          </div>
        )}
        <a href="tel:+97146086808" className={styles.topBar__phone}>
          + 971 4 608 68 08
        </a>
        <PrimaryButton
          variant={isHero ? "filled" : "outline"}
          type="button"
          className={isHero ? styles.topBar__callback : undefined}
        >
          Request a callback
        </PrimaryButton>
        <div className={styles.topBar__social}>
          <a href="#" aria-label="WhatsApp">
            WhatsApp
          </a>
          <a href="#" aria-label="Telegram">
            Telegram
          </a>
        </div>
      </div>
    </div>
  );
}
