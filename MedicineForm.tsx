import React, { useState } from 'react';
import { Plus } from 'lucide-react';

interface MedicineFormProps {
  onAdd: (medicine: { name: string; dosage: string; frequency: string; reminderTime: string }) => void;
}

export const MedicineForm: React.FC<MedicineFormProps> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState('');
  const [reminderTime, setReminderTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !dosage || !frequency || !reminderTime) return;
    onAdd({ name, dosage, frequency, reminderTime });
    setName('');
    setDosage('');
    setFrequency('');
    setReminderTime('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <h2 className="text-xl font-bold text-gray-800">নতুন ঔষধ যোগ করুন</h2>
      <input type="text" placeholder="ঔষধের নাম" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 border rounded" required />
      <input type="text" placeholder="পরিমাণ (যেমন: ১ লিটারে ২ গ্রাম)" value={dosage} onChange={(e) => setDosage(e.target.value)} className="w-full p-2 border rounded" required />
      <input type="text" placeholder="ফ্রিকোয়েন্সি (যেমন: প্রতিদিন সকালে)" value={frequency} onChange={(e) => setFrequency(e.target.value)} className="w-full p-2 border rounded" required />
      <div className="flex items-center gap-2">
        <label className="text-sm text-gray-600">রিমাইন্ডার সময়:</label>
        <input type="time" value={reminderTime} onChange={(e) => setReminderTime(e.target.value)} className="p-2 border rounded flex-1" required />
      </div>
      <button type="submit" className="w-full bg-green-600 text-white p-2 rounded flex items-center justify-center gap-2 hover:bg-green-700">
        <Plus size={20} /> যোগ করুন
      </button>
    </form>
  );
};
