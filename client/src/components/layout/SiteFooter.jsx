import { Link } from "react-router";

import { appConfig } from "../../config/appConfig";
import styles from "./layout.module.css";

const linkColumns = [
  {
    title: "Explore",
    links: [
      { to: "/", label: "Dashboard" },
      { to: "/accounts", label: "Accounts" },
    ],
  },
  {
    title: "Get started",
    links: [
      { to: "/login", label: "Log in" },
      { to: "/register", label: "Create a profile" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerColumns}>
          {linkColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className={styles.footerTitle}>{column.title}</p>
              <ul>
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className={styles.copyright}>
          © {new Date().getFullYear()} {appConfig.appName}
        </p>
      </div>
    </footer>
  );
}
