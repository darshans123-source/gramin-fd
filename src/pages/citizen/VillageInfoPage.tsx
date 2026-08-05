import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, Users, Home, MapPin, School, HeartPulse, Droplets, Zap, 
  ChevronLeft, Info, Phone, ArrowRight, ShieldCheck, CheckCircle2, 
  FileText, Calendar, Compass, Award, ExternalLink, Sparkles, Sprout
} from 'lucide-react';
import { useGramin } from '../../context/GraminContext';
import { announcements, emergencyContacts, governmentSchemes } from '../../data';

export default function VillageInfoPage() {
  const navigate = useNavigate();
  const { location, showToast } = useGramin();

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto animate-in fade-in duration-300 pb-24 text-slate-900 font-sans">
      
      {/* Top Banner Header */}
      <header className="bg-slate-950 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden border border-slate-800">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-10 -translate-y-10">
          <Building2 size={320} />
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-2xl transition-colors">
              <ChevronLeft size={22} />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-emerald-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Official Gram Panchayat Directory
                </span>
                <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
                  Karnataka e-Governance
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white mt-1">
                {location.village} Village Information & Profile
              </h1>
              <p className="text-xs md:text-sm text-slate-300 font-semibold mt-1">
                {location.gramPanchayat} • Hobli: {location.hobli || 'Kasaba Hobli'} • Taluk: {location.taluk} • District: {location.district} ({location.pincode || '572216'})
              </p>
            </div>
          </div>

          <button 
            onClick={() => showToast('Printing Village Profile Ledger...')}
            className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-2xl text-xs font-extrabold flex items-center gap-2 shadow-md transition-colors border border-emerald-500/50"
          >
            <FileText size={16} /> Download Village Profile (PDF)
          </button>
        </div>
      </header>

      {/* 1. Administrative Hierarchy & Geo Profile Grid */}
      <section className="space-y-4">
        <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
          <MapPin size={22} className="text-emerald-700" /> Administrative & Geographic Profile
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: 'Village Name', val: location.village, sub: 'Revenue Village' },
            { label: 'Gram Panchayat', val: location.gramPanchayat, sub: 'Local Governing Body' },
            { label: 'Hobli Level', val: location.hobli || 'Kasaba Hobli', sub: 'Revenue Sub-division' },
            { label: 'Taluk', val: location.taluk, sub: 'Sub-district' },
            { label: 'District', val: location.district, sub: 'Zilla Panchayat' },
            { label: 'State & PIN', val: `${location.state} (${location.pincode})`, sub: 'Pincode 572216' }
          ].map((item, idx) => (
            <div key={idx} className="m3-card p-4 bg-white border border-slate-200">
              <p className="text-[10px] font-black uppercase text-slate-400">{item.label}</p>
              <p className="font-extrabold text-sm text-slate-900 mt-1 truncate">{item.val}</p>
              <p className="text-[10px] text-slate-500 font-semibold">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Key Village Demographics Metrics */}
      <section className="space-y-4">
        <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
          <Users size={22} className="text-blue-700" /> Census Demographics & Statistics
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="m3-card p-6 bg-white border-l-4 border-l-emerald-600 flex justify-between items-center">
            <div>
              <p className="text-xs text-slate-500 font-extrabold uppercase">Total Population</p>
              <h3 className="text-3xl font-black text-slate-900 mt-1">3,450</h3>
              <p className="text-[11px] text-emerald-700 font-bold mt-1">1,740 Male • 1,710 Female</p>
            </div>
            <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center font-bold">
              <Users size={24} />
            </div>
          </div>

          <div className="m3-card p-6 bg-white border-l-4 border-l-blue-600 flex justify-between items-center">
            <div>
              <p className="text-xs text-slate-500 font-extrabold uppercase">Total Households</p>
              <h3 className="text-3xl font-black text-slate-900 mt-1">780</h3>
              <p className="text-[11px] text-blue-700 font-bold mt-1">Registered GP Families</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 text-blue-800 rounded-2xl flex items-center justify-center font-bold">
              <Home size={24} />
            </div>
          </div>

          <div className="m3-card p-6 bg-white border-l-4 border-l-purple-600 flex justify-between items-center">
            <div>
              <p className="text-xs text-slate-500 font-extrabold uppercase">Literacy Rate</p>
              <h3 className="text-3xl font-black text-purple-900 mt-1">84.2%</h3>
              <p className="text-[11px] text-purple-700 font-bold mt-1">Above State Average</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 text-purple-800 rounded-2xl flex items-center justify-center font-bold">
              <School size={24} />
            </div>
          </div>

          <div className="m3-card p-6 bg-white border-l-4 border-l-amber-500 flex justify-between items-center">
            <div>
              <p className="text-xs text-slate-500 font-extrabold uppercase">Land Area</p>
              <h3 className="text-3xl font-black text-slate-900 mt-1">14.2 sq.km</h3>
              <p className="text-[11px] text-amber-700 font-bold mt-1">1,420 Hectares Total</p>
            </div>
            <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center font-bold">
              <Sprout size={24} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Village Infrastructure & Public Utilities Status */}
      <section className="space-y-4">
        <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
          <Building2 size={22} className="text-purple-700" /> Public Infrastructure & Civic Amenities
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Schools */}
          <div className="m3-card p-6 space-y-3 bg-white border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-800 rounded-2xl flex items-center justify-center">
                  <School size={20} />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Educational Institutions</h3>
                  <p className="text-xs text-slate-500">Government Primary & High School</p>
                </div>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                Active
              </span>
            </div>
            <div className="space-y-1.5 text-xs text-slate-700">
              <p className="flex justify-between"><span>Government Higher Primary:</span> <strong className="text-slate-900">Grades 1 to 7 (240 Students)</strong></p>
              <p className="flex justify-between"><span>Government High School:</span> <strong className="text-slate-900">Grades 8 to 10 (180 Students)</strong></p>
              <p className="flex justify-between"><span>Mid-Day Meals Scheme:</span> <strong className="text-emerald-700">100% Operational</strong></p>
            </div>
          </div>

          {/* Health Centre */}
          <div className="m3-card p-6 space-y-3 bg-white border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-rose-100 text-rose-800 rounded-2xl flex items-center justify-center">
                  <HeartPulse size={20} />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Primary Health Centre (PHC)</h3>
                  <p className="text-xs text-slate-500">Kotehalli PHC Sub-center</p>
                </div>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                24/7 Open
              </span>
            </div>
            <div className="space-y-1.5 text-xs text-slate-700">
              <p className="flex justify-between"><span>Medical Officer:</span> <strong className="text-slate-900">Dr. Anand V (MBBS)</strong></p>
              <p className="flex justify-between"><span>Nursing Staff & ASHA:</span> <strong className="text-slate-900">3 Nurses • 6 ASHA Workers</strong></p>
              <p className="flex justify-between"><span>Ambulance Facility:</span> <strong className="text-emerald-700">108 Emergency On-call</strong></p>
            </div>
          </div>

          {/* Anganwadi */}
          <div className="m3-card p-6 space-y-3 bg-white border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center">
                  <Home size={20} />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Anganwadi Centres</h3>
                  <p className="text-xs text-slate-500">Child & Maternal Care Units</p>
                </div>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                2 Units Active
              </span>
            </div>
            <div className="space-y-1.5 text-xs text-slate-700">
              <p className="flex justify-between"><span>Anganwadi Centre #1:</span> <strong className="text-slate-900">Ward 2 (Near Temple)</strong></p>
              <p className="flex justify-between"><span>Anganwadi Centre #2:</span> <strong className="text-slate-900">Ward 4 (North Colony)</strong></p>
              <p className="flex justify-between"><span>Nutrition Distribution:</span> <strong className="text-emerald-700">Pushtikara Aahara Active</strong></p>
            </div>
          </div>

          {/* Water Supply */}
          <div className="m3-card p-6 space-y-3 bg-white border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-sky-100 text-sky-800 rounded-2xl flex items-center justify-center">
                  <Droplets size={20} />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Water Supply Network</h3>
                  <p className="text-xs text-slate-500">Jal Jeevan Mission Har Ghar Jal</p>
                </div>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                Functional
              </span>
            </div>
            <div className="space-y-1.5 text-xs text-slate-700">
              <p className="flex justify-between"><span>Overhead Tank Capacity:</span> <strong className="text-slate-900">100,000 Litres</strong></p>
              <p className="flex justify-between"><span>Tap Connections (FHTC):</span> <strong className="text-slate-900">620 Households Connected</strong></p>
              <p className="flex justify-between"><span>Public Borewells:</span> <strong className="text-emerald-700">4 Submersible Motor Wells</strong></p>
            </div>
          </div>

          {/* Electricity */}
          <div className="m3-card p-6 space-y-3 bg-white border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center">
                  <Zap size={20} />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Electricity Grid (BESCOM)</h3>
                  <p className="text-xs text-slate-500">24x7 Rural Power Supply</p>
                </div>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                Grid Online
              </span>
            </div>
            <div className="space-y-1.5 text-xs text-slate-700">
              <p className="flex justify-between"><span>Transformer Stations:</span> <strong className="text-slate-900">14 Distribution Transformers</strong></p>
              <p className="flex justify-between"><span>LED Streetlights:</span> <strong className="text-slate-900">180 Fixtures Installed</strong></p>
              <p className="flex justify-between"><span>Line Maintenance:</span> <strong className="text-emerald-700">Senior Lineman Ramesh Desk</strong></p>
            </div>
          </div>

          {/* Road Network */}
          <div className="m3-card p-6 space-y-3 bg-white border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-slate-100 text-slate-800 rounded-2xl flex items-center justify-center">
                  <Building2 size={20} />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Roads & Connectivity</h3>
                  <p className="text-xs text-slate-500">PWD & GP Infrastructure</p>
                </div>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                Good Quality
              </span>
            </div>
            <div className="space-y-1.5 text-xs text-slate-700">
              <p className="flex justify-between"><span>Main Street Road:</span> <strong className="text-slate-900">Asphalt Concrete Road</strong></p>
              <p className="flex justify-between"><span>State Highway Junction:</span> <strong className="text-slate-900">2 km Connection</strong></p>
              <p className="flex justify-between"><span>KSRTC Bus Service:</span> <strong className="text-emerald-700">Every 30 Mins to Tumakuru</strong></p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Active Government Schemes in Village */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
            🌾 Active Government Schemes ({governmentSchemes.length})
          </h2>
          <button onClick={() => navigate('/schemes')} className="text-xs font-bold text-emerald-800 hover:underline">
            View All Schemes
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {governmentSchemes.map(sch => (
            <div key={sch.id} className="m3-card p-5 bg-white border border-slate-200 space-y-2 flex flex-col justify-between">
              <div>
                <span className="text-2xl">{sch.icon || '🌾'}</span>
                <h3 className="font-extrabold text-slate-900 text-sm mt-2">{sch.title}</h3>
                <p className="text-[11px] text-emerald-800 font-semibold">{sch.department}</p>
                <p className="text-xs text-slate-600 line-clamp-2 mt-1">{sch.description}</p>
              </div>
              <a 
                href={sch.applyLink} 
                target="_blank" 
                rel="noreferrer" 
                className="pt-2 text-xs font-black text-emerald-700 hover:underline flex items-center gap-1"
              >
                Apply Online Portal <ExternalLink size={12} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Emergency Contacts Quick Directory */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
            ☎️ Panchayat Emergency Helpline Directory
          </h2>
          <button onClick={() => navigate('/emergency')} className="text-xs font-bold text-emerald-800 hover:underline">
            Full Helpline Desk
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {emergencyContacts.map(contact => (
            <div key={contact.id} className="m3-card p-5 bg-white border border-slate-200 flex items-center justify-between">
              <div>
                <span className="bg-slate-100 text-slate-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                  {contact.category}
                </span>
                <h4 className="font-extrabold text-slate-900 text-sm mt-1">{contact.name}</h4>
                <p className="text-xs text-slate-500">{contact.designation}</p>
              </div>
              <a 
                href={`tel:${contact.number}`}
                className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-2xl text-xs font-black flex items-center gap-1.5 shadow-md transition-colors"
              >
                <Phone size={14} /> {contact.number}
              </a>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
