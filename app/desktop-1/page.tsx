import { HeroSection } from "@/components/HeroSection";
import { SectionHeading } from "@/components/SectionHeading";
import { CarCard } from "@/components/CarCard";
import { CategoryCard } from "@/components/CategoryCard";
import { ChooseVehicleSection } from "@/components/ChooseVehicleSection";
import styles from "./page.module.css";

const CATEGORIES = [
  {
    title: "Luxury & Premium",
    image: "/images/car-card-122.png",
    href: "/desktop-2",
    size: "large" as const,
  },
  {
    title: "AUTOPARTS",
    image: "/images/car-card-123.png",
    href: "/desktop-1#autoparts",
    size: "small" as const,
  },
  {
    title: "SERVICING",
    image: "/images/car-card-124.png",
    href: "/desktop-1#servicing",
    size: "small" as const,
  },
];

const HOT_DEALS = [
  {
    title: "Lexus LX LX500d",
    price: "458 750 AED",
    year: "2022",
    brand: "LEXUS",
    badge: "NEW",
    image: "/images/car-card-1.png",
  },
  {
    title: "Mercedes-Benz G-Class",
    price: "720 000 AED",
    year: "2023",
    brand: "MERCEDES",
    badge: "NEW",
    image: "/images/car-card-2.png",
  },
  {
    title: "BMW X7",
    price: "520 000 AED",
    year: "2022",
    brand: "BMW",
    image: "/images/car-card-3.png",
  },
  {
    title: "Mitsubishi Pajero Sport GLX",
    price: "458 750 AED",
    year: "2023",
    brand: "MITSUBISHI",
    badge: "NEW",
    image: "/images/car-card-4.png",
  },
  {
    title: "Lexus UX UX200 Luxury",
    price: "458 750 AED",
    year: "2022",
    brand: "LEXUS",
    badge: "NEW",
    image: "/images/car-card-5.png",
  },
  {
    title: "Porsche Cayenne",
    price: "380 000 AED",
    year: "2021",
    brand: "PORSCHE",
    badge: "NEW",
    image: "/images/car-card-6.png",
  },
  {
    title: "Range Rover Sport",
    price: "410 000 AED",
    year: "2022",
    brand: "LAND ROVER",
    image: "/images/car-card-7.png",
  },
  {
    title: "Toyota Land Cruiser",
    price: "395 000 AED",
    year: "2023",
    brand: "TOYOTA",
    badge: "NEW",
    image: "/images/car-card-8.png",
  },
];

export default function Desktop1Page() {
  return (
    <main>
      <HeroSection />
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <SectionHeading title="CATEGORIES" />
          <div className={styles.categoryCards}>
            <div className={styles.categoryCardsLeft}>
              <CategoryCard
                key={CATEGORIES[0].title}
                title={CATEGORIES[0].title}
                image={CATEGORIES[0].image}
                href={CATEGORIES[0].href}
                size="large"
              />
            </div>
            <div className={styles.categoryCardsRight}>
              {CATEGORIES.slice(1).map((cat) => (
                <CategoryCard
                  key={cat.title}
                  title={cat.title}
                  image={cat.image}
                  href={cat.href}
                  size="small"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <ChooseVehicleSection />
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <SectionHeading title="HOT DEALS" />
          <div className={styles.cards}>
            {HOT_DEALS.map((car) => (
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
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.imageFrame}>
            <img
              src="/images/car-card-5.png"
              alt=""
              className={styles.imageFrame__image}
            />
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.howToBuy}>
            <h2 className={styles.howToBuy__title}>
              HOW TO BUY A CAR WITH DELIVERY TO CIS COUNTRIES
            </h2>
            <div className={styles.howToBuy__grid}>
              <div className={styles.howToBuy__gridRow}>
                <div className={styles.howToBuy__card} data-size="325-250">
                  <span className={styles.howToBuy__num}>1</span>
                  <h3 className={styles.howToBuy__cardTitle}>REQUEST</h3>
                  <p className={styles.howToBuy__desc}>
                    You call us or leave a request on the website, and our
                    manager will contact you.
                  </p>
                </div>
                <div className={styles.howToBuy__card} data-size="560-250">
                  <span className={styles.howToBuy__num}>2</span>
                  <h3 className={styles.howToBuy__cardTitle}>AGREEMENT</h3>
                  <p className={styles.howToBuy__desc}>
                    We agree on the car, discuss the terms, and sign the
                    contract. You make a prepayment.
                  </p>
                </div>
                <div className={styles.howToBuy__card} data-size="428-250">
                  <span className={styles.howToBuy__num}>3</span>
                  <h3 className={styles.howToBuy__cardTitle}>PAYMENT</h3>
                  <p className={styles.howToBuy__desc}>
                    After signing the contract, an invoice for the car is
                    issued.
                  </p>
                </div>
              </div>
              <div className={styles.howToBuy__gridRow}>
                <div className={styles.howToBuy__card} data-size="545-245">
                  <span className={styles.howToBuy__num}>4</span>
                  <h3 className={styles.howToBuy__cardTitle}>DELIVERY</h3>
                  <p className={styles.howToBuy__desc}>
                    You wait from 30 to 60 days, depending on the destination
                    country and delivery point.
                  </p>
                </div>
                <div className={styles.howToBuy__card} data-size="781-245">
                  <span className={styles.howToBuy__num}>5</span>
                  <h3 className={styles.howToBuy__cardTitle}>SEND A REQUEST</h3>
                  <p className={styles.howToBuy__desc}>
                    Leave your contact details and we will definitely get in
                    touch with you.
                  </p>
                  <button type="button" className={styles.howToBuy__btn}>
                    LEAVE A REQUEST
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.imageFrameOverlay}>
            <img
              src="/images/car-card-6.png"
              alt=""
              className={styles.imageFrameOverlay__image}
            />
            <div className={styles.imageFrameOverlay__cards}>
              <div className={styles.overlayCard}>
                <h3 className={styles.overlayCard__title}>BUYING A CAR</h3>
                <p className={styles.overlayCard__text}>
                  At our dealership, you can purchase new cars. You can also use
                  our vehicle selection service for cars with mileage and
                  vehicles from U.S. auctions.
                </p>
              </div>
              <div className={styles.overlayCard}>
                <h3 className={styles.overlayCard__title}>PERSONAL APPROACH</h3>
                <p className={styles.overlayCard__text}>
                  Our services also include sales and personalized selection of
                  motorcycles, quad bikes, commercial transport, and special-purpose
                  vehicles.
                </p>
              </div>
              <div className={styles.overlayCard}>
                <h3 className={styles.overlayCard__title}>
                  EXPERIENCE AND RELIABILITY
                </h3>
                <p className={styles.overlayCard__text}>
                  Over 9 years of successful work. During this time, we have
                  served a large number of corporate and private clients.
                </p>
              </div>
              <div className={styles.overlayCard}>
                <h3 className={styles.overlayCard__title}>WORKING WITH US</h3>
                <p className={styles.overlayCard__text}>
                  A guarantee of reliable partnership, fair prices, and an
                  individual approach to every client.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
