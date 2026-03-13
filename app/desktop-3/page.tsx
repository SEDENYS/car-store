import { HeroSection } from "@/components/HeroSection";
import { SectionHeading } from "@/components/SectionHeading";
import { CarCard } from "@/components/CarCard";
import styles from "./page.module.css";

const CARS = [
  {
    title: "Porsche Cayenne",
    price: "380 000 AED",
    year: "2021",
    brand: "PORSCHE",
    badge: "NEW",
    image: "/images/car-card-4.png",
  },
  {
    title: "Range Rover Sport",
    price: "410 000 AED",
    year: "2022",
    brand: "LAND ROVER",
    image: "/images/car-card-5.png",
  },
];

export default function Desktop3Page() {
  return (
    <main>
      <HeroSection />
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <SectionHeading title="CATALOG" />
          <div className={styles.cards}>
            {CARS.map((car) => (
              <CarCard
                key={car.title}
                title={car.title}
                price={car.price}
                year={car.year}
                brand={car.brand}
                badge={car.badge}
                image={car.image}
                href="/desktop-2"
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
