import type { Medicine, Pharmacy } from './types';

const medicines: Medicine[] = [
  {
    id: 'med1',
    name: 'Paracetamol',
    usage: 'For relief of mild to moderate pain and to reduce fever.',
    dosage: '1-2 tablets every 4-6 hours as needed. Do not exceed 8 tablets in 24 hours.',
    benefits: ['Pain relief', 'Fever reduction', 'Generally well-tolerated'],
    sideEffects: ['Nausea', 'Allergic reactions', 'Skin rash (rare)'],
    warnings: ['Do not take with other products containing paracetamol.', 'Consult a doctor if you have liver or kidney problems.'],
    timetable: { morning: true, afternoon: true, night: true },
  },
  {
    id: 'med2',
    name: 'Ibuprofen',
    usage: 'For relief of pain, inflammation, and fever.',
    dosage: '1-2 tablets every 4-6 hours with food. Do not exceed 6 tablets in 24 hours.',
    benefits: ['Anti-inflammatory', 'Pain relief', 'Reduces swelling'],
    sideEffects: ['Stomach upset', 'Heartburn', 'Dizziness'],
    warnings: ['Do not take if you have a history of stomach ulcers.', 'Avoid if you have heart disease or high blood pressure.'],
    timetable: { morning: true, afternoon: true, night: false },
  },
  {
    id: 'med3',
    name: 'Amoxicillin',
    usage: 'A penicillin antibiotic that fights bacteria.',
    dosage: 'As prescribed by the doctor. Usually one capsule every 8 or 12 hours.',
    benefits: ['Treats bacterial infections', 'Effective against a wide range of bacteria'],
    sideEffects: ['Diarrhea', 'Nausea', 'Yeast infections'],
    warnings: ['Complete the full course even if you feel better.', 'Inform your doctor if you are allergic to penicillin.'],
    timetable: { morning: true, afternoon: false, night: true },
  },
    {
    id: 'med4',
    name: 'Cetirizine',
    usage: 'An antihistamine used to relieve allergy symptoms.',
    dosage: 'One tablet once daily.',
    benefits: ['Relieves sneezing, runny nose, and itchy eyes', 'Non-drowsy for most people'],
    sideEffects: ['Drowsiness', 'Dry mouth', 'Tiredness'],
    warnings: ['Avoid alcohol while taking this medication.', 'Consult a doctor if you are pregnant or breastfeeding.'],
    timetable: { morning: false, afternoon: false, night: true },
  },
];

const pharmacies: Pharmacy[] = [
  {
    id: 'pharma1',
    name: 'City Health Pharmacy',
    city: 'Metropolis',
    imageId: 'pharmacy-1',
    medicines: [
      { medicineId: 'med1', stock: 150, available: true },
      { medicineId: 'med2', stock: 80, available: true },
      { medicineId: 'med4', stock: 200, available: true },
    ],
  },
  {
    id: 'pharma2',
    name: 'Wellness Drug Store',
    city: 'Star City',
    imageId: 'pharmacy-2',
    medicines: [
      { medicineId: 'med1', stock: 200, available: true },
      { medicineId: 'med2', stock: 0, available: false },
      { medicineId: 'med3', stock: 50, available: true },
    ],
  },
  {
    id: 'pharma3',
    name: 'Suburbia Meds',
    city: 'Central City',
    imageId: 'pharmacy-3',
    medicines: [
      { medicineId: 'med2', stock: 120, available: true },
      { medicineId: 'med3', stock: 90, available: true },
      { medicineId: 'med4', stock: 30, available: true },
    ],
  },
  {
    id: 'pharma4',
    name: 'Apex Pharmaceuticals',
    city: 'Gotham',
    imageId: 'pharmacy-4',
    medicines: [
      { medicineId: 'med1', stock: 300, available: true },
      { medicineId: 'med3', stock: 25, available: true },
    ],
  },
];

export const getMedicines = () => medicines;
export const getPharmacies = () => pharmacies;
