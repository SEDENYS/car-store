import Link from "next/link";
import styles from "./page.module.css";

export default function Desktop2Page() {
  return (
    <main className={styles.detail}>
      <div className={styles.detailInner}>
        <div className={styles.detailBreadcrumb}>
          <Link href="/desktop-1">FOR SALE</Link>
        </div>
        <h1 className={styles.detailTitle}>Lexus LX LX500d</h1>
        <div className={styles.detailMeta}>
          <span>2022</span>
        </div>
        <div className={styles.detailImageWrap}>
          <div className={styles.detailImagePlaceholder} />
        </div>
        <div className={styles.detailContent}>
          <p className={styles.detailPrice}>458 750 AED</p>
          <p>
            Premium SUV from Dubai. Full service history. Original paint. All
            documents.
          </p>
        </div>
      </div>
    </main>
  );
}
