import styles from "./ui.module.css";

export function Card({ title, action, children }) {
  return (
    <section className={styles.card}>
      {(title || action) && (
        <div className={styles.cardHeader}>
          {title && <h2>{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
