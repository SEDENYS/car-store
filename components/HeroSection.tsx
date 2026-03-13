"use client";

import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import styles from "./HeroSection.module.css";

type HeroSectionProps = {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
};

const DEFAULT_TITLE = "FIND YOUR NEXT CAR";
const DEFAULT_SUBTITLE = "PREMIUM CARS FROM DUBAI";
const DEFAULT_CTA_TEXT = "LET'S GO";

export function HeroSection({
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
  ctaText = DEFAULT_CTA_TEXT,
  ctaHref = "/desktop-1",
}: HeroSectionProps) {
  const shadowId = useId();
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroSection__bg}>
        <div className={styles.heroSection__header}>
          <TopBar variant="hero" />
          <Navbar variant="hero" />
        </div>
        <div className={styles.heroSection__image} aria-hidden />
        <div className={styles.heroSection__overlay} />
        <div className={styles.heroSection__content}>
          <div className={styles.heroSection__headlines}>
            <h1 className={styles.heroSection__title}>{title}</h1>
            <p className={styles.heroSection__subtitle}>{subtitle}</p>
          </div>
        </div>
      </div>
      <div className={styles.heroSection__ctaBar}>
        <Link href={ctaHref} className={styles.heroSection__cta}>
          <span className={styles.heroSection__ctaShape} aria-hidden>
            <svg
              viewBox="0 0 322 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="presentation"
            >
              <defs>
                <filter id={shadowId} x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="rgba(0,0,0,0.08)" />
                </filter>
              </defs>
              <rect
                x="0.5"
                y="0.5"
                width="319"
                height="45"
                rx="22.5"
                ry="22.5"
                fill="#F5F4EF"
                stroke="rgba(0,0,0,0.15)"
                strokeWidth="1"
                filter={`url(#${shadowId})`}
              />
            </svg>
          </span>
          <Image
            src="/images/lets-go.png"
            alt={ctaText}
            width={118}
            height={23}
            className={styles.heroSection__ctaImage}
            priority
          />
        </Link>
      </div>
    </section>
  );
}
