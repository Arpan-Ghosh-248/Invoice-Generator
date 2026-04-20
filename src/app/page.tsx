'use client';

import React from 'react';
import Link from 'next/link';
import styles from './landing.module.css';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Star } from 'lucide-react';

export default function Home() {
  return (
    <div className={styles.wrapper}>
      {/* Background Blobs */}
      <div className={styles.blob1}></div>
      <div className={styles.blob2}></div>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={`${styles.badge} animate-fade-in`}>
            <Star size={14} fill="currentColor" />
            <span>Trusted by 10,000+ businesses</span>
          </div>
          
          <h1 className={`${styles.title} animate-fade-in`}>
            Generate <span className="gradient-text">Professional</span> <br />
            GST Invoices in Seconds
          </h1>
          
          <p className={`${styles.description} animate-fade-in`}>
            The ultimate tool for Indian businesses. Compliant, fast, and 
            stunningly designed invoices that grow your brand.
          </p>

          <div className={`${styles.ctaGroup} animate-fade-in`}>
            <Link href="/editor" className="btn-primary">
              Get Started for Free
              <ArrowRight size={18} />
            </Link>
            <button className={styles.demoBtn}>
              <Zap size={18} />
              Watch Demo
            </button>
          </div>

          <div className={styles.features}>
            <div className={styles.featureItem}>
              <CheckCircle2 size={20} className={styles.featureIcon} />
              <span>GST Compliant</span>
            </div>
            <div className={styles.featureItem}>
              <ShieldCheck size={20} className={styles.featureIcon} />
              <span>Secure Storage</span>
            </div>
            <div className={styles.featureItem}>
              <Zap size={20} className={styles.featureIcon} />
              <span>Instant PDF</span>
            </div>
          </div>
        </div>

        {/* Mockup Preview */}
        <div className={`${styles.mockupContainer} animate-float`}>
          <div className={styles.mockup}>
            <div className={styles.mockupHeader}></div>
            <div className={styles.mockupBody}>
              <div className={styles.mockupLine}></div>
              <div className={`${styles.mockupLine} ${styles.short}`}></div>
              <div className={styles.mockupGrid}>
                <div className={styles.mockupCell}></div>
                <div className={styles.mockupCell}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className={styles.trustSection}>
        <p>POWERING MODERN COMMERCE ACROSS INDIA</p>
      </section>
    </div>
  );
}
