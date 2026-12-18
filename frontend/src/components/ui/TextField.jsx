import { useId } from "react";

import styles from "./ui.module.css";

// Pass `options` ([{ value, label }]) to show a dropdown instead of a text box
export function TextField({ label, error, helperText, options, ...inputProps }) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error || helperText;
  const fieldProps = {
    id,
    className: styles.input,
    "aria-invalid": Boolean(error),
    "aria-describedby": message ? messageId : undefined,
    ...inputProps,
  };

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {options ? (
        <select {...fieldProps}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input {...fieldProps} />
      )}
      {message && (
        <p id={messageId} className={error ? styles.fieldError : styles.fieldHelp}>
          {message}
        </p>
      )}
    </div>
  );
}
