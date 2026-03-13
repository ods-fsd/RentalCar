import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}> 
        <div className={styles.brandInfo}>
          <Link href="/" className={styles.logo}>
            <Image 
              src="/logo.svg" 
              alt="RentalCar Logo" 
              width={102}
              height={16} 
              priority 
            />
          </Link>
          <p className={styles.description}>
            Premium car rental service in Ukraine. We provide the best cars for your comfortable and safe journeys.
          </p>
        </div>

        <p className={styles.copyright}>
          © {new Date().getFullYear()} RentalCar. All rights reserved.
        </p>
      </div>
    </footer>
  );
};