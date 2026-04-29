import { useState, useEffect } from 'react';
import { MedicineForm } from './components/MedicineForm';
import { ScheduleList } from './components/ScheduleList';
import { Toaster, toast } from 'sonner';

interface Medicine {
  id: number;
  name: string;
  dosage: string;
  frequency: string;
  reminderTime: string;
}

function App() {
  const [medicines, setMedicines] = useState<Medicine[]>(() => {
    const saved = localStorage.getItem('chickenMedicines');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('chickenMedicines', JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      medicines.forEach(med => {
        if (med.reminderTime === currentTime && now.getSeconds() === 0) {
          toast.success(`রিমাইন্ডার: এখন ${med.name} দেওয়ার সময়!`, {
            description: `পরিমাণ: ${med.dosage}`,
            duration: 10000
          });
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [medicines]);

  const addMedicine = (med: Omit<Medicine, 'id'>) => {
    setMedicines([...medicines, { ...med, id: Date.now() }]);
  };

  const deleteMedicine = (id: number) => {
    setMedicines(medicines.filter(m => m.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <Toaster position="top-right" richColors />
      <header className="max-w-4xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-900">লেয়ার মুরগির ঔষধ ব্যবস্থাপক</h1>
        <p className="text-gray-600">আপনার খামারের ঔষধের সিডিউল ও রিমাইন্ডার এখানে পরিচালনা করুন।</p>
      </header>
      
      <main className="max-w-4xl mx-auto">
        <MedicineForm onAdd={addMedicine} />
        <ScheduleList medicines={medicines} onDelete={deleteMedicine} />
      </main>
    </div>
  );
}

export default App;
