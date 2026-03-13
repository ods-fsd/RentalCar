export interface Car {
  id: string;
  year: number;
  brand: string;
  model: string;
  type: string;
  img?: string | null;
  description: string;
  fuelConsumption: string; 
  engineSize: string;
  accessories: string[];
  functionalities: string[];
  rentalPrice: string;    
  rentalCompany: string;
  address: string;
  rentalConditions: string | string[]; 
  mileage: number;
}

export interface CarsResponse {
  cars: Car[];
  totalCars: number;
  page: number;
  totalPages: number;
}