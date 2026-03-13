import Image from 'next/image';
import Link from 'next/link';
import styles from './Hero.module.css';

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <Image
        src="/hero-bg.jpg"
        alt="Rental Car Background"
        fill
        priority
        className={styles.bgImage}
      />
      <div className={styles.overlay} />

      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Find your perfect rental car
          </h1>
          <p className={styles.subtitle}>
            Reliable and budget-friendly rentals for any journey
          </p>
          <Link href="/catalog" className={styles.button}>
            View Catalog
          </Link>
        </div>
      </div>
    </section>
  );
};