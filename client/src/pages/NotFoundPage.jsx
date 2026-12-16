import styles from "../components/layout/layout.module.css";
import { Button } from "../components/ui/Button";

export function NotFoundPage() {
  return (
    <div className={styles.hero}>
      <div className={styles.container}>
        <h1>Page not found</h1>
        <p className={styles.mutedText}>The page may have moved, or the link may be wrong.</p>
        <Button to="/">Go to dashboard</Button>
      </div>
    </div>
  );
}
