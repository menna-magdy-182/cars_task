export interface Car {
  id: string;
  name: string;
  brand: string;
  price: number;
  year: number;
  image: string;
  images: string[];
  colors: string[];
  description: string;
  features: string[];
  transmission: CarTransmission;
  fuelType: CarFuelType;
  mileage: string;
  engineCapacity?: string;
}

export const enum CarFuelType {
  PETROL = "Petrol",
  DIESEL = "Diesel",
  ELECTRIC = "Electric",
  HYBRID = "Hybrid",
}

export const enum CarTransmission {
  AUTOMATIC = "Automatic",
  MANUAL = "Manual",
}
