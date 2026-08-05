import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Calendar, Clock, Sparkles } from 'lucide-react';
import { useGramin } from '../context/GraminContext';
import { useNavigate } from 'react-router-dom';

export default function VillageHeroBanner() {
  const navigate = useNavigate();
  const { location, complaints, gpsStatus, gpsAccuracy, t } = useGramin();

  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setCurrentDate(now.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const totalCount = complaints.length;
  const pendingCount = complaints.filter(c => c.status === 'Submitted' || c.status === 'Verified').length;
  const inProgressCount = complaints.filter(c => c.status === 'Assigned' || c.status === 'In Progress').length;
  const resolvedCount = complaints.filter(c => c.status === 'Resolved').length;

  return (
    <section 
      aria-label="Gramin Smart GP Village Hero"
      className="relative w-full max-w-full min-h-[360px] sm:min-h-[400px] md:min-h-[440px] lg:h-[480px] rounded-[24px] overflow-hidden shadow-2xl border border-[#4CAF50]/30 flex flex-col justify-between p-4 sm:p-6 md:p-8 xl:p-10 select-none group bg-gradient-to-br from-[#08482E] via-[#1B5E20] to-[#2E7D32] animate-in fade-in duration-500"
    >
      {/* Dynamic Animated Vector Background */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Soft Golden Sunrise Glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#FFC107]/15 blur-3xl" />
        
        {/* Vector SVG Landscape Base */}
        <div className="absolute bottom-0 inset-x-0 h-56 opacity-40">
          <svg viewBox="0 0 1200 240" className="w-full h-full" preserveAspectRatio="none">
            <path d="M 0 160 Q 300 80, 600 150 T 1200 120 L 1200 240 L 0 240 Z" fill="#4CAF50" opacity="0.3" />
            <path d="M 0 180 Q 400 130, 800 190 T 1200 170 L 1200 240 L 0 240 Z" fill="#81C784" opacity="0.4" />
            <path d="M 520 240 C 540 180, 580 150, 570 120 L 590 120 C 600 150, 570 190, 560 240 Z" fill="#FFFFFF" opacity="0.6" />
          </svg>
        </div>
      </div>

      {/* Responsive Multi-Stop Dark Gradient Layer */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, rgba(8, 59, 37, 0.92) 0%, rgba(11, 93, 59, 0.75) 55%, rgba(8, 72, 46, 0.45) 100%)'
        }}
      />

      {/* Top Header Bar: Location Info & Live Clock */}
      <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-3 sm:gap-4 text-center md:text-left">
        
        {/* Village & Panchayat Title Badge */}
        <div className="space-y-1.5 max-w-full flex flex-col items-center md:items-start">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 sm:gap-2">
            <span className="bg-[#FFC107] text-slate-950 text-[10px] sm:text-xs font-black px-2.5 py-0.5 rounded-md uppercase tracking-wider shadow-md">
              🌿 {t.govtTitle} {t.smartGP}
            </span>
            
            {/* GPS Live Accuracy Badge */}
            <span className="bg-[#08482E]/90 text-emerald-100 border border-[#4CAF50]/40 text-[10px] sm:text-xs font-extrabold px-2.5 py-0.5 rounded-md flex items-center gap-1 shadow-md">
              <Navigation size={12} className="text-[#4CAF50] animate-pulse" />
              {gpsStatus === 'calibrated' 
                ? `${t.gpsActive} ${gpsAccuracy ? `(±${gpsAccuracy}m)` : ''}`
                : t.gpsLocating}
            </span>
          </div>

          <h2 className="text-[clamp(1.25rem,4vw,2.25rem)] font-black text-white tracking-tight drop-shadow-md leading-tight mt-1">
            {location.village} {t.heroTitle}
          </h2>
          <p className="text-[clamp(0.7rem,1.8vw,0.875rem)] text-emerald-200 font-extrabold flex items-center justify-center md:justify-start gap-1.5 drop-shadow flex-wrap">
            <MapPin size={14} className="shrink-0 text-[#4CAF50]" />
            <span>Hobli: {location.hobli || 'Kasaba Hobli'} • Taluk: {location.taluk} • District: {location.district} ({location.pincode || '572216'})</span>
          </p>
        </div>

        {/* Live Clock & Date Badge */}
        <div className="bg-[#083B25]/85 border border-[#4CAF50]/30 px-3.5 py-1.5 rounded-xl shadow-xl text-right hidden sm:block shrink-0">
          <div className="flex items-center justify-end gap-1.5 text-xs font-mono font-bold text-[#FFC107]">
            <Clock size={13} /> {currentTime || '10:30 AM'}
          </div>
          <p className="text-[10px] text-emerald-100 font-semibold mt-0.5 flex items-center justify-end gap-1">
            <Calendar size={11} /> {currentDate}
          </p>
        </div>
      </div>

      {/* Center Main Hero Content */}
      <div className="relative z-10 my-auto max-w-2xl space-y-2.5 sm:space-y-3 py-3 flex flex-col items-center md:items-start text-center md:text-left mx-auto md:mx-0">
        <h3 className="text-[clamp(1rem,3vw,1.5rem)] font-black text-white leading-tight drop-shadow-lg">
          {t.heroSub}
        </h3>
        <p className="text-[clamp(0.75rem,1.8vw,0.875rem)] text-emerald-100/90 font-medium leading-relaxed drop-shadow line-clamp-3 md:line-clamp-2">
          {t.heroDesc}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3 pt-2 w-full sm:w-auto">
          <button
            onClick={() => navigate('/report')}
            aria-label="Report issue now"
            className="w-full sm:w-auto bg-[#FFC107] hover:bg-[#ffcd38] text-slate-950 font-black text-xs sm:text-sm px-5 py-3 rounded-xl shadow-lg hover:shadow-2xl transition-all flex items-center justify-center gap-2 min-h-[48px]"
          >
            <span>{t.btnReportNow}</span>
          </button>

          <button
            onClick={() => navigate('/village-info')}
            aria-label="View village profile"
            className="w-full sm:w-auto bg-[#08482E]/90 hover:bg-[#0c5738] text-white border border-[#4CAF50]/40 font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 min-h-[48px]"
          >
            <span>{t.btnVillageProfile}</span>
          </button>
        </div>
      </div>

      {/* Bottom KPI Bar: Complaints Summary */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-[#4CAF50]/30 text-center">
        <div className="bg-[#08482E]/60 p-2 rounded-lg border border-[#4CAF50]/20">
          <p className="text-[10px] uppercase font-bold text-emerald-200">{t.statTotal}</p>
          <p className="text-base sm:text-lg font-black text-white">{totalCount}</p>
        </div>
        <div className="bg-[#08482E]/60 p-2 rounded-lg border border-[#4CAF50]/20">
          <p className="text-[10px] uppercase font-bold text-amber-200">{t.statPending}</p>
          <p className="text-base sm:text-lg font-black text-amber-300">{pendingCount}</p>
        </div>
        <div className="bg-[#08482E]/60 p-2 rounded-lg border border-[#4CAF50]/20">
          <p className="text-[10px] uppercase font-bold text-blue-200">{t.statInProgress}</p>
          <p className="text-base sm:text-lg font-black text-blue-300">{inProgressCount}</p>
        </div>
        <div className="bg-[#08482E]/60 p-2 rounded-lg border border-[#4CAF50]/20">
          <p className="text-[10px] uppercase font-bold text-emerald-300">{t.statResolved}</p>
          <p className="text-base sm:text-lg font-black text-emerald-400">{resolvedCount}</p>
        </div>
      </div>
    </section>
  );
}
