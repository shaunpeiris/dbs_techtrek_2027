import { useEffect, useState } from "react";

import styles from "../../components/layout/layout.module.css";
import { Alert } from "../../components/ui/Alert";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { formatCurrency } from "../../components/ui/DataTable";
import { Spinner } from "../../components/ui/Spinner";
import { fetchAccounts } from "../accounts/accountsApi";
import { useAuth } from "../auth/AuthContext";

export function DashboardPage() {
  const { user } = useAuth();
  const [accounts, setAccounts] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    fetchAccounts()
      .then(setAccounts)
      .catch((error) => setErrorMessage(error.message));
  }, []);

  return (
    <>
      <div className={styles.hero}>
        <div className={styles.container}>
          <h1>Welcome, {user.name}</h1>
          <p className={styles.mutedText}>Here is a quick look at your money today.</p>
          <Button to="/accounts" size="lg">
            View accounts
          </Button>
        </div>
      </div>

      <div className={styles.container}>
        {errorMessage && <Alert variant="error">{errorMessage}</Alert>}
        {accounts && (
          <div className={styles.cardGrid}>
            <Card title="Accounts">
              <p className={styles.bigNumber}>{accounts.length}</p>
            </Card>
            <Card title="Total balance">
              <p className={styles.bigNumber}>
                {formatCurrency(
                  accounts.reduce((total, account) => total + Number(account.balance), 0),
                )}
              </p>
            </Card>
          </div>
        )}
        {!accounts && !errorMessage && <Spinner />}
      </div>
    </>
  );
}
