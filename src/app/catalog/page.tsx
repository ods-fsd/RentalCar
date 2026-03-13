'use client';

import { useEffect } from 'react';
import { useCarStore } from '@/store/useCarStore';
import { CarCard } from '@/components/Catalog/CarCard';
import dynamic from 'next/dynamic';
import styles from './CatalogPage.module.css';
import { CarLoader } from '@/components/Shared/CarLoader/CarLoader';

const Filters = dynamic(() => import('@/components/Filters/Filters').then(mod => mod.Filters), {
  ssr: false,
});

export default function CatalogPage() {
  const { cars, fetchCars, isLoading, page, total } = useCarStore();

  useEffect(() => {
    if (cars.length === 0) {
      fetchCars(1);
    }
  }, [fetchCars, cars.length]);

  const hasMore = cars.length < total;
 


  return (
    <div className="container">
      <section className={styles.catalogSection}>
        <Filters />
        <div className={styles.carGrid}>
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        {isLoading && <CarLoader size={80} />}

        {!isLoading && hasMore && (
          <button 
            className={styles.loadMore} 
            onClick={() => fetchCars(page + 1)}
          >
            Load more
          </button>
        )}

        {!isLoading && cars.length === 0 && (
          <p className={styles.status}>No cars found. Try changing filters.</p>
        )}
      </section>
    </div>
  );
}