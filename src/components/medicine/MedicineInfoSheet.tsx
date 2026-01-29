"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import type { Medicine } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, AlertTriangle, Sunrise, Sunset, Sun, ShieldAlert } from 'lucide-react';
import { Separator } from '../ui/separator';

interface MedicineInfoSheetProps {
  medicine: Medicine | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export default function MedicineInfoSheet({ medicine, isOpen, onOpenChange }: MedicineInfoSheetProps) {
  if (!medicine) return null;

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="font-headline text-3xl">{medicine.name}</SheetTitle>
          <SheetDescription>{medicine.usage}</SheetDescription>
        </SheetHeader>
        <div className="py-6 space-y-6">
          <div>
            <h4 className="font-semibold text-lg mb-2 flex items-center gap-2"><Clock className="w-5 h-5" />Dosage</h4>
            <p className="text-muted-foreground">{medicine.dosage}</p>
          </div>

          <Separator />
          
          <div>
            <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" /> Timetable
            </h4>
            <div className="flex justify-around items-center text-center bg-muted/50 p-4 rounded-lg">
                <div className={`flex flex-col items-center gap-1 ${medicine.timetable.morning ? 'text-foreground' : 'text-muted-foreground/50'}`}>
                    <Sunrise className="w-6 h-6"/>
                    <span className="text-sm font-medium">Morning</span>
                </div>
                <div className={`flex flex-col items-center gap-1 ${medicine.timetable.afternoon ? 'text-foreground' : 'text-muted-foreground/50'}`}>
                    <Sun className="w-6 h-6"/>
                    <span className="text-sm font-medium">Afternoon</span>
                </div>
                <div className={`flex flex-col items-center gap-1 ${medicine.timetable.night ? 'text-foreground' : 'text-muted-foreground/50'}`}>
                    <Sunset className="w-6 h-6"/>
                    <span className="text-sm font-medium">Night</span>
                </div>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-lg mb-2 flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-500" />Benefits</h4>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {medicine.benefits.map((benefit, i) => <li key={i}>{benefit}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-2 flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-amber-500" />Side Effects</h4>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {medicine.sideEffects.map((effect, i) => <li key={i}>{effect}</li>)}
              </ul>
            </div>
          </div>
          
          <Separator />

          <div>
            <h4 className="font-semibold text-lg mb-2 flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-destructive" />Warnings</h4>
            <div className="space-y-2">
              {medicine.warnings.map((warning, i) => (
                <div key={i} className="bg-destructive/10 border-l-4 border-destructive text-destructive-foreground p-3 rounded-r-lg">
                  <p className="font-medium text-red-800">{warning}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
        <SheetFooter>
          <div className="w-full text-center p-4 bg-accent/30 rounded-lg">
            <p className="font-semibold text-accent-foreground">Always consult your doctor before taking any new medication.</p>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
