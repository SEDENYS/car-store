import { TopBar } from "./TopBar";
import { Navbar } from "./Navbar";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <TopBar />
      <Navbar />
    </header>
  );
}
