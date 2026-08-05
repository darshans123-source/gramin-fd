import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGramin } from '../../context/GraminContext';
import { ChevronLeft, User, Phone, MapPin, Globe, Shield, HelpCircle, LogOut, CheckCircle2, Settings, Accessibility, Bell } from 'lucide-react';
import { INDIAN_LANGUAGES } from '../../data';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { location, role, setRole, language, setLanguage, showToast } = useGramin();

  const [name, setName] = useState('Arun Kumar');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [aadhaarLast4, setAadhaarLast4] = useState('8899');
  const [highContrast, setHighContrast] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState(true);

  const selectedLangObj = INDIAN_LANGUAGES.find(l => l.code === language) || INDIAN_LANGUAGES[0];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Profile updated successfully!');
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24 animate-in fade-in duration-300">
      
      {/* App Header */}
      <header className="px-6 py-4 flex items-center justify-between bg-white shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 text-slate-600 hover:text-emerald-800 rounded-full hover:bg-slate-100">
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl font-black text-slate-900">Citizen Profile</h1>
            <p className="text-xs text-slate-500">Account & Preference Settings</p>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto w-full p-4 md:p-6 space-y-6">
        
        {/* User Card */}
        <div className="m3-card p-6 bg-gradient-to-r from-emerald-900 to-emerald-950 text-white flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center font-black text-2xl border border-white/20">
              AK
            </div>
            <div>
              <h2 className="text-2xl font-black">{name}</h2>
              <p className="text-xs text-emerald-200">{phone} • Aadhaar ****-{aadhaarLast4}</p>
              <p className="text-xs text-emerald-300 font-semibold mt-1">📍 {location.village}, {location.gramPanchayat}</p>
            </div>
          </div>

          <span className="bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 text-xs font-extrabold uppercase px-3 py-1 rounded-full">
            Verified Resident
          </span>
        </div>

        {/* Governance Portal Switcher Panel */}
        <div className="m3-card p-6 space-y-4">
          <div className="flex items-center gap-3">
            <Shield className="text-emerald-700" size={24} />
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">Governance Role Switcher</h3>
              <p className="text-xs text-slate-500">Switch between citizen and official administrative portals</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { id: 'citizen', name: 'Citizen View', path: '/' },
              { id: 'field_worker', name: 'Field Worker Portal', path: '/field-worker' },
              { id: 'gp_admin', name: 'GP Admin Dashboard', path: '/gp-dashboard' },
              { id: 'taluk_officer', name: 'Taluk Dashboard', path: '/taluk-dashboard' },
              { id: 'district_officer', name: 'District Dashboard', path: '/district-dashboard' },
              { id: 'state_admin', name: 'State Dashboard', path: '/state-dashboard' }
            ].map(r => (
              <button
                key={r.id}
                onClick={() => {
                  setRole(r.id as any);
                  navigate(r.path);
                  showToast(`Switched portal to ${r.name}`);
                }}
                className={`p-3 rounded-2xl border text-xs font-bold text-left transition-all ${
                  role === r.id 
                    ? 'bg-emerald-800 text-white border-emerald-800 shadow-md' 
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400'
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>

        {/* Profile Details Edit Form */}
        <form onSubmit={handleSaveProfile} className="m3-card p-6 space-y-4">
          <h3 className="font-extrabold text-slate-900 text-base">Edit Citizen Details</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Full Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold outline-none" 
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Mobile Phone</label>
              <input 
                type="text" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold outline-none" 
              />
            </div>
          </div>

          <button type="submit" className="px-6 py-2.5 bg-emerald-700 text-white font-extrabold rounded-2xl text-xs shadow-md">
            Save Profile
          </button>
        </form>

        {/* Language & Accessibility Preferences */}
        <div className="m3-card p-6 space-y-4">
          <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
            <Globe className="text-emerald-700" size={20} /> Regional Language & Accessibility
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Preferred Language (22 Indian Official Languages)</label>
            <select 
              value={language}
              onChange={(e) => {
                setLanguage(e.target.value);
                showToast(`Language updated`);
              }}
              className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold outline-none"
            >
              {INDIAN_LANGUAGES.map(l => (
                <option key={l.code} value={l.code}>{l.name} - {l.nativeName}</option>
              ))}
            </select>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-3 text-xs font-semibold">
            <label className="flex items-center justify-between cursor-pointer">
              <span>High Contrast UI Mode</span>
              <input 
                type="checkbox" 
                checked={highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
                className="w-5 h-5 accent-emerald-700" 
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span>Voice Readout Accessibility</span>
              <input 
                type="checkbox" 
                checked={voiceFeedback}
                onChange={(e) => setVoiceFeedback(e.target.checked)}
                className="w-5 h-5 accent-emerald-700" 
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
