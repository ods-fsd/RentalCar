import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://car-rental-api.goit.global',
});

export interface FiltersParams {
  brand?: string;
  price?: string;
  mileageFrom?: string;
  mileageTo?: string;
}

export const getCars = async (page = 1, filters: FiltersParams = {}) => {
  const { brand, price, mileageFrom, mileageTo } = filters;
  
  const params = new URLSearchParams({
    page: String(page),
    limit: '12',
  });

  if (brand) params.append('brand', brand);
  if (price) params.append('rentalPrice', price);
  if (mileageFrom) params.append('minMileage', mileageFrom);
  if (mileageTo) params.append('maxMileage', mileageTo);

  const { data } = await instance.get(`/cars?${params.toString()}`);
  return data;
};

export const getCarById = async (id: string) => {
  const { data } = await instance.get(`/cars/${id}`);
  return data;
};