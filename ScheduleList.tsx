import React from 'react';
import { Trash2 } from 'lucide-react';

interface Medicine {
  id: number;
  name: string;
  dosage: string;
  frequency: string;
  reminderTime: string;
}

interface ScheduleListProps {
  medicines: Medicine[];
  onDelete: (id: number) => void;
}

export const ScheduleList: React.FC<ScheduleListProps> = ({ medicines, onDelete }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">মাসিক ঔষধ সিডিউল</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">নাম</th>
              <th className="p-2">পরিমাণ</th>
              <th className="p-2">ফ্রিকোয়েন্সি</th>
              <th className="p-2">সময়</th>
              <th className="p-2">কাজ</th>
            </tr>
          </thead>
          <tbody>
            {medicines.map((med) => (
              <tr key={med.id} className="border-b">
                <td className="p-2">{med.name}</td>
                <td className="p-2">{med.dosage}</td>
                <td className="p-2">{med.frequency}</td>
                <td className="p-2">{med.reminderTime}</td>
                <td className="p-2">
                  <button onClick={() => onDelete(med.id)} className="text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
