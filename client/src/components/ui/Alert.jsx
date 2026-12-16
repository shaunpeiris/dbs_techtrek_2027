import styles from "./ui.module.css";

// variant: success, warning, error or info
export function Alert({ variant = "info", children }) {
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`${styles.alert} ${styles[variant]}`}
    >
      {children}
    </div>
  );
}
