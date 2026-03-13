import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Car } from '@/types/car';
import { getCars, getCarById } from '@/services/api';

interface Filters {
  brand: string;
  price: string;
  mileageFrom: string;
  mileageTo: string;
}

interface CarState {
  cars: Car[];
  currentCar: Car | null;
  favorites: Car[];
  page: number;
  total: number;
  isLoading: boolean;
  error: string | null;
  filters: Filters;
  setFilters: (filters: Partial<Filters>) => void;
  fetchCars: (page: number) => Promise<void>;
  fetchCarById: (id: string) => Promise<void>;
  toggleFavorite: (car: Car) => void;
  resetCars: () => void;
  clearCurrentCar: () => void;
}

export const useCarStore = create<CarState>()(
  persist(
    (set, get) => ({
      cars: [],
      currentCar: null,
      favorites: [],
      page: 1,
      total: 0,
      isLoading: false,
      error: null,

filters: {
  brand: '',
  price: '',
  mileageFrom: '',
  mileageTo: '',
},

setFilters: (newFilters) => 
  set((state) => ({ 
    filters: { ...state.filters, ...newFilters } 
  })),

      fetchCars: async (page: number) => {
        if (page === 1) {
          set({ isLoading: true, error: null, cars: [] }); 
        } else {
          set({ isLoading: true, error: null });
        }
        
        try {
          const { filters } = get();
          const data = await getCars(page, filters);
          
          set((state) => ({
            cars: page === 1 ? data.cars : [...state.cars, ...data.cars],
            total: data.totalCars || data.cars.length,
            page: page,
          }));
        } catch {
          set({ error: 'Не вдалося завантажити авто' });
        } finally {
          set({ isLoading: false });
        }
      },

      fetchCarById: async (id: string) => {
        const existingCar = get().cars.find(c => c.id === id);
        if (existingCar) {
          set({ currentCar: existingCar, error: null, isLoading: false });
          return;
        }

        set({ isLoading: true, error: null });
        try {
          const data = await getCarById(id);
          set({ currentCar: data });
        } catch {
          set({ error: 'Не вдалося завантажити авто за ID' });
        } finally {
          set({ isLoading: false });
        }
      },

      toggleFavorite: (car: Car) => {
        const { favorites } = get();
        const isFavorite = favorites.some((fav) => fav.id === car.id);

        if (isFavorite) {
          set((state) => ({
            favorites: state.favorites.filter((fav) => fav.id !== car.id),
          }));
        } else {
          set((state) => ({
            favorites: [...state.favorites, car],
          }));
        }
      },

      resetCars: () => set({ cars: [], page: 1 }),
      clearCurrentCar: () => set({ currentCar: null }),
    }),
    {
      name: 'rental-car-storage', 
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ favorites: state.favorites }), 
    }
  )
);