'use client';

import Image from 'next/image';
import { Car } from '@/types/car';
import { useCarStore } from '@/store/useCarStore';
import styles from './CarCard.module.css';
import { formatMileage } from '@/utils/formatMileage';
import { parseAddress } from '@/utils/parseAddress';
import Link from 'next/link';

interface CarCardProps {
  car: Car;
}

export const CarCard = ({ car }: CarCardProps) => {
  const { favorites, toggleFavorite } = useCarStore();
  
  const isFavorite = favorites.some((fav) => fav.id === car.id);
  const { city, country } = parseAddress(car.address);

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image 
          src={car.img || '/placeholder-car.jpg'} 
          alt={car.brand}
          fill
          className={styles.image}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = '/placeholder-car.jpg';
          }}
        />
        <button 
  className={styles.favoriteBtn}
  onClick={() => toggleFavorite(car)}
>
  <svg>
    <use href={`/sprite.svg#${isFavorite ? 'favorite-active' : 'favorite-none'}`}></use>
  </svg>
</button>
      </div>

      <div className={styles.info}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>
            {car.brand} <span className={styles.accent}>{car.model}</span>, {car.year}
          </h3>
          <span className={styles.price}>${car.rentalPrice}</span>
        </div>

        <div className={styles.details}>
          <span>{city}</span>
          <span>{country}</span>
          <span>{car.rentalCompany}</span>
          <span>{car.type}</span>
          <span>{formatMileage(car.mileage)} km</span>
        </div>
      </div>

      <Link href={`/catalog/${car.id}`} className={styles.readMoreBtn}>
        Read more
      </Link>
      </div>
  );
};