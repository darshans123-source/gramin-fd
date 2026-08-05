import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Phone, AlertTriangle, Shield, HeartPulse, Flame, Zap, Droplets, Building } from 'lucide-react';
import { emergencyContacts } from '../../data';

export default function EmergencyContactsPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24 animate-in fade-in duration-300">
      <header className="px-6 py-4 flex items-center gap-4 bg-white shadow-sm sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="p-2 text-slate-600 hover:text-emerald-800 rounded-full hover:bg-slate-100">
          <ChevronLeft size={24} />
        </button>
        <div>
          <h1 className="text-xl font-black text-slate-900">Emergency Contacts (24x7)</h1>
          <p className="text-xs text-slate-500">Gram Panchayat & District Emergency Helpline</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto w-full p-4 md:p-6 space-y-6">
        <div className="bg-red-900 text-white p-6 rounded-[24px] shadow-xl flex items-center gap-4">
          <AlertTriangle size={36} className="text-red-300 shrink-0" />
          <div>
            <h2 className="text-lg font-black">24/7 Village Helpline Directory</h2>
            <p className="text-xs text-red-200">Tap phone numbers to dial emergency services immediately.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {emergencyContacts.map(c => (
            <div key={c.id} className="m3-card p-6 flex justify-between items-center gap-4">
              <div>
                <span className="bg-slate-100 text-slate-700 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                  {c.category}
                </span>
                <h3 className="font-black text-slate-900 text-base mt-1">{c.name}</h3>
                <p className="text-xs text-slate-500">{c.designation} ({c.availableHours})</p>
              </div>

              <a 
                href={`tel:${c.number}`}
                className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold rounded-2xl text-xs flex items-center gap-1.5 shadow-md shrink-0"
              >
                <Phone size={16} /> {c.number}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
