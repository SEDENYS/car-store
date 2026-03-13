"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "@/app/desktop-1/page.module.css";

const BODY_TYPES = [
  { label: "SUV", image: "/images/car-card-95.png" },
  { label: "Sedan", image: "/images/car-card-96.png" },
  { label: "Wagon", image: "/images/car-card-97.png" },
  { label: "Hatch", image: "/images/car-card-98.png" },
  { label: "Ute", image: "/images/car-card-99.png" },
  { label: "Convertible", image: "/images/car-card-100.png" },
];

const BRANDS = [
  { label: "Toyota", image: "/images/car-card-693.png" },
  { label: "Mazda", image: "/images/car-card-675.png" },
  { label: "Chevrolet", image: "/images/car-card-654.png" },
  { label: "Audi", image: "/images/car-card-650.png" },
  { label: "Volkswagen", image: "/images/car-card-694.png" },
  { label: "Kia", image: "/images/car-card-668.png" },
  { label: "Hyundai", image: "/images/car-card-663.png" },
];

type Tab = "bodyType" | "brand";

export function ChooseVehicleSection() {
  const [activeTab, setActiveTab] = useState<Tab>("bodyType");

  return (
    <div className={styles.chooseVehicle}>
      <h2 className={styles.chooseVehicle__title}>CHOOSE YOUR VEHICLE</h2>
      <div className={styles.chooseVehicle__toggle}>
        <button
          type="button"
          className={`${styles.chooseVehicle__btn} ${
            activeTab === "bodyType" ? styles.chooseVehicle__btn_active : ""
          }`}
          onClick={() => setActiveTab("bodyType")}
        >
          BODY TYPE
        </button>
        <button
          type="button"
          className={`${styles.chooseVehicle__btn} ${
            activeTab === "brand" ? styles.chooseVehicle__btn_active : ""
          }`}
          onClick={() => setActiveTab("brand")}
        >
          BRAND
        </button>
      </div>
      {activeTab === "bodyType" ? (
        <div className={styles.chooseVehicle__bodyTypes}>
          {BODY_TYPES.map((item) => (
            <div key={item.label} className={styles.bodyTypeItem}>
              <div className={styles.bodyTypeItem__imageWrap}>
                <Image
                  src={item.image}
                  alt=""
                  width={188}
                  height={72}
                  className={styles.bodyTypeItem__image}
                />
              </div>
              <span className={styles.bodyTypeItem__label}>{item.label}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.chooseVehicle__bodyTypes}>
          {BRANDS.map((item) => (
            <div key={item.label} className={`${styles.bodyTypeItem} ${styles.bodyTypeItem_brand}`}>
              <div className={styles.bodyTypeItem__imageWrap}>
                <Image
                  src={item.image}
                  alt=""
                  width={188}
                  height={72}
                  className={styles.bodyTypeItem__image}
                />
              </div>
              <span className={styles.bodyTypeItem__label}>{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
