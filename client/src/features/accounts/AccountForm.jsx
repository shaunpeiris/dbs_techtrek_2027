import { useState } from "react";

import styles from "../../components/layout/layout.module.css";
import { Alert } from "../../components/ui/Alert";
import { Button } from "../../components/ui/Button";
import { TextField } from "../../components/ui/TextField";
import { createAccount, updateAccount } from "./accountsApi";

export const accountTypes = [
  { value: "savings", label: "Savings" },
  { value: "current", label: "Current" },
  { value: "fixed_deposit", label: "Fixed deposit" },
];

function validate({ name, balance }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter an account name";
  if (balance === "" || Number(balance) < 0) errors.balance = "Enter a balance of 0 or more";
  return errors;
}

// Leave out `account` to add a new one
export function AccountForm({ account, onSaved, onCancel }) {
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const foundErrors = validate(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await (account ? updateAccount(account.id, values) : createAccount(values));
      onSaved();
    } catch (error) {
      setErrors({ form: error.message, ...error.fieldErrors });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {errors.form && <Alert variant="error">{errors.form}</Alert>}
      <TextField
        label="Account name"
        name="name"
        maxLength={100}
        defaultValue={account?.name}
        error={errors.name}
      />
      <TextField
        label="Type"
        name="type"
        options={accountTypes}
        defaultValue={account?.type}
        error={errors.type}
      />
      <TextField
        label="Balance (SGD)"
        name="balance"
        type="number"
        min="0"
        step="0.01"
        defaultValue={account?.balance}
        error={errors.balance}
      />
      <div className={styles.buttonRow}>
        <Button type="submit" loading={isSubmitting}>
          Save
        </Button>
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
