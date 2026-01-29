export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Medicine {
  id: string;
  name: string;
  usage: string;
  dosage: string;
  benefits: string[];
  sideEffects: string[];
  warnings: string[];
  timetable: {
    morning: boolean;
    afternoon: boolean;
    night: boolean;
  };
}

export interface PharmacyMedicine {
  medicineId: string;
  stock: number;
  available: boolean;
}

export interface Pharmacy {
  id: string;
  name: string;
  city: string;
  medicines: PharmacyMedicine[];
  imageId: string;
}
