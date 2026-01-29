export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Pharmacy Admin' | 'Viewer';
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
  isEssential: boolean;
  ageWarnings: {
    child: string[];
    adult: string[];
    elderly: string[];
  };
  interactionWarnings: string[];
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
  isAlwaysOpen: boolean;
}

export interface ActivityLog {
  id: string;
  user: {
    name: string;
    role: User['role'];
  };
  action: string;
  timestamp: Date;
}
