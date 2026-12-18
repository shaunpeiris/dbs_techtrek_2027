import { Outlet } from "react-router";

import { appConfig } from "../../config/appConfig";
import { Alert } from "../ui/Alert";
import styles from "./layout.module.css";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function PageLayout() {
  return (
    <div className={styles.page}>
      <title>{appConfig.appName}</title>
      <SiteHeader />
      {!appConfig.apiBaseUrl && (
        <Alert variant="warning">
          API not connected. This site is only showing the frontend, so logging in will not work.
        </Alert>
      )}
      <main className={styles.main}>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
