'use client';

import React from 'react';
import Link from 'next/link';
import { FileText, Zap } from 'lucide-react';
import styles from './Navbar.module.css';

export const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <FileText size={24} color="white" />
          </div>
          <span className={styles.logoText}>
            Invoice<span className={styles.glow}>Gen</span>
          </span>
        </Link>
        
        <div className={styles.links}>
          <Link href="/editor" className={styles.link}>Editor</Link>
          <a href="#" className={styles.link}>Features</a>
          <a href="#" className={styles.link}>Pricing</a>
        </div>

        <div className={styles.actions}>
          <button className={styles.signInBtn}>Sign In</button>
          <Link href="/editor" className={styles.getStarted}>
            <Zap size={16} fill="white" />
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
};
