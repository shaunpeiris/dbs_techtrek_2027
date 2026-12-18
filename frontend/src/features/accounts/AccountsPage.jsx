import { useEffect, useState } from "react";

import styles from "../../components/layout/layout.module.css";
import { Alert } from "../../components/ui/Alert";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { DataTable } from "../../components/ui/DataTable";
import { Spinner } from "../../components/ui/Spinner";
import { AccountForm, accountTypes } from "./AccountForm";
import { deleteAccount, fetchAccounts } from "./accountsApi";

export function AccountsPage() {
  const [accounts, setAccounts] = useState(null);
  const [notice, setNotice] = useState(null);
  // The form is closed when this is null. { account } edits, {} adds a new one.
  const [openForm, setOpenForm] = useState(null);

  const showError = (error) => setNotice({ variant: "error", text: error.message });

  useEffect(() => {
    fetchAccounts().then(setAccounts).catch(showError);
  }, []);

  async function refreshAfter(message) {
    setNotice({ variant: "success", text: message });
    await fetchAccounts().then(setAccounts).catch(showError);
  }

  function handleSaved() {
    setOpenForm(null);
    refreshAfter("Account saved.");
  }

  async function handleDelete(account) {
    if (!window.confirm(`Delete "${account.name}"?`)) return;
    try {
      await deleteAccount(account.id);
      setOpenForm(null);
      refreshAfter("Account deleted.");
    } catch (error) {
      showError(error);
    }
  }

  const columns = [
    { key: "name", header: "Account" },
    {
      key: "type",
      header: "Type",
      render: (account) => accountTypes.find((type) => type.value === account.type).label,
    },
    { key: "balance", header: "Balance", type: "currency" },
    {
      key: "actions",
      header: "Actions",
      render: (account) => (
        <div className={styles.buttonRow}>
          <Button
            variant="ghost"
            aria-label={`Edit ${account.name}`}
            onClick={() => setOpenForm({ account })}
          >
            Edit
          </Button>
          <Button
            variant="ghost"
            aria-label={`Delete ${account.name}`}
            onClick={() => handleDelete(account)}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.pageHeader}>
        <h1>Accounts</h1>
        <Button onClick={() => setOpenForm({})}>Add account</Button>
      </div>

      {notice && <Alert variant={notice.variant}>{notice.text}</Alert>}

      {openForm && (
        <Card title={openForm.account ? "Edit account" : "New account"}>
          <AccountForm
            key={openForm.account?.id ?? "new"}
            account={openForm.account}
            onSaved={handleSaved}
            onCancel={() => setOpenForm(null)}
          />
        </Card>
      )}

      {accounts && (
        <Card>
          <DataTable
            columns={columns}
            rows={accounts}
            emptyMessage="No accounts yet. Add your first one to get started."
          />
        </Card>
      )}
      {!accounts && !notice && <Spinner />}
    </div>
  );
}
