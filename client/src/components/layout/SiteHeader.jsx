import { useState } from "react";
import { Link, NavLink } from "react-router";

import { appConfig } from "../../config/appConfig";
import { useAuth } from "../../features/auth/AuthContext";
import { Button } from "../ui/Button";
import styles from "./layout.module.css";

export function SiteHeader() {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <Link to="/" className={styles.brand}>
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="32" height="32" />
          {appConfig.appName}
        </Link>

        <div className={styles.menuButton}>
          <Button
            variant="secondary"
            aria-expanded={isMenuOpen}
            aria-controls="site-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            Menu
          </Button>
        </div>

        {/* Any click inside the menu also closes it on small screens */}
        <div
          id="site-menu"
          className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ""}`}
          onClick={() => setIsMenuOpen(false)}
        >
          {user ? (
            <>
              <nav aria-label="Main" className={styles.nav}>
                <NavLink to="/">Dashboard</NavLink>
                <NavLink to="/accounts">Accounts</NavLink>
              </nav>
              <span className={styles.userName}>{user.name}</span>
              <Button variant="secondary" onClick={logout}>
                Log out
              </Button>
            </>
          ) : (
            <Button to="/login">Log in</Button>
          )}
        </div>
      </div>
    </header>
  );
}
