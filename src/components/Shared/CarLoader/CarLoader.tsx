'use client';

import { IoCarSport } from 'react-icons/io5';
import styles from './CarLoader.module.css';

interface CarLoaderProps {
  size?: number;
  fullPage?: boolean;
}

export const CarLoader = ({ size = 64, fullPage = false }: CarLoaderProps) => {
  return (
    <div className={fullPage ? styles.fullPageOverlay : styles.overlay}>
      <div className={styles.loaderContainer} style={{ width: size, height: size }}>
        <div className={styles.spinnerRing}></div>
        <div className={styles.carIconWrapper}>
          <IoCarSport size={size * 0.6} className={styles.carIcon} />
        </div>
      </div>
    </div>
  );
};