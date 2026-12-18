import { useState } from "react";
import { Link, Navigate } from "react-router";

import styles from "../../components/layout/layout.module.css";
import { Alert } from "../../components/ui/Alert";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { TextField } from "../../components/ui/TextField";
import { useAuth } from "./AuthContext";

function validate({ name, email, password }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your name";
  if (!email.includes("@")) errors.email = "Enter a valid email address";
  if (password.length < 8) errors.password = "Use at least 8 characters";
  return errors;
}

export function RegisterPage() {
  const { user, register } = useAuth();
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const foundErrors = validate(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await register(values);
    } catch (error) {
      setErrors({ form: error.message, ...error.fieldErrors });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={styles.narrowContainer}>
      <h1>Create a profile</h1>
      <Card>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {errors.form && <Alert variant="error">{errors.form}</Alert>}
          <TextField label="Name" name="name" autoComplete="name" error={errors.name} />
          <TextField
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            error={errors.email}
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            helperText="At least 8 characters"
            error={errors.password}
          />
          <Button type="submit" size="lg" loading={isSubmitting}>
            Create profile
          </Button>
        </form>
      </Card>
      <p>
        Already have a profile? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
}
