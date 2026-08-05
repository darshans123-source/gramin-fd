import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AlertCircle, FileText, Droplets, Lightbulb, Zap, Users, Info, 
  BarChart3, CheckCircle2, Clock3, LayoutGrid, Phone, ArrowRight, 
  ShieldCheck, Sun, MapPin, Building, GraduationCap, Folder, HeartPulse 
} from 'lucide-react';
import { useGramin } from '../../context/GraminContext';
import VillageHeroBanner from '../../components/VillageHeroBanner';

export default function CitizenHome() {
  const navigate = useNavigate();
  const { location, complaints, role, setRole, t } = useGramin();

  const totalCount = complaints.length;
  const resolvedCount = complaints.filter(c => c.status === 'Resolved').length;
  const pendingCount = complaints.filter(c => c.status === 'Submitted' || c.status === 'Verified').length;
  const inProgressCount = complaints.filter(c => c.status === 'Assigned' || c.status === 'In Progress').length;

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto animate-in fade-in duration-300">
      
      {/* Animated Rural Village Hero Banner */}
      <VillageHeroBanner />

      {/* Village Statistics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
        {[
          { label: t.statTotal, value: totalCount, icon: BarChart3, color: "text-slate-700", bg: "bg-slate-100", path: "/issues" },
          { label: t.statResolved, value: resolvedCount, icon: CheckCircle2, color: "text-emerald-700", bg: "bg-emerald-100", path: "/issues" },
          { label: t.statPending, value: pendingCount, icon: Clock3, color: "text-amber-700", bg: "bg-amber-100", path: "/issues" },
          { label: t.statInProgress, value: inProgressCount, icon: LayoutGrid, color: "text-blue-700", bg: "bg-blue-100", path: "/issues" }
        ].map(stat => (
          <div 
            key={stat.label} 
            onClick={() => navigate(stat.path)} 
            className="m3-card p-5 md:p-6 flex items-center justify-between cursor-pointer group h-full transition-all hover:scale-[1.02]"
          >
            <div>
              <p className="text-xs text-slate-500 font-extrabold uppercase tracking-wider">{stat.label}</p>
              <p className="text-3xl font-black text-slate-900 mt-1">{stat.value}</p>
            </div>
            <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform shrink-0`}>
              <stat.icon size={26} />
            </div>
          </div>
        ))}
      </section>

      {/* 12 Quick Panchayat Actions */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg md:text-xl font-black text-slate-900 flex items-center gap-2">
            <Zap className="text-emerald-700" size={22} /> {t.quickActionsTitle}
          </h3>
          <span className="text-[11px] sm:text-xs font-extrabold text-emerald-800">Tap to access service</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {[
            { label: t.quickAction1, icon: AlertCircle, color: "bg-red-50 text-red-700 border-red-200", path: "/report" },
            { label: t.quickAction2, icon: FileText, color: "bg-emerald-50 text-emerald-800 border-emerald-200", path: "/track" },
            { label: t.quickAction3, icon: Info, color: "bg-blue-50 text-blue-800 border-blue-200", path: "/village-info" },
            { label: t.quickAction4, icon: Info, color: "bg-purple-50 text-purple-800 border-purple-200", path: "/schemes" },
            { label: t.quickAction5, icon: Phone, color: "bg-amber-50 text-amber-800 border-amber-200", path: "/emergency" },
            { label: t.quickAction6, icon: Droplets, color: "bg-sky-50 text-sky-800 border-sky-200", path: "/water" },
            { label: t.quickAction7, icon: Zap, color: "bg-slate-50 text-slate-800 border-slate-200", path: "/roads" },
            { label: t.quickAction8, icon: Lightbulb, color: "bg-amber-50 text-amber-700 border-amber-200", path: "/lights" },
            { label: t.quickAction9, icon: HeartPulse, color: "bg-rose-50 text-rose-800 border-rose-200", path: "/emergency" },
            { label: t.quickAction10, icon: Building, color: "bg-indigo-50 text-indigo-800 border-indigo-200", path: "/village-info" },
            { label: t.quickAction11, icon: Folder, color: "bg-teal-50 text-teal-800 border-teal-200", path: "/schemes" },
            { label: t.quickAction12, icon: Phone, color: "bg-emerald-50 text-emerald-900 border-emerald-300", path: "/emergency" }
          ].map(action => (
            <button 
              key={action.label} 
              onClick={() => navigate(action.path)}
              className={`p-4 sm:p-5 rounded-[24px] border flex flex-col items-center justify-center gap-2.5 transition-all hover:scale-105 hover:shadow-md min-h-[54px] ${action.color}`}
            >
              <action.icon size={24} />
              <span className="font-extrabold text-xs text-center leading-tight">{action.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Notice Board & Recent Complaints Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        
        {/* Notice Board */}
        <section className="lg:col-span-4 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg md:text-xl font-black text-slate-900 flex items-center gap-2">
              {t.noticeBoardTitle}
            </h3>
            <button onClick={() => navigate('/announcements')} className="text-xs font-bold text-emerald-800 hover:underline">
              {t.viewAll}
            </button>
          </div>

          <div className="space-y-4">
            <div 
              onClick={() => navigate('/announcements')}
              className="m3-card p-5 sm:p-6 cursor-pointer border-l-4 border-l-emerald-600 space-y-2 hover:border-emerald-600 h-full"
            >
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                Gram Sabha
              </span>
              <h4 className="font-bold text-slate-900 text-base">Special Gram Sabha Meeting: Oct 15</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Agenda: Approval of Rural Housing beneficiaries, Jal Jeevan Mission phase 2 extension, and Lake Rejuvenation DPR.
              </p>
              <p className="text-[10px] text-slate-400 font-semibold pt-1">Posted by PDO Office • 2 days ago</p>
            </div>

            <div 
              onClick={() => navigate('/announcements')}
              className="m3-card p-6 cursor-pointer border-l-4 border-l-amber-500 space-y-2 hover:border-amber-500 h-full"
            >
              <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                Maintenance
              </span>
              <h4 className="font-bold text-slate-900 text-base">Water Supply Pipeline Maintenance</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Drinking water pipeline shutdown on 22nd July from 06:00 AM to 02:00 PM.
              </p>
              <p className="text-[10px] text-slate-400 font-semibold pt-1">Posted by Rural Water Wing • Yesterday</p>
            </div>
          </div>
        </section>

        {/* Recent Complaints */}
        <section className="lg:col-span-8 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg md:text-xl font-black text-slate-900 flex items-center gap-2">
              {t.recentComplaintsTitle}
            </h3>
            <button onClick={() => navigate('/issues')} className="text-xs font-bold text-emerald-800 hover:underline">
              View All ({complaints.length})
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {complaints.slice(0, 4).map(complaint => (
              <div 
                key={complaint.id} 
                onClick={() => navigate(`/track/${complaint.id}`)}
                className="m3-card p-4 sm:p-5 flex gap-4 cursor-pointer hover:border-emerald-600 transition-colors h-full flex-col sm:flex-row"
              >
                {complaint.beforeImage ? (
                  <img 
                    src={complaint.beforeImage} 
                    alt={complaint.title}
                    loading="lazy"
                    decoding="async" 
                    className="w-full sm:w-20 h-32 sm:h-20 rounded-2xl object-cover shrink-0 border border-slate-200"
                  />
                ) : (
                  <div className="w-full sm:w-20 h-20 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 text-emerald-700 font-extrabold text-xl">
                    📁
                  </div>
                )}

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-[10px] font-bold text-slate-400 font-mono">{complaint.id}</span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        complaint.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' :
                        complaint.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {complaint.status}
                      </span>
                    </div>

                    <h4 className="font-extrabold text-slate-900 text-sm truncate mt-1">{complaint.title}</h4>
                    <p className="text-xs text-slate-500">{complaint.location.ward} • {complaint.category}</p>
                  </div>

                  <div className="mt-3">
                    <div className="flex justify-between text-[10px] font-bold text-slate-500 mb-1">
                      <span>Progress</span>
                      <span>{complaint.progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${
                          complaint.status === 'Resolved' ? 'bg-emerald-600' : 'bg-amber-500'
                        }`} 
                        style={{ width: `${complaint.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Emergency Ribbon */}
      <section className="bg-red-900 text-white rounded-[24px] p-6 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-red-800 rounded-2xl flex items-center justify-center font-bold text-2xl">
            🚨
          </div>
          <div>
            <h4 className="font-black text-lg">Panchayat Emergency Contacts (24x7)</h4>
            <p className="text-xs text-red-200">PHC Ambulance (108) | Police (112) | Lineman | Fire Station</p>
          </div>
        </div>

        <button 
          onClick={() => navigate('/emergency')}
          className="px-6 py-3 bg-white text-red-900 font-extrabold rounded-2xl text-xs hover:bg-red-50 transition-colors shadow-sm flex items-center gap-2"
        >
          View Emergency Contacts Directory <ArrowRight size={16} />
        </button>
      </section>
    </div>
  );
}
