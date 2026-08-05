import React, { useState } from 'react';
import { X, MapPin, Navigation, CheckCircle2, ShieldCheck, Compass } from 'lucide-react';
import { useGramin } from '../context/GraminContext';
import { INDIAN_STATES, KARNATAKA_31_DISTRICTS, LOCATION_DATA } from '../data/indiaLocations';

interface LocationSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LocationSelectorModal({ isOpen, onClose }: LocationSelectorModalProps) {
  const { location, setLocation, detectLocationGPS, gpsStatus, gpsAccuracy, showToast } = useGramin();

  const [selectedState, setSelectedState] = useState(location.state || 'Karnataka');
  const [selectedDistrict, setSelectedDistrict] = useState(location.district || 'Tumakuru');
  const [selectedTaluk, setSelectedTaluk] = useState(location.taluk || 'Gubbi');
  const [selectedHobli, setSelectedHobli] = useState(location.hobli || 'Kasaba Hobli');
  const [selectedGP, setSelectedGP] = useState(location.gramPanchayat || 'Kotehalli GP');
  const [selectedVillage, setSelectedVillage] = useState(location.village || 'Kotehalli');
  const [selectedPincode, setSelectedPincode] = useState(location.pincode || '572216');
  const [selectedWard, setSelectedWard] = useState(location.ward || 'Ward 3');
  const [isDetecting, setIsDetecting] = useState(false);

  if (!isOpen) return null;

  // Compute District options
  const districts = selectedState === 'Karnataka' 
    ? KARNATAKA_31_DISTRICTS 
    : LOCATION_DATA[selectedState] ? Object.keys(LOCATION_DATA[selectedState]) : ['Central District', 'North District', 'South District'];

  // Compute Taluk options
  const stateData = LOCATION_DATA[selectedState];
  const distData = stateData ? stateData[selectedDistrict] : undefined;
  const taluks = distData ? Object.keys(distData) : ['Central Taluk', 'East Taluk', 'West Taluk'];

  // Compute Gram Panchayat options
  const talukData = distData ? distData[selectedTaluk] : undefined;
  const gpsList = talukData ? Object.keys(talukData) : ['Model GP 1', 'Model GP 2', 'Panchayat Center GP'];

  // Compute Village options
  const villages = talukData && talukData[selectedGP] ? talukData[selectedGP] : ['Main Village', 'Colony Village', 'North Village'];

  const handleStateChange = (newState: string) => {
    setSelectedState(newState);
    const newDists = newState === 'Karnataka' ? KARNATAKA_31_DISTRICTS : LOCATION_DATA[newState] ? Object.keys(LOCATION_DATA[newState]) : ['Central District'];
    const newDist = newDists[0] || 'Tumakuru';
    setSelectedDistrict(newDist);

    const newTaluks = LOCATION_DATA[newState]?.[newDist] ? Object.keys(LOCATION_DATA[newState][newDist]) : ['Central Taluk'];
    const newTaluk = newTaluks[0] || 'Gubbi';
    setSelectedTaluk(newTaluk);

    const newGps = LOCATION_DATA[newState]?.[newDist]?.[newTaluk] ? Object.keys(LOCATION_DATA[newState][newDist][newTaluk]) : ['Model GP 1'];
    const newGp = newGps[0] || 'Kotehalli GP';
    setSelectedGP(newGp);

    const newVills = LOCATION_DATA[newState]?.[newDist]?.[newTaluk]?.[newGp] || ['Main Village'];
    setSelectedVillage(newVills[0] || 'Kotehalli');
  };

  const handleDistrictChange = (newDist: string) => {
    setSelectedDistrict(newDist);
    const newTaluks = LOCATION_DATA[selectedState]?.[newDist] ? Object.keys(LOCATION_DATA[selectedState][newDist]) : ['Central Taluk'];
    const newTaluk = newTaluks[0] || 'Main Taluk';
    setSelectedTaluk(newTaluk);

    const newGps = LOCATION_DATA[selectedState]?.[newDist]?.[newTaluk] ? Object.keys(LOCATION_DATA[selectedState][newDist][newTaluk]) : ['Panchayat GP'];
    const newGp = newGps[0] || 'Gram Panchayat';
    setSelectedGP(newGp);

    const newVills = LOCATION_DATA[selectedState]?.[newDist]?.[newTaluk]?.[newGp] || ['Village Center'];
    setSelectedVillage(newVills[0] || 'Village');
  };

  const handleTalukChange = (newTaluk: string) => {
    setSelectedTaluk(newTaluk);
    const newGps = LOCATION_DATA[selectedState]?.[selectedDistrict]?.[newTaluk] ? Object.keys(LOCATION_DATA[selectedState][selectedDistrict][newTaluk]) : ['Main GP'];
    const newGp = newGps[0] || 'Main GP';
    setSelectedGP(newGp);

    const newVills = LOCATION_DATA[selectedState]?.[selectedDistrict]?.[newTaluk]?.[newGp] || ['Main Village'];
    setSelectedVillage(newVills[0] || 'Village');
  };

  const handleGPChange = (newGp: string) => {
    setSelectedGP(newGp);
    const newVills = LOCATION_DATA[selectedState]?.[selectedDistrict]?.[selectedTaluk]?.[newGp] || ['Main Village'];
    setSelectedVillage(newVills[0] || 'Village');
  };

  const handleDetectGPSClick = async () => {
    setIsDetecting(true);
    await detectLocationGPS();
    setIsDetecting(false);
    onClose();
  };

  const handleSave = () => {
    setLocation({
      state: selectedState,
      district: selectedDistrict,
      taluk: selectedTaluk,
      hobli: selectedHobli,
      gramPanchayat: selectedGP,
      village: selectedVillage,
      ward: selectedWard,
      pincode: selectedPincode,
      landmark: `${selectedVillage} Square`,
      lat: location.lat || 13.3152,
      lng: location.lng || 76.9421,
      gpsAccuracy: gpsAccuracy || undefined
    });
    showToast(`Panchayat Location set to ${selectedVillage}, ${selectedGP} (${selectedHobli})`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[999] bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-[32px] max-w-xl w-full p-6 md:p-8 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <header className="flex justify-between items-center pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold shadow-inner">
              <MapPin size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">Select Gram Panchayat Location</h2>
              <p className="text-xs text-slate-500 font-semibold">State → District → Taluk → Gram Panchayat → Village</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100">
            <X size={22} />
          </button>
        </header>

        {/* GPS Auto Detect Banner */}
        <div className="mt-5 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center">
              <Navigation className={isDetecting ? 'animate-spin' : ''} size={20} />
            </div>
            <div>
              <p className="font-extrabold text-sm text-emerald-950 flex items-center gap-1.5">
                Detect My Location (GPS)
                <span className="text-[10px] bg-emerald-200 text-emerald-800 px-2 py-0.5 rounded-full font-bold uppercase">Auto GPS</span>
              </p>
              <p className="text-xs text-emerald-700 font-medium">Automatic permission request & reverse geocoding</p>
            </div>
          </div>
          <button 
            onClick={handleDetectGPSClick} 
            disabled={isDetecting}
            className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white rounded-xl text-xs font-extrabold transition-all shadow-md flex items-center gap-1.5"
          >
            {isDetecting ? 'Detecting GPS...' : 'Detect Now'}
          </button>
        </div>

        {/* Cascading Dropdown Flow Form */}
        <div className="mt-5 space-y-4 max-h-[50vh] overflow-y-auto pr-1">
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1">
              1. Select State (All 28 States & UTs)
            </label>
            <select 
              value={selectedState} 
              onChange={(e) => handleStateChange(e.target.value)} 
              className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
            >
              {INDIAN_STATES.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                2. District {selectedState === 'Karnataka' && '(All 31 Districts)'}
              </label>
              <select 
                value={selectedDistrict} 
                onChange={(e) => handleDistrictChange(e.target.value)} 
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
              >
                {districts.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                3. Taluk
              </label>
              <select 
                value={selectedTaluk} 
                onChange={(e) => handleTalukChange(e.target.value)} 
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
              >
                {taluks.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                4. Gram Panchayat
              </label>
              <select 
                value={selectedGP} 
                onChange={(e) => handleGPChange(e.target.value)} 
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
              >
                {gpsList.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                5. Village
              </label>
              <select 
                value={selectedVillage} 
                onChange={(e) => setSelectedVillage(e.target.value)} 
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
              >
                {villages.map(v => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                6. Ward Number / Name
              </label>
              <input 
                type="text" 
                value={selectedWard}
                onChange={(e) => setSelectedWard(e.target.value)}
                placeholder="Ward 3"
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                7. Pin Code
              </label>
              <input 
                type="text" 
                value={selectedPincode}
                onChange={(e) => setSelectedPincode(e.target.value)}
                placeholder="572216"
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:border-emerald-600"
              />
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <footer className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-slate-500 font-semibold">Active Selection:</p>
            <p className="text-xs font-extrabold text-emerald-900">{selectedVillage}, {selectedGP} ({selectedDistrict})</p>
          </div>
          <div className="flex gap-3">
            <button onClick={onClose} className="px-5 py-2.5 bg-slate-100 text-slate-700 font-extrabold rounded-2xl text-xs hover:bg-slate-200 transition-colors">
              Cancel
            </button>
            <button onClick={handleSave} className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold rounded-2xl text-xs shadow-md transition-all flex items-center gap-1.5">
              <CheckCircle2 size={16} /> Confirm Selection
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
