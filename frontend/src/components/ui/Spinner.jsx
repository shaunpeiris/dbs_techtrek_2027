import styles from "./ui.module.css";

export function Spinner() {
  return <div role="status" aria-label="Loading" className={styles.spinner} />;
}
