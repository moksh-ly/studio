"use client";

import React, { useState } from 'react';
import type { Medicine, Pharmacy, PharmacyMedicine } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Plus, Edit, Trash2, Pill, Store, Building, MoreVertical } from 'lucide-react';
import { Switch } from '../ui/switch';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface AdminDashboardProps {
  initialPharmacies: Pharmacy[];
  initialMedicines: Medicine[];
}

export default function AdminDashboard({ initialPharmacies, initialMedicines }: AdminDashboardProps) {
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>(initialPharmacies);
  const [medicines] = useState<Medicine[]>(initialMedicines);
  const [isFormOpen, setFormOpen] = useState(false);
  const [editingPharmacy, setEditingPharmacy] = useState<Pharmacy | null>(null);
  const { toast } = useToast();

  const handleAddPharmacy = () => {
    setEditingPharmacy(null);
    setFormOpen(true);
  };
  
  const handleEditPharmacy = (pharmacy: Pharmacy) => {
    setEditingPharmacy(pharmacy);
    setFormOpen(true);
  };

  const handleDeletePharmacy = (pharmacyId: string) => {
    setPharmacies(pharmacies.filter(p => p.id !== pharmacyId));
    toast({ title: "Success", description: "Pharmacy deleted." });
  };
  
  const handleSavePharmacy = (formData: Omit<Pharmacy, 'id' | 'imageId'> & {medicines: PharmacyMedicine[]}) => {
    if (editingPharmacy) {
      setPharmacies(pharmacies.map(p => p.id === editingPharmacy.id ? { ...editingPharmacy, ...formData } : p));
      toast({ title: "Success", description: "Pharmacy updated successfully." });
    } else {
      const newPharmacy: Pharmacy = {
        id: `pharma${pharmacies.length + 2}`,
        imageId: `pharmacy-${(pharmacies.length % 4) + 1}`,
        ...formData
      };
      setPharmacies([...pharmacies, newPharmacy]);
      toast({ title: "Success", description: "Pharmacy added successfully." });
    }
    setFormOpen(false);
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-headline font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage pharmacies and medicine stock.</p>
        </div>
        <Button onClick={handleAddPharmacy}>
          <Plus className="mr-2 h-4 w-4" /> Add Pharmacy
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pharmacies.map(pharmacy => (
          <Card key={pharmacy.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="font-headline text-2xl">{pharmacy.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2 pt-1"><Building className="w-4 h-4"/>{pharmacy.city}</CardDescription>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditPharmacy(pharmacy)}>
                            <Edit className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                    <Trash2 className="mr-2 h-4 w-4 text-destructive" /> 
                                    <span className="text-destructive">Delete</span>
                                </DropdownMenuItem>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the pharmacy.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeletePharmacy(pharmacy.id)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent>
              <h4 className="font-semibold mb-2 flex items-center gap-2"><Pill className="w-4 h-4"/>Stock Details</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                {pharmacy.medicines.map(pm => {
                  const medicine = medicines.find(m => m.id === pm.medicineId);
                  return (
                    <div key={pm.medicineId} className="flex justify-between items-center bg-secondary/50 p-2 rounded-md">
                      <div>
                        <p className="font-medium">{medicine?.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {pm.stock}</p>
                      </div>
                      <Badge variant={pm.available ? 'default' : 'destructive'} className={pm.available ? 'bg-green-500' : ''}>
                        {pm.available ? 'Available' : 'Unavailable'}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <PharmacyForm 
        isOpen={isFormOpen} 
        onOpenChange={setFormOpen} 
        pharmacy={editingPharmacy} 
        onSave={handleSavePharmacy}
        allMedicines={medicines}
      />
    </div>
  );
}

interface PharmacyFormProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    pharmacy: Pharmacy | null;
    onSave: (formData: Omit<Pharmacy, 'id' | 'imageId'> & {medicines: PharmacyMedicine[]}) => void;
    allMedicines: Medicine[];
}

function PharmacyForm({isOpen, onOpenChange, pharmacy, onSave, allMedicines}: PharmacyFormProps) {
    const [name, setName] = useState('');
    const [city, setCity] = useState('');
    const [managedMedicines, setManagedMedicines] = useState<PharmacyMedicine[]>([]);

    React.useEffect(() => {
        if (pharmacy) {
            setName(pharmacy.name);
            setCity(pharmacy.city);
            setManagedMedicines(pharmacy.medicines);
        } else {
            setName('');
            setCity('');
            setManagedMedicines([]);
        }
    }, [pharmacy, isOpen]);

    const handleAddMedicine = (medicineId: string) => {
        if (medicineId && !managedMedicines.some(m => m.medicineId === medicineId)) {
            setManagedMedicines([...managedMedicines, { medicineId, stock: 0, available: false }]);
        }
    };
    
    const handleUpdateMedicine = (medicineId: string, field: keyof PharmacyMedicine, value: string | number | boolean) => {
        setManagedMedicines(managedMedicines.map(m => m.medicineId === medicineId ? {...m, [field]: value} : m));
    }

    const handleRemoveMedicine = (medicineId: string) => {
        setManagedMedicines(managedMedicines.filter(m => m.medicineId !== medicineId));
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ name, city, medicines: managedMedicines });
    };

    const availableMedsToAdd = allMedicines.filter(med => !managedMedicines.some(pm => pm.medicineId === med.id));
    
    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle>{pharmacy ? 'Edit Pharmacy' : 'Add New Pharmacy'}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="overflow-y-auto px-1 space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Pharmacy Name</Label>
                        <Input id="name" value={name} onChange={e => setName(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" value={city} onChange={e => setCity(e.target.value)} required />
                    </div>

                    <div className="space-y-4 pt-4">
                       <h3 className="font-semibold text-lg">Manage Medicines</h3>
                       <div className="flex gap-2">
                        <Select onValueChange={handleAddMedicine}>
                            <SelectTrigger>
                                <SelectValue placeholder="Add a medicine to stock..." />
                            </SelectTrigger>
                            <SelectContent>
                                {availableMedsToAdd.length > 0 ? (
                                    availableMedsToAdd.map(med => <SelectItem key={med.id} value={med.id}>{med.name}</SelectItem>)
                                 ) : (
                                    <div className="p-2 text-sm text-muted-foreground">All medicines added.</div>
                                 )}
                            </SelectContent>
                        </Select>
                       </div>
                       
                        <div className="space-y-3 max-h-64 overflow-y-auto p-1">
                            {managedMedicines.map(pm => {
                                const medicine = allMedicines.find(m => m.id === pm.medicineId);
                                return (
                                    <div key={pm.medicineId} className="grid grid-cols-4 gap-2 items-center p-2 rounded-lg bg-secondary/50">
                                        <p className="font-medium col-span-4 sm:col-span-1">{medicine?.name}</p>
                                        <div className="col-span-2 sm:col-span-1">
                                            <Label htmlFor={`stock-${pm.medicineId}`} className="text-xs text-muted-foreground">Stock Qty</Label>
                                            <Input 
                                                id={`stock-${pm.medicineId}`} 
                                                type="number" 
                                                value={pm.stock}
                                                onChange={e => handleUpdateMedicine(pm.medicineId, 'stock', Number(e.target.value))}
                                                className="h-9"
                                            />
                                        </div>
                                        <div className="flex items-center space-x-2 justify-center col-span-2 sm:col-span-1">
                                            <Label htmlFor={`available-${pm.medicineId}`} className="text-xs text-muted-foreground">Available</Label>
                                            <Switch
                                                id={`available-${pm.medicineId}`}
                                                checked={pm.available}
                                                onCheckedChange={checked => handleUpdateMedicine(pm.medicineId, 'available', checked)}
                                            />
                                        </div>
                                        <div className="flex justify-end col-span-4 sm:col-span-1">
                                            <Button type="button" variant="ghost" size="icon" onClick={() => handleRemoveMedicine(pm.medicineId)}>
                                                <Trash2 className="h-4 w-4 text-destructive"/>
                                            </Button>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </form>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">Cancel</Button>
                    </DialogClose>
                    <Button type="submit" onClick={handleSubmit}>Save Changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}