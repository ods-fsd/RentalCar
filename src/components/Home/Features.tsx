import styles from './Features.module.css';

export const Features = () => {
  return (
    <section className={styles.features}>
      <div className="container">
        <h2 className={styles.title}>Why Choose Us</h2>
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <svg className={styles.icon}><use href="/sprite.svg#car" /></svg>
            </div>
            <h3 className={styles.cardTitle}>Wide Selection</h3>
            <p className={styles.cardDesc}>
              Choose from a versatile fleet of premium, family, and economy cars, perfectly suited for your needs.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <svg className={styles.icon}><use href="/sprite.svg#calendar" /></svg>
            </div>
            <h3 className={styles.cardTitle}>Flexible Booking</h3>
            <p className={styles.cardDesc}>
              Enjoy convenient rental terms. Rent a car for a day, a week, or a month with transparent pricing.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <svg className={styles.icon}><use href="/sprite.svg#check" /></svg>
            </div>
            <h3 className={styles.cardTitle}>Quality & Safety</h3>
            <p className={styles.cardDesc}>
              All our vehicles undergo regular maintenance and rigorous safety checks before every rental.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
