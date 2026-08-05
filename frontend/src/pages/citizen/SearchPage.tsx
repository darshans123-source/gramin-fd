import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, ArrowRight, X, MapPin, User, FileText, Landmark, Tag } from 'lucide-react';
import { useGramin } from '../../context/GraminContext';
import { governmentSchemes, announcements } from '../../data';
import { KARNATAKA_ADMIN_DATA } from '../../data/indiaLocations';

export default function SearchPage() {
  const navigate = useNavigate();
  const { complaints, location, setLocation, showToast } = useGramin();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'complaints' | 'locations' | 'schemes' | 'announcements'>('all');

  const q = query.toLowerCase().trim();

  // Search Karnataka Administrative Database
  const matchingLocations: Array<{ district: string; taluk: string; gp: string; village: string; pincode: string; hobli: string }> = [];
  
  if (q.length >= 2) {
    KARNATAKA_ADMIN_DATA.districts.forEach(dist => {
      dist.taluks.forEach(taluk => {
        taluk.gramPanchayats.forEach(gp => {
          gp.villages.forEach(village => {
            if (
              dist.name.toLowerCase().includes(q) ||
              taluk.name.toLowerCase().includes(q) ||
              gp.name.toLowerCase().includes(q) ||
              village.toLowerCase().includes(q) ||
              gp.pincode.includes(q)
            ) {
              if (matchingLocations.length < 20) {
                matchingLocations.push({
                  district: dist.name,
                  taluk: taluk.name,
                  gp: gp.name,
                  village,
                  pincode: gp.pincode,
                  hobli: taluk.hobli
                });
              }
            }
          });
        });
      });
    });
  }

  const matchingComplaints = complaints.filter(c => {
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      (c.citizenName && c.citizenName.toLowerCase().includes(q)) ||
      (c.location.village && c.location.village.toLowerCase().includes(q)) ||
      (c.location.gramPanchayat && c.location.gramPanchayat.toLowerCase().includes(q)) ||
      (c.location.district && c.location.district.toLowerCase().includes(q)) ||
      (c.location.pincode && c.location.pincode.includes(q)) ||
      (c.location.ward && c.location.ward.toLowerCase().includes(q)) ||
      (c.location.landmark && c.location.landmark.toLowerCase().includes(q))
    );
  });

  const matchingSchemes = governmentSchemes.filter(s => {
    if (!q) return true;
    return (
      s.title.toLowerCase().includes(q) ||
      s.department.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q)
    );
  });

  const matchingAnnouncements = announcements.filter(a => {
    if (!q) return true;
    return (
      a.title.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.content.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24 animate-in fade-in duration-300">
      
      {/* Search Header */}
      <header className="px-6 py-4 flex items-center gap-4 bg-white shadow-sm sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="p-2 text-slate-600 hover:text-emerald-800 rounded-full hover:bg-slate-100">
          <ChevronLeft size={24} />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-2 bg-slate-100 px-4 py-3 rounded-2xl border border-slate-200 focus-within:border-emerald-600 focus-within:bg-white transition-all">
            <Search size={20} className="text-slate-400 shrink-0" />
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Village, Gram Panchayat, District, Complaint ID, Citizen Name, Road Name, Category..."
              className="bg-transparent outline-none text-xs sm:text-sm font-semibold w-full text-slate-900"
              autoFocus
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-slate-400 hover:text-slate-700">
                <X size={18} />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="bg-white border-b border-slate-200 px-6 py-2.5 flex gap-2 overflow-x-auto text-xs shrink-0 sticky top-16 z-10">
        {[
          { key: 'all', label: `All Results (${matchingLocations.length + matchingComplaints.length + matchingSchemes.length + matchingAnnouncements.length})` },
          { key: 'locations', label: `Panchayats & Villages (${matchingLocations.length})` },
          { key: 'complaints', label: `Complaints (${matchingComplaints.length})` },
          { key: 'schemes', label: `Schemes (${matchingSchemes.length})` },
          { key: 'announcements', label: `Announcements (${matchingAnnouncements.length})` }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveFilter(tab.key as any)}
            className={`px-4 py-1.5 rounded-full font-extrabold transition-all whitespace-nowrap ${
              activeFilter === tab.key 
                ? 'bg-emerald-700 text-white shadow-xs' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="max-w-4xl mx-auto w-full p-4 md:p-6 space-y-6">
        
        {/* Search Context Summary */}
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-950 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-emerald-700 shrink-0" />
            <span>Searching within <strong>{location.gramPanchayat}</strong> ({location.village}, {location.district})</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-700 font-bold">{query ? `Query: "${query}"` : 'All Categories'}</span>
        </div>

        {/* Administrative Locations Section */}
        {(activeFilter === 'all' || activeFilter === 'locations') && matchingLocations.length > 0 && (
          <section className="space-y-3">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <MapPin size={16} className="text-emerald-700" /> Karnataka Panchayats & Villages ({matchingLocations.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {matchingLocations.map((loc, idx) => (
                <div 
                  key={`${loc.gp}-${loc.village}-${idx}`}
                  onClick={() => {
                    setLocation({
                      state: 'Karnataka',
                      district: loc.district,
                      taluk: loc.taluk,
                      hobli: loc.hobli,
                      gramPanchayat: loc.gp,
                      village: loc.village,
                      pincode: loc.pincode
                    });
                    showToast(`Switched active Panchayat to ${loc.village}, ${loc.gp}`);
                    navigate('/');
                  }}
                  className="m3-card p-4 hover:border-emerald-600 cursor-pointer space-y-1 transition-all group"
                >
                  <div className="flex justify-between items-start">
                    <span className="font-extrabold text-emerald-950 text-sm group-hover:text-emerald-700">{loc.village}</span>
                    <span className="bg-amber-100 text-amber-900 text-[10px] font-black px-2 py-0.5 rounded-full">PIN {loc.pincode}</span>
                  </div>
                  <p className="text-xs text-slate-600 font-semibold">GP: {loc.gp} • Hobli: {loc.hobli}</p>
                  <p className="text-[10px] text-slate-400 font-bold">Taluk: {loc.taluk} • District: {loc.district} • State: Karnataka</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Complaints Section */}
        {(activeFilter === 'all' || activeFilter === 'complaints') && matchingComplaints.length > 0 && (
          <section className="space-y-3">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <FileText size={16} className="text-emerald-700" /> Complaints ({matchingComplaints.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {matchingComplaints.map(c => (
                <div 
                  key={c.id} 
                  onClick={() => navigate(`/track/${c.id}`)} 
                  className="m3-card p-5 cursor-pointer hover:border-emerald-600 space-y-3 transition-colors"
                >
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-mono text-xs font-bold text-slate-400">#{c.id}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                      c.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {c.status}
                    </span>
                  </div>

                  <h4 className="font-extrabold text-slate-900 text-sm">{c.title}</h4>
                  
                  <div className="flex flex-wrap gap-2 text-[10px] font-bold text-slate-500">
                    <span className="bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Tag size={10} /> {c.category}
                    </span>
                    <span className="bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <MapPin size={10} /> {c.location.village}, {c.location.ward}
                    </span>
                    {c.citizenName && (
                      <span className="bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                        <User size={10} /> {c.citizenName}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Government Schemes Section */}
        {(activeFilter === 'all' || activeFilter === 'schemes') && matchingSchemes.length > 0 && (
          <section className="space-y-3">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Landmark size={16} className="text-purple-700" /> Government Schemes ({matchingSchemes.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {matchingSchemes.map(s => (
                <div 
                  key={s.id} 
                  onClick={() => navigate('/schemes')}
                  className="m3-card p-5 cursor-pointer hover:border-purple-600 space-y-2 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{s.icon || '🌾'}</span>
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-sm">{s.title}</h4>
                      <p className="text-[10px] text-slate-500 font-semibold">{s.department}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2">{s.description}</p>
                  <span className="text-emerald-800 text-[10px] font-extrabold block">{s.benefits}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Announcements Section */}
        {(activeFilter === 'all' || activeFilter === 'announcements') && matchingAnnouncements.length > 0 && (
          <section className="space-y-3">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
              📢 Announcements ({matchingAnnouncements.length})
            </h3>
            <div className="space-y-3">
              {matchingAnnouncements.map(a => (
                <div 
                  key={a.id} 
                  onClick={() => navigate('/announcements')}
                  className="m3-card p-5 cursor-pointer hover:border-emerald-600 space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                      {a.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold">{a.date}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">{a.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{a.content}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {matchingLocations.length === 0 && matchingComplaints.length === 0 && matchingSchemes.length === 0 && matchingAnnouncements.length === 0 && (
          <div className="text-center py-12 space-y-3">
            <span className="text-4xl">🔍</span>
            <h3 className="font-extrabold text-lg text-slate-800">No Matching Results Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try searching by District (e.g. Tumakuru, Mysuru, Belagavi), Gram Panchayat (e.g. Kotehalli GP), Village, PIN Code, or Complaint ID.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
