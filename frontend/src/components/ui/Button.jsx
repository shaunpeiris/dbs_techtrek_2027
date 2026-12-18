import { Link } from "react-router";

import styles from "./ui.module.css";

// Pass `to` when the button should open another page
export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  to,
  children,
  ...buttonProps
}) {
  const className = `${styles.button} ${styles[variant]} ${styles[size]}`;

  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={className}
      disabled={disabled || loading}
      aria-busy={loading}
      {...buttonProps}
    >
      {loading ? "Please wait…" : children}
    </button>
  );
}
