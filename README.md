# RentalCar - Car Rental Frontend Application

## Description
RentalCar is a modern web application for a car rental company. It allows users to browse a catalog of available cars, filter them based on their preferences (brand, rental price per hour, and mileage), view detailed information for each car, and submit booking requests. 

This project was built according to the provided requirements using **Next.js (App Router)** and **TypeScript**, showcasing clean, component-based development and modern web development practices.

---

## Key Features
- **Interactive Home Page**: Features an engaging hero banner and a clear call-to-action redirecting directly to the catalog.
- **Dynamic Catalog Page**: Displays car cards fetched via API with functionality to mark cars as favorites. Includes a "Load More" button to fetch additional items with offset pagination.
- **Advanced Backend Filtering**: Users can filter the fleet by:
  - Car Brand (dropdown)
  - Max rental price per hour (dropdown)
  - Car mileage ("From" and "To" input fields)
*(Filtering logic is strictly handled by the API backend.)*
- **Detailed Car Page**: View full specifications, functional highlights, accessories, and rental conditions for any car.
- **Booking Form**: Allows users to seamlessly submit a rental query directly from the car's detail page.
- **State Management**: Uses **Zustand** for centralized state handling, persistent favorites, and global filtering context.
- **Responsive & Semantic Design**: Adheres to modern CSS Module styling. Uses semantic HTML structures with accessibility practices in mind.

---

## Technologies Used
- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: CSS Modules (`.module.css`) & Global Variables
- **State Management**: Zustand (+ `zustand/middleware` for localStorage persist)
- **Data Fetching**: Axios
- **UI Libraries**: `react-select` (for custom accessible dropdowns)
- **Deployment**: Vercel

---

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <your_repo_link>
   cd rentalcar
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   *The app will be available at [http://localhost:3000](http://localhost:3000).*

---

## Project Structure
- `src/app`: Next.js App Router structure (Root layout, Home page, Catalog page, Dynamic Car Detail route `[id]`).
- `src/components`: Reusable UI components (Hero, Header, Footer, Filters, CarCard).
- `src/store`: Zustand stores (`useCarStore.ts`).
- `src/services`: Axios API fetching configurations (`api.ts`).
- `src/utils`: Helper functions (`parseAddress`, `parseConditions`, formatting).
- `src/types`: TypeScript interfaces for the application.

---

## Author
Developed as a test case for frontend proficiency for GoIT.
