import React, { useState, useEffect } from 'react';
import { MapPin, Sun, ShieldCheck, Users, AlertCircle, Sparkles, Navigation, Calendar, Clock, FileText } from 'lucide-react';
import { useGramin } from '../context/GraminContext';
import { useNavigate } from 'react-router-dom';
import gramPanchayatBanner from '../assets/gram-panchayat-banner.png';

const BACKUP_BANNER_URL = "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2000&auto=format&fit=crop";

export default function VillageHeroBanner() {
  const navigate = useNavigate();
  const { location, complaints, gpsStatus, gpsAccuracy, t } = useGramin();

  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');
  const [imageSrc, setImageSrc] = useState<string>(gramPanchayatBanner);
  const [isImageError, setIsImageError] = useState<boolean>(false);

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

  const handleImageError = () => {
    if (imageSrc === gramPanchayatBanner) {
      setImageSrc(BACKUP_BANNER_URL);
    } else {
      setIsImageError(true);
    }
  };

  const totalCount = complaints.length;
  const pendingCount = complaints.filter(c => c.status === 'Submitted' || c.status === 'Verified').length;
  const inProgressCount = complaints.filter(c => c.status === 'Assigned' || c.status === 'In Progress').length;
  const resolvedCount = complaints.filter(c => c.status === 'Resolved').length;

  return (
    <section 
      aria-label="Gramin Smart GP Village Hero"
      className="relative w-full max-w-full min-h-[360px] sm:min-h-[400px] md:min-h-[440px] lg:h-[480px] rounded-[18px] overflow-hidden shadow-2xl border border-[#DCEFD9] flex flex-col justify-between p-4 sm:p-6 md:p-8 xl:p-10 select-none group bg-[#0B5D3B] animate-in fade-in duration-500"
    >
      
      {/* 1. Background Image with Fail-Safe Error Handling */}
      {!isImageError && (
        <img
          src={imageSrc}
          alt="Gramin Smart GP Village Banner"
          loading="lazy"
          decoding="async"
          onError={handleImageError}
          className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[1.05] contrast-[1.1] transform scale-105 group-hover:scale-100 transition-transform duration-1000 z-0"
        />
      )}

      {/* 2. Responsive Multi-Stop Dark Gradient (#0B5D3B Deep Green Theme) */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, rgba(8, 59, 37, 0.92) 0%, rgba(11, 93, 59, 0.75) 55%, rgba(8, 72, 46, 0.45) 100%)'
        }}
      />

      {/* 3. Top Header Bar: Location Info & Live Clock */}
      <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-3 sm:gap-4 text-center md:text-left">
        
        {/* Village & Panchayat Title Badge */}
        <div className="space-y-1.5 max-w-full flex flex-col items-center md:items-start">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 sm:gap-2">
            <span className="bg-[#F59E0B] text-slate-950 text-[10px] sm:text-xs font-black px-2.5 py-0.5 rounded-md uppercase tracking-wider shadow-md">
              🏛️ {t.govtTitle} {t.smartGP}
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
          <div className="flex items-center justify-end gap-1.5 text-xs font-mono font-bold text-[#F59E0B]">
            <Clock size={13} /> {currentTime || '10:30 AM'}
          </div>
          <p className="text-[10px] text-emerald-100 font-semibold mt-0.5 flex items-center justify-end gap-1">
            <Calendar size={11} /> {currentDate}
          </p>
        </div>
      </div>

      {/* 4. Center Main Hero Content */}
      <div className="relative z-10 my-auto max-w-2xl space-y-2.5 sm:space-y-3 py-3 flex flex-col items-center md:items-start text-center md:text-left mx-auto md:mx-0">
        <h3 className="text-[clamp(1rem,3vw,1.5rem)] font-black text-white leading-tight drop-shadow-lg">
          {t.heroSub}
        </h3>
        <p className="text-[clamp(0.75rem,1.8vw,0.875rem)] text-emerald-100/90 font-medium leading-relaxed drop-shadow line-clamp-3 md:line-clamp-2">
          {t.heroDesc}
        </p>

        {/* Action Buttons: Min-h 48px touch targets */}
        <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3 pt-2 w-full sm:w-auto">
          <button
            onClick={() => navigate('/report')}
            aria-label="Report issue now"
            className="w-full sm:w-auto justify-center min-h-[48px] px-6 py-3 bg-[#0B5D3B] hover:bg-[#08482E] text-white font-extrabold text-xs sm:text-sm rounded-[14px] shadow-xl flex items-center gap-2 transition-all hover:scale-105 border border-[#4CAF50]/50 active:scale-95"
          >
            <AlertCircle size={18} />
            <span>{t.btnReportNow}</span>
          </button>

          <button
            onClick={() => navigate('/village-info')}
            aria-label="View village profile"
            className="w-full sm:w-auto justify-center min-h-[48px] px-5 py-3 bg-white text-[#0B5D3B] hover:bg-[#F6FBF5] font-extrabold text-xs sm:text-sm rounded-[14px] shadow-xl flex items-center gap-2 transition-all border border-[#0B5D3B] active:scale-95"
          >
            <FileText size={18} className="text-[#0B5D3B]" />
            <span>{t.btnVillageProfile}</span>
          </button>
        </div>
      </div>

      {/* 5. Bottom Dashboard Overlaid UI Cards (18px Rounded White Cards with #DCEFD9 border) */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 pt-2">
        
        {/* Weather Card */}
        <div className="bg-[#083B25]/90 border border-[#4CAF50]/30 p-3 rounded-[18px] shadow-xl flex items-center gap-3 text-white min-h-[60px] h-full justify-between sm:justify-start">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold shrink-0 border border-amber-500/30">
            <Sun size={18} />
          </div>
          <div className="truncate min-w-0 flex-1">
            <p className="text-[10px] font-bold text-emerald-200/80 uppercase tracking-wider">{t.cardWeather}</p>
            <p className="text-xs font-black text-amber-300 truncate">30°C • Sunny</p>
            <p className="text-[9px] text-[#4CAF50] font-bold truncate">AQI 42 (Good)</p>
          </div>
        </div>

        {/* Population Card */}
        <div className="bg-[#083B25]/90 border border-[#4CAF50]/30 p-3 rounded-[18px] shadow-xl flex items-center gap-3 text-white min-h-[60px] h-full justify-between sm:justify-start">
          <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center font-bold shrink-0 border border-blue-500/30">
            <Users size={18} />
          </div>
          <div className="truncate min-w-0 flex-1">
            <p className="text-[10px] font-bold text-emerald-200/80 uppercase tracking-wider">{t.cardPopulation}</p>
            <p className="text-xs font-black text-blue-200 truncate">3,450 Citizens</p>
            <p className="text-[9px] text-emerald-100 font-medium truncate">780 Households</p>
          </div>
        </div>

        {/* Active Complaints Card */}
        <div 
          onClick={() => navigate('/issues')}
          role="button"
          tabIndex={0}
          aria-label="View panchayat complaints"
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') navigate('/issues'); }}
          className="bg-[#083B25]/90 border border-[#4CAF50]/30 p-3 rounded-[18px] shadow-xl flex items-center gap-3 text-white cursor-pointer hover:border-[#4CAF50] transition-colors min-h-[60px] h-full justify-between sm:justify-start"
        >
          <div className="w-9 h-9 rounded-xl bg-[#4CAF50]/20 text-[#4CAF50] flex items-center justify-center font-bold shrink-0 border border-[#4CAF50]/30">
            <ShieldCheck size={18} />
          </div>
          <div className="truncate min-w-0 flex-1">
            <p className="text-[10px] font-bold text-emerald-200/80 uppercase tracking-wider">{t.cardComplaints}</p>
            <p className="text-xs font-black text-emerald-200 truncate">{resolvedCount} Resolved / {totalCount}</p>
            <p className="text-[9px] text-amber-300 font-bold truncate">{pendingCount} Pending • {inProgressCount} Active</p>
          </div>
        </div>

        {/* Government Scheme Card */}
        <div 
          onClick={() => navigate('/schemes')}
          role="button"
          tabIndex={0}
          aria-label="View government schemes"
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') navigate('/schemes'); }}
          className="bg-[#083B25]/90 border border-[#4CAF50]/30 p-3 rounded-[18px] shadow-xl flex items-center gap-3 text-white cursor-pointer hover:border-[#4CAF50] transition-colors min-h-[60px] h-full justify-between sm:justify-start"
        >
          <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center font-bold shrink-0 border border-purple-500/30">
            <Sparkles size={18} />
          </div>
          <div className="truncate min-w-0 flex-1">
            <p className="text-[10px] font-bold text-emerald-200/80 uppercase tracking-wider">{t.cardSchemes}</p>
            <p className="text-xs font-black text-purple-200 truncate">4 Active Schemes</p>
            <p className="text-[9px] text-emerald-100 font-medium truncate">PM-KISAN • NREGA</p>
          </div>
        </div>

      </div>
    </section>
  );
}

