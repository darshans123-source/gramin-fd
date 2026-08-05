import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Plus, ArrowRight } from 'lucide-react';
import { useGramin } from '../../context/GraminContext';

export default function CategoryPage({ title }: { title: string }) {
  const navigate = useNavigate();
  const { complaints } = useGramin();

  const filtered = complaints.filter(c => c.category.toLowerCase().includes(title.toLowerCase()));

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24 animate-in fade-in duration-300">
      <header className="px-6 py-4 flex items-center justify-between bg-white shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 text-slate-600 hover:text-emerald-800 rounded-full hover:bg-slate-100">
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl font-black text-slate-900">{title} Services</h1>
            <p className="text-xs text-slate-500">Category Complaints & Status</p>
          </div>
        </div>

        <button 
          onClick={() => navigate('/report')}
          className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-2xl text-xs font-bold flex items-center gap-1"
        >
          <Plus size={16} /> File Issue
        </button>
      </header>

      <div className="max-w-4xl mx-auto w-full p-4 md:p-6 space-y-4">
        {filtered.length === 0 ? (
          <div className="m3-card p-12 text-center space-y-2">
            <p className="text-sm font-bold text-slate-600">No active complaints under {title}</p>
            <button onClick={() => navigate('/report')} className="px-5 py-2.5 bg-emerald-700 text-white rounded-2xl font-bold text-xs">
              Report New {title} Issue
            </button>
          </div>
        ) : (
          filtered.map(c => (
            <div key={c.id} className="m3-card p-5 space-y-3">
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs text-slate-400">#{c.id}</span>
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">{c.status}</span>
              </div>
              <h3 className="font-bold text-base text-slate-900">{c.title}</h3>
              <p className="text-xs text-slate-500">{c.description}</p>
              <button onClick={() => navigate(`/track/${c.id}`)} className="text-xs font-bold text-emerald-800 flex items-center gap-1">
                Track Status <ArrowRight size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
