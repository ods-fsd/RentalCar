'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

export const Header = () => {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className="container"> 
        <nav className={styles.nav}>
          <Link href="/" className={styles.logo}>
            <Image 
              src="/logo.svg" 
              alt="RentalCar Logo" 
              width={102}
              height={16} 
              priority 
            />
          </Link>
          
          <ul className={styles.navList}>
            <li>
              <Link href="/" className={`${styles.link} ${pathname === '/' ? styles.active : ''}`}>Home</Link>
            </li>
            <li>
              <Link href="/catalog" className={`${styles.link} ${pathname === '/catalog' ? styles.active : ''}`}>Catalog</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};