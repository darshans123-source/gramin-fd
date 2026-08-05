import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Info, Bell, Calendar, User } from 'lucide-react';
import { announcements } from '../../data';

export default function AnnouncementsPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24 animate-in fade-in duration-300">
      <header className="px-6 py-4 flex items-center gap-4 bg-white shadow-sm sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="p-2 text-slate-600 hover:text-emerald-800 rounded-full hover:bg-slate-100">
          <ChevronLeft size={24} />
        </button>
        <div>
          <h1 className="text-xl font-black text-slate-900">Notice Board & Announcements</h1>
          <p className="text-xs text-slate-500">Official Gram Panchayat Bulletins</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto w-full p-4 md:p-6 space-y-4">
        {announcements.map(item => (
          <div key={item.id} className="m3-card p-6 border-l-4 border-l-emerald-600 space-y-3">
            <div className="flex justify-between items-center">
              <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full uppercase">
                {item.category}
              </span>
              <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                <Calendar size={14} /> {item.date}
              </span>
            </div>

            <h2 className="text-xl font-black text-slate-900">{item.title}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{item.content}</p>

            <p className="text-xs text-slate-400 font-bold pt-2 flex items-center gap-1.5">
              <User size={14} /> Issued by: {item.author}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
