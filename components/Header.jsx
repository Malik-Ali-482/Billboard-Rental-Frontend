'use client';

import { useEffect, useState } from 'react';
import { getUser, isLoggedIn, logout } from '@/lib/auth';
import Link from 'next/link';

const styles = {
  header: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(10px)',
    padding: '20px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #eaeaea',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#0070f3',
    textDecoration: 'none',
  },
  nav: {
    display: 'flex',
    gap: '25px',
    alignItems: 'center',
  },
  navLink: {
    textDecoration: 'none',
    color: '#555',
    fontSize: '16px',
    fontWeight: 500,
  },
  button: {
    backgroundColor: '#0070f3',
    color: 'white',
    border: 'none',
    padding: '8px 15px',
    borderRadius: '5px',
    cursor: 'pointer',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: 500,
  },
  logoutButton: {
    background: 'none',
    border: 'none',
    color: '#555',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 500,
    fontFamily: 'inherit',
  }
};

export default function Header() {
  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isLoggedIn()) {
      setUser(getUser());
    }
  }, []);

  const renderNavLinks = () => {
    if (!mounted) {
      return null; // Don't render links on the server or before hydration
    }

    if (user) {
      // User is logged in
      switch (user.role) {
        case 'admin':
          return (
            <>
              <Link href="/admin/dashboard" style={styles.navLink}>Dashboard</Link>
              <Link href="/admin/billboards" style={styles.navLink}>Pending Billboards</Link>
              <button onClick={logout} style={styles.logoutButton}>Logout</button>
            </>
          );
        case 'owner':
          return (
            <>
              <Link href="/owner/dashboard" style={styles.navLink}>Dashboard</Link>
              <Link href="/owner/billboards" style={styles.navLink}>My Billboards</Link>
              <Link href="/owner/bookings" style={styles.navLink}>Bookings</Link>
              <button onClick={logout} style={styles.logoutButton}>Logout</button>
            </>
          );
        case 'advertiser':
          return (
            <>
              <Link href="/marketplace" style={styles.navLink}>Marketplace</Link>
              <Link href="/advertiser/dashboard" style={styles.navLink}>My Bookings</Link>
              <button onClick={logout} style={styles.logoutButton}>Logout</button>
            </>
          );
        default:
          return <button onClick={logout} style={styles.logoutButton}>Logout</button>;
      }
    } else {
      // User is logged out
      return (
        <>
          <Link href="/marketplace" style={styles.navLink}>Marketplace</Link>
          <Link href="/login" style={styles.navLink}>Login</Link>
          <Link href="/register" style={styles.button}>Sign Up</Link>
        </>
      );
    }
  };

  return (
    <header style={styles.header}>
      <Link href="/" style={styles.logo}>BillBoarder</Link>
      <nav style={styles.nav}>
        {renderNavLinks()}
      </nav>
    </header>
  );
}