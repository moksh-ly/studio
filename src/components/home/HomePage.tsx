"use client";

import React, { useState, useMemo } from 'react';
import type { Medicine, Pharmacy } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Pill, Search, Store, Building, Info } from 'lucide-react';
import MedicineInfoSheet from '@/components/medicine/MedicineInfoSheet';

interface HomePageProps {
  initialMedicines: Medicine[];
  initialPharmacies: Pharmacy[];
}

export default function HomePage({ initialMedicines, initialPharmacies }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);
  const [isSheetOpen, setSheetOpen] = useState(false);

  const filteredPharmacies = useMemo(() => {
    if (!searchQuery) {
      return initialPharmacies;
    }
    return initialPharmacies.filter(pharmacy => {
      const pharmacyNameMatch = pharmacy.name.toLowerCase().includes(searchQuery.toLowerCase());
      const cityNameMatch = pharmacy.city.toLowerCase().includes(searchQuery.toLowerCase());
      const medicineMatch = pharmacy.medicines.some(pm => {
        const medicine = initialMedicines.find(m => m.id === pm.medicineId);
        return medicine?.name.toLowerCase().includes(searchQuery.toLowerCase());
      });
      return pharmacyNameMatch || cityNameMatch || medicineMatch;
    });
  }, [searchQuery, initialPharmacies, initialMedicines]);
  
  const handleViewDetails = (medicine: Medicine) => {
    setSelectedMedicine(medicine);
    setSheetOpen(true);
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <section className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-foreground mb-3">Your Trusted Medicine Finder</h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
          Quickly locate pharmacies, check medicine availability, and get important drug information, all in one place.
        </p>
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by pharmacy, city, or medicine name..."
            className="w-full pl-12 h-14 text-base rounded-full shadow-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-headline font-bold mb-6 flex items-center gap-3">
          <Store className="w-8 h-8 text-primary" />
          Available Pharmacies
        </h2>
        {filteredPharmacies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPharmacies.map((pharmacy, index) => {
              const image = PlaceHolderImages.find(img => img.id === pharmacy.imageId);
              return (
                <Card 
                  key={pharmacy.id} 
                  className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in-up opacity-0"
                  style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                >
                  <CardHeader className="p-0">
                    {image && (
                      <div className="relative h-48 w-full">
                         <Image
                            src={image.imageUrl}
                            alt={image.description}
                            data-ai-hint={image.imageHint}
                            fill
                            className="object-cover"
                         />
                      </div>
                    )}
                     <div className="p-6 pb-2">
                      <CardTitle className="font-headline text-2xl">{pharmacy.name}</CardTitle>
                      <p className="text-muted-foreground flex items-center gap-2 mt-1">
                        <Building className="w-4 h-4" /> {pharmacy.city}
                      </p>
                     </div>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold mb-3 flex items-center gap-2"><Pill className="w-4 h-4 text-primary"/>Available Medicines</h4>
                    <div className="space-y-3">
                      {pharmacy.medicines.map(pm => {
                        const medicine = initialMedicines.find(m => m.id === pm.medicineId);
                        if (!medicine) return null;
                        return (
                          <div key={pm.medicineId} className="flex justify-between items-center bg-secondary/50 p-3 rounded-lg">
                            <div>
                              <span className="font-medium">{medicine.name}</span>
                              <div className="flex items-center gap-2 mt-1">
                                {pm.available ? (
                                  <Badge variant="default" className="bg-green-600 hover:bg-green-700">In Stock</Badge>
                                ) : (
                                  <Badge variant="destructive">Out of Stock</Badge>
                                )}
                                <span className="text-sm text-muted-foreground">Qty: {pm.stock}</span>
                              </div>
                            </div>
                            <Button size="sm" variant="ghost" onClick={() => handleViewDetails(medicine)}>
                              <Info className="mr-2 h-4 w-4" />
                              Details
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-card rounded-lg shadow-sm border border-dashed">
            <Search className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-semibold">No Pharmacies Found</h3>
            <p className="text-muted-foreground mt-2">
              We couldn't find any pharmacies matching your search. Try a different term.
            </p>
          </div>
        )}
      </section>

      {selectedMedicine && (
        <MedicineInfoSheet
          medicine={selectedMedicine}
          isOpen={isSheetOpen}
          onOpenChange={setSheetOpen}
        />
      )}
    </div>
  );
}
