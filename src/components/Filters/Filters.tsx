'use client';

import { useState } from 'react';
import Select, { StylesConfig, components } from 'react-select';
import { useCarStore } from '@/store/useCarStore';
import styles from './Filters.module.css';
import { brands } from '@/types/brands';

const brandsOptions = brands
  .map(b => ({ value: b, label: b }));

const prices = Array.from({ length: 20 }, (_, i) => ({
  value: ((i + 3) * 10).toString(),
  label: `${(i + 3) * 10}`
}));

type OptionType = {
  value: string;
  label: string;
};

const customStyles: StylesConfig<OptionType, false> = {
  control: (provided) => ({
    ...provided,
    height: '48px',
    borderRadius: '14px',
    backgroundColor: '#F7F7FB',
    border: 'none',
    boxShadow: 'none',
    cursor: 'pointer',
    '&:hover': {
      border: 'none',
    },
  }),
  indicatorSeparator: () => ({ display: 'none' }),
  valueContainer: (provided) => ({
    ...provided,
    padding: '0 18px',
  }),
  placeholder: (provided) => ({
    ...provided,
    color: '#121417',
    fontSize: '18px',
    fontWeight: 500,
  }),
  singleValue: (provided) => ({
    ...provided,
    color: '#121417',
    fontSize: '18px',
    fontWeight: 500,
  }),
  dropdownIndicator: (provided, state) => ({
    ...provided,
    padding: '0 18px 0 0',
    color: '#121417',
    transition: 'transform 0.3s ease',
    transform: state.selectProps.menuIsOpen ? 'rotate(180deg)' : 'none',
    '&:hover': {
      color: '#121417',
    }
  }),
  clearIndicator: (provided) => ({
    ...provided,
    padding: '0 8px',
    color: '#8A8A89',
    cursor: 'pointer',
    '&:hover': {
      color: '#121417',
    }
  }),
};

const CrossIcon = () => (
  <svg className={styles.crossIcon} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
    <path d="M14.348 14.849c-0.469 0.469-1.229 0.469-1.697 0l-2.651-3.030-2.651 3.029c-0.469 0.469-1.229 0.469-1.697 0-0.469-0.469-0.469-1.229 0-1.697l2.758-3.15-2.759-3.152c-0.469-0.469-0.469-1.228 0-1.697s1.228-0.469 1.697 0l2.652 3.031 2.651-3.031c0.469-0.469 1.228-0.469 1.697 0s0.469 1.229 0 1.697l-2.758 3.152 2.758 3.15c0.469 0.469 0.469 1.229 0 1.698z" />
  </svg>
);

export const Filters = () => {
  const { setFilters, fetchCars, filters } = useCarStore();
  
  const [selectedBrand, setSelectedBrand] = useState<OptionType | null>(
    filters.brand ? { value: filters.brand, label: filters.brand } : null
  );
  const [selectedPrice, setSelectedPrice] = useState<OptionType | null>(
    filters.price ? { value: filters.price, label: filters.price } : null
  );
  const [mileageFrom, setMileageFrom] = useState(filters.mileageFrom);
  const [mileageTo, setMileageTo] = useState(filters.mileageTo);

    const onReset = () => {
    setSelectedBrand(null);
    setSelectedPrice(null);
    setMileageFrom('');
    setMileageTo('');
    setFilters({ brand: '', price: '', mileageFrom: '', mileageTo: '' });
    fetchCars(1);
  };

  const onSearch = () => {
    setFilters({
      brand: selectedBrand?.value || '',
      price: selectedPrice?.value || '',
      mileageFrom,
      mileageTo,
    });
    fetchCars(1);
  };

    

  return (
    <div className={styles.filterWrapper}>
      <div className={styles.filterGroup}>
        <label className={styles.label}>Car brand</label>
        <Select
          value={selectedBrand}
          options={brandsOptions}
          placeholder="Choose a brand"
          isClearable
          instanceId="brand-select"
          onChange={setSelectedBrand}
          className={styles.selectBrandContainer}
          classNamePrefix="select"
          styles={customStyles}
          components={{
            DropdownIndicator: (props) => (
              <components.DropdownIndicator {...props}>
                <svg className={styles.dropdownIcon}>
                  <use href="/sprite.svg#down" />
                </svg>
              </components.DropdownIndicator>
            ),
          }}
        />
      </div>

      <div className={styles.filterGroup}>
        <label className={styles.label}>Price/ 1 hour</label>
        <Select
          value={selectedPrice}
          options={prices}
          placeholder="Choose a price"
          isClearable
          instanceId="price-select"
          onChange={setSelectedPrice}
          formatOptionLabel={(option, { context }) => (
            context === 'value' ? `To $${option.label}` : option.label
          )}
          className={styles.selectPriceContainer}
          classNamePrefix="select"
          styles={customStyles}
          components={{
            DropdownIndicator: (props) => (
              <components.DropdownIndicator {...props}>
                <svg className={styles.dropdownIcon}>
                  <use href="/sprite.svg#down" />
                </svg>
              </components.DropdownIndicator>
            ),
          }}
        />
      </div>

      <div className={styles.filterGroup}>
        <label className={styles.label}>Car mileage / km</label>
        <div className={styles.mileageInputs}>
          <div className={styles.inputWrapper}>
            <span className={styles.labelFrom}>From</span>
            <input 
              type="text" 
              className={styles.inputFrom}
              value={mileageFrom ? new Intl.NumberFormat('en-US').format(Number(mileageFrom)) : ''}
              onChange={(e) => setMileageFrom(e.target.value.replace(/\D/g, ''))}
            />
            {mileageFrom && (
              <button 
                type="button" 
                className={styles.clearInputBtn} 
                onClick={() => setMileageFrom('')}
              >
                <CrossIcon />
              </button>
            )}
          </div>
          <div className={styles.inputWrapper}>
            <span className={styles.labelTo}>To</span>
            <input 
              type="text" 
              className={styles.inputTo}
              value={mileageTo ? new Intl.NumberFormat('en-US').format(Number(mileageTo)) : ''}
              onChange={(e) => setMileageTo(e.target.value.replace(/\D/g, ''))}
            />
            {mileageTo && (
              <button 
                type="button" 
                className={styles.clearInputBtn} 
                onClick={() => setMileageTo('')}
              >
                <CrossIcon />
              </button>
            )}
          </div>
        </div>
      </div>

      <button className={styles.searchBtn} onClick={onSearch}>
        Search
      </button>

      {(selectedBrand || selectedPrice || mileageFrom || mileageTo) && (
        <button className={styles.resetBtn} onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
};