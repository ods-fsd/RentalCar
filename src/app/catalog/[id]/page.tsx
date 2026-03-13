'use client';

import { use, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useCarStore } from '@/store/useCarStore';
import { parseAddress } from '@/utils/parseAddress';
import { parseConditions } from '@/utils/parseConditions';
import { RentalForm } from '@/components/RentalForm/RentalForm';
import styles from './CarPage.module.css';
import { CarLoader } from '@/components/Shared/CarLoader/CarLoader';

export default function CarPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  
  const { cars, fetchCars } = useCarStore();
  const car = cars.find((c) => String(c.id) === id) || null;

  useEffect(() => {
    if (!car) {
      fetchCars(1);
    }
  }, [id, car, fetchCars]);

  if (!car) {
    return (
      <CarLoader />
    );
  }

  const conditionsArray = parseConditions(car.rentalConditions);
  const { city, country } = parseAddress(car.address);

  return (
    <div className="container">
      <div className={styles.pageInner}>
        <button className={styles.backBtn} onClick={() => router.back()}>
          ← Back to list
        </button>

        <div className={styles.mainWrapper}>
          
          <div className={styles.leftColumn}>
            <div className={styles.imageBlock}>
              <Image 
                src={car.img ?? '/placeholder-car.jpg'} 
                alt={`${car.brand} ${car.model}`}
                fill
                className={styles.image}
                priority
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/placeholder-car.jpg';
                }}
              />
            </div>

            <RentalForm />
          </div>

          <div className={styles.rightColumn}>
            <div className={styles.titleRow}>
              <h1 className={styles.title}>
                {car.brand} {car.model}, {car.year}
              </h1>
              <span className={styles.idText}>Id: {car.id}</span>
            </div>

            <div className={styles.metaRow}>
              <span className={styles.metaItem}>
                <svg className={styles.metaIcon}><use href="/sprite.svg#location" /></svg>
                {city}, {country}
              </span>
              <span className={styles.metaItem}>
                Mileage: {car.mileage.toLocaleString('en-US').replace(/,/g, ' ')} km
              </span>
            </div>

            <div className={styles.price}>$
              {car.rentalPrice}
            </div>

            <p className={styles.description}>{car.description}</p>

            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Rental Conditions:</h3>
              <div className={styles.list}>
                {conditionsArray.map((item: string, index: number) => (
                  <div key={`cond-${index}`} className={styles.listItem}>
                    <svg className={styles.listIcon}><use href="/sprite.svg#check" /></svg>
                    {item}
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Car Specifications:</h3>
              <div className={styles.list}>
                <div className={styles.listItem}>
                  <svg className={styles.listIcon}><use href="/sprite.svg#calendar" /></svg>
                  Year: {car.year}
                </div>
                <div className={styles.listItem}>
                  <svg className={styles.listIcon}><use href="/sprite.svg#car" /></svg>
                  Type: {car.type}
                </div>
                <div className={styles.listItem}>
                  <svg className={styles.listIcon}><use href="/sprite.svg#fuel" /></svg>
                  Fuel Consumption: {car.fuelConsumption}
                </div>
                <div className={styles.listItem}>
                  <svg className={styles.listIcon}><use href="/sprite.svg#setting" /></svg>
                  Engine Size: {car.engineSize}
                </div>
              </div>
            </section>

            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Accessories and functionalities:</h3>
              <div className={styles.list}>
                {car.accessories?.map((item: string, index: number) => (
                  <div key={`acc-${index}`} className={styles.listItem}>
                    <svg className={styles.listIcon}><use href="/sprite.svg#check" /></svg>
                    {item}
                  </div>
                ))}
                {car.functionalities?.map((item: string, index: number) => (
                  <div key={`func-${index}`} className={styles.listItem}>
                    <svg className={styles.listIcon}><use href="/sprite.svg#check" /></svg>
                    {item}
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}