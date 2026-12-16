import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router";

import styles from "../../components/layout/layout.module.css";
import { Alert } from "../../components/ui/Alert";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { TextField } from "../../components/ui/TextField";
import { useAuth } from "./AuthContext";

function validate({ email, password }) {
  const errors = {};
  if (!email.includes("@")) errors.email = "Enter a valid email address";
  if (!password) errors.password = "Enter your password";
  return errors;
}

export function LoginPage() {
  const { user, login } = useAuth();
  const location = useLocation();
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user) return <Navigate to={location.state?.from ?? "/"} replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const foundErrors = validate(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await login(values);
    } catch (error) {
      setErrors({ form: error.message, ...error.fieldErrors });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={styles.narrowContainer}>
      <h1>Log in</h1>
      <Card>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {errors.form && <Alert variant="error">{errors.form}</Alert>}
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
            autoComplete="current-password"
            error={errors.password}
          />
          <Button type="submit" size="lg" loading={isSubmitting}>
            Log in
          </Button>
        </form>
      </Card>
      <p>
        New here? <Link to="/register">Create a profile</Link>
      </p>
    </div>
  );
}
