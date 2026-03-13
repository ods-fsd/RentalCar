export const formatMileage = (mileage: number): string => {
  return mileage.toLocaleString('uk-UA').replace(',', ' ');
};