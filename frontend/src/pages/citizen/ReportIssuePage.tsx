import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, Camera, Upload, Mic, MapPin, Send, Trash2, CheckCircle2, 
  QrCode, AlertTriangle, Sparkles, X, Map, Navigation 
} from 'lucide-react';
import { useGramin } from '../../context/GraminContext';
import { PriorityLevel } from '../../types';
import { soundFx } from '../../utils/audio';

const CATEGORIES = [
  { id: 'Water Supply', name: 'Water Supply', icon: '🚰' },
  { id: 'Street Lights', name: 'Street Lights', icon: '💡' },
  { id: 'Roads', name: 'Roads & Potholes', icon: '🛣️' },
  { id: 'Drainage', name: 'Drainage & Sewage', icon: '🌊' },
  { id: 'Sanitation', name: 'Sanitation & Waste', icon: '🧹' },
  { id: 'Health', name: 'PHC / Health', icon: '🏥' },
  { id: 'Electricity', name: 'Power & Lineman', icon: '⚡' },
  { id: 'Agriculture', name: 'Agriculture & Lake', icon: '🌾' }
];

export default function ReportIssuePage() {
  const navigate = useNavigate();
  const { location, addComplaint, detectLocationGPS, showToast } = useGramin();

  const [category, setCategory] = useState('Street Lights');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<PriorityLevel>('Medium');
  const [ward, setWard] = useState(location.ward || 'Ward 3');
  const [landmark, setLandmark] = useState(location.landmark || 'Main Circle');

  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [createdComplaintId, setCreatedComplaintId] = useState<string | null>(null);
  
  // Camera Web Stream Modal State
  const [isCameraActive, setIsCameraActive] = useState(false);
  // Map Location Picker Modal State
  const [isMapPickerOpen, setIsMapPickerOpen] = useState(false);
  const [pickedCoordinates, setPickedCoordinates] = useState({ lat: location.lat || 13.3152, lng: location.lng || 76.9421 });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    soundFx.playClick();
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        soundFx.playSuccess();
        showToast('Photo uploaded from gallery successfully');
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateCameraSnapshot = () => {
    soundFx.playClick();
    setIsCameraActive(true);
  };

  const captureCameraPhoto = () => {
    soundFx.playShutter();
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#1B5E20';
      ctx.fillRect(0, 0, 640, 480);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('📷 Photo Captured via Camera', 320, 240);
      ctx.font = '16px sans-serif';
      ctx.fillText(new Date().toLocaleString(), 320, 280);
    }
    setImagePreview(canvas.toDataURL('image/png'));
    setIsCameraActive(false);
    showToast('Camera snapshot captured');
  };

  const toggleVoiceRecording = () => {
    soundFx.playClick();
    if (!isRecording) {
      setIsRecording(true);
      showToast('Listening... Speak your complaint clearly');
      setTimeout(() => {
        setIsRecording(false);
        const recognized = 'Street light on pole #14 near village primary school has failed completely.';
        setVoiceTranscript(recognized);
        if (!title) setTitle('Broken Street Light near Primary School');
        if (!description) setDescription(recognized);
        soundFx.playSuccess();
        showToast('Voice complaint transcript captured');
      }, 3000);
    } else {
      setIsRecording(false);
    }
  };

  const handleDetectGPSInForm = async () => {
    soundFx.playClick();
    showToast('Detecting live GPS coordinates...');
    await detectLocationGPS();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      showToast('Please fill in title and description');
      return;
    }

    const created = addComplaint({
      title,
      category,
      priority,
      status: 'Submitted',
      progress: 10,
      description: voiceTranscript ? `${description} (Voice Record Attached: "${voiceTranscript}")` : description,
      beforeImage: imagePreview || undefined,
      location: {
        ...location,
        ward,
        landmark,
        lat: pickedCoordinates.lat,
        lng: pickedCoordinates.lng
      },
      citizenName: 'Arun Kumar',
      citizenPhone: '+91 98765 43210'
    });

    soundFx.playSuccess();
    setCreatedComplaintId(created.id);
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
            <h1 className="text-xl font-black text-slate-900">Report New Complaint</h1>
            <p className="text-xs text-slate-500 font-semibold">File issue directly to {location.gramPanchayat}</p>
          </div>
        </div>

        <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1.5 rounded-full flex items-center gap-1.5">
          <Sparkles size={14} /> AI Voice & GPS Ready
        </span>
      </header>

      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto w-full p-4 md:p-6 space-y-6">
        
        {/* Media Upload (Camera, Gallery & Voice Input) */}
        <div className="m3-card p-6 space-y-4">
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
            1. Capture Photo or Record Voice Complaint
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button 
              type="button" 
              onClick={simulateCameraSnapshot}
              className="p-5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-2xl flex flex-col items-center gap-2 transition-all hover:scale-105 text-emerald-950 shadow-sm"
            >
              <Camera size={28} className="text-emerald-700" />
              <span className="font-extrabold text-xs">Live Camera</span>
            </button>

            <label className="p-5 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-2xl flex flex-col items-center gap-2 transition-all hover:scale-105 text-blue-950 cursor-pointer shadow-sm">
              <Upload size={28} className="text-blue-700" />
              <span className="font-extrabold text-xs">Upload Photo</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>

            <button 
              type="button" 
              onClick={toggleVoiceRecording}
              className={`p-5 rounded-2xl flex flex-col items-center gap-2 transition-all hover:scale-105 shadow-sm ${
                isRecording 
                  ? 'bg-red-600 text-white animate-pulse' 
                  : 'bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-950'
              }`}
            >
              <Mic size={28} className={isRecording ? 'text-white' : 'text-purple-700'} />
              <span className="font-extrabold text-xs">
                {isRecording ? 'Listening...' : 'Voice Complaint'}
              </span>
            </button>
          </div>

          {/* Voice Transcript Box */}
          {voiceTranscript && (
            <div className="p-3.5 bg-purple-50 border border-purple-200 rounded-2xl text-xs text-purple-950 flex items-center justify-between font-semibold">
              <p>🎙️ <strong>Voice Transcript:</strong> "{voiceTranscript}"</p>
              <button type="button" onClick={() => setVoiceTranscript('')} className="text-purple-700 font-extrabold hover:underline">Clear</button>
            </div>
          )}

          {/* Image Preview Box */}
          {imagePreview && (
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 max-h-52 group shadow-sm">
              <img src={imagePreview} alt="Complaint preview" className="w-full h-52 object-cover" />
              <button 
                type="button"
                onClick={() => setImagePreview(null)}
                className="absolute top-3 right-3 bg-slate-900/80 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Complaint Category Selection */}
        <div className="m3-card p-6 space-y-3">
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
            2. Select Complaint Category
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`p-3.5 rounded-2xl border font-extrabold text-xs flex items-center gap-2 transition-all ${
                  category === cat.id
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-md scale-105'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400'
                }`}
              >
                <span className="text-lg">{cat.icon}</span>
                <span className="truncate">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Form Fields: Title, Description & Priority */}
        <div className="m3-card p-6 space-y-4">
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
            3. Complaint Details
          </label>

          <div>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title (e.g. Broken pipe near water tank)" 
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20" 
              required
            />
          </div>

          <div>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue, exact pole number, or landmark details..." 
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-semibold text-sm outline-none h-32 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20" 
              required
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-2">Priority Level</label>
            <div className="grid grid-cols-4 gap-3">
              {(['Low', 'Medium', 'High', 'Emergency'] as PriorityLevel[]).map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`py-2.5 rounded-xl font-extrabold text-xs transition-all border ${
                    priority === p 
                      ? p === 'Emergency' ? 'bg-red-600 text-white border-red-600 shadow-md' : 'bg-emerald-700 text-white border-emerald-700 shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* GPS Location & Map Location Picker */}
        <div className="m3-card p-6 space-y-4">
          <div className="flex justify-between items-center">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
              4. Location & Map Pin Picker
            </label>
            <button 
              type="button"
              onClick={() => setIsMapPickerOpen(true)}
              className="text-xs font-extrabold text-emerald-800 hover:underline flex items-center gap-1"
            >
              <Map size={14} /> Open Google Map Picker
            </button>
          </div>

          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <MapPin size={24} className="text-emerald-700 shrink-0" />
              <div>
                <p className="font-extrabold text-sm text-emerald-950">{location.village}, {location.gramPanchayat}</p>
                <p className="text-xs text-emerald-700 font-semibold">
                  Coordinates: {pickedCoordinates.lat.toFixed(4)}, {pickedCoordinates.lng.toFixed(4)}
                </p>
              </div>
            </div>
            <button 
              type="button" 
              onClick={handleDetectGPSInForm} 
              className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-extrabold transition-colors shadow-xs"
            >
              Detect GPS
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Ward Number</label>
              <input 
                type="text" 
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                placeholder="Ward Number"
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Nearby Landmark</label>
              <input 
                type="text" 
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="Landmark"
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold outline-none focus:border-emerald-600"
              />
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex gap-4">
          <button 
            type="button" 
            onClick={() => {
              setTitle('');
              setDescription('');
              setImagePreview(null);
              setVoiceTranscript('');
            }} 
            className="flex-1 bg-slate-200 text-slate-700 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-300 transition-colors text-sm"
          >
            <Trash2 size={20} /> Reset Form
          </button>

          <button 
            type="submit" 
            className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg transition-all text-sm"
          >
            <Send size={20} /> Submit Complaint
          </button>
        </div>
      </form>

      {/* Live Camera Web View Simulation Modal */}
      {isCameraActive && (
        <div className="fixed inset-0 z-[999] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 text-white rounded-[32px] max-w-lg w-full p-6 border border-slate-700 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="font-extrabold text-base flex items-center gap-2">
                <Camera size={20} className="text-emerald-400" /> Live Camera Stream
              </h3>
              <button onClick={() => setIsCameraActive(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>

            <div className="relative h-64 bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center">
              <img 
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800&auto=format&fit=crop" 
                alt="Live Stream Preview" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-2 border-dashed border-emerald-400/60 m-8 rounded-xl pointer-events-none flex items-center justify-center">
                <span className="text-emerald-200 text-xs font-bold bg-slate-900/80 px-3 py-1 rounded-full">
                  Align Issue Photo Here
                </span>
              </div>
            </div>

            <button 
              type="button" 
              onClick={captureCameraPhoto}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-2xl shadow-lg transition-colors text-sm flex items-center justify-center gap-2"
            >
              <Camera size={18} /> Capture Photo Snapshot
            </button>
          </div>
        </div>
      )}

      {/* Google Map Picker Modal */}
      {isMapPickerOpen && (
        <div className="fixed inset-0 z-[999] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 text-white rounded-[32px] max-w-xl w-full p-6 border border-slate-700 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="font-extrabold text-base flex items-center gap-2">
                <MapPin size={20} className="text-emerald-400" /> Select Exact Google Map Location
              </h3>
              <button onClick={() => setIsMapPickerOpen(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>

            <p className="text-xs text-slate-400">Click anywhere on the village map canvas to set precise complaint coordinates.</p>

            <div 
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const newLat = 13.31 + (y / rect.height) * 0.02;
                const newLng = 76.94 + (x / rect.width) * 0.02;
                setPickedCoordinates({ lat: newLat, lng: newLng });
                showToast(`Pin set to: ${newLat.toFixed(4)}, ${newLng.toFixed(4)}`);
              }}
              className="relative h-64 bg-slate-950 rounded-2xl border border-emerald-500/50 overflow-hidden cursor-crosshair flex items-center justify-center select-none"
            >
              {/* Vector grid */}
              <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px]" />
              
              {/* Selected Pin */}
              <div className="absolute transform -translate-x-1/2 -translate-y-1/2 text-center" style={{ top: '48%', left: '52%' }}>
                <div className="w-8 h-8 bg-red-600 rounded-full border-2 border-white shadow-2xl flex items-center justify-center animate-bounce text-white font-bold">
                  📍
                </div>
                <span className="bg-slate-900 text-white text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-700 mt-1 inline-block">
                  Selected Pin
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <p className="text-xs text-emerald-400 font-extrabold">
                Selected: {pickedCoordinates.lat.toFixed(4)}, {pickedCoordinates.lng.toFixed(4)}
              </p>
              <button 
                type="button" 
                onClick={() => setIsMapPickerOpen(false)}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold rounded-2xl text-xs shadow-md"
              >
                Confirm Pin Location
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal with QR Code */}
      {createdComplaintId && (
        <div className="fixed inset-0 z-[999] bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] max-w-md w-full p-8 shadow-2xl text-center space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-3xl mx-auto flex items-center justify-center font-bold text-3xl">
              <CheckCircle2 size={36} />
            </div>

            <div>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full uppercase">
                Success
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-2">Complaint Submitted!</h2>
              <p className="text-xs text-slate-500 mt-1">Ticket ID: <strong className="text-emerald-800 font-mono text-base">{createdComplaintId}</strong></p>
            </div>

            {/* QR Code Box */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl max-w-[200px] mx-auto flex flex-col items-center">
              <QrCode size={120} className="text-slate-800" />
              <p className="text-[10px] text-slate-500 font-bold mt-2">Scan QR Code to Track Ticket</p>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={() => navigate(`/track/${createdComplaintId}`)}
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold py-3.5 rounded-2xl shadow-md transition-colors text-sm"
              >
                Track Status Now
              </button>
              <button 
                onClick={() => navigate('/issues')}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-2xl transition-colors text-xs"
              >
                Go to My Complaints
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
