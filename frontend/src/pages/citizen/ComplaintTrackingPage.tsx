import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGramin } from '../../context/GraminContext';
import { ChevronLeft, Search, MapPin, Phone, MessageSquare, Download, Share2, AlertTriangle, CheckCircle2, Circle, QrCode, Mic, Star, UserCheck, Clock, Send, Image as ImageIcon } from 'lucide-react';
import ImageViewerModal from '../../components/ImageViewerModal';

export default function ComplaintTrackingPage() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { complaints, addComment, addFeedback, showToast } = useGramin();

  const [searchInput, setSearchInput] = useState('');
  const [newCommentText, setNewCommentText] = useState('');
  const [starRating, setStarRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [showQRModal, setShowQRModal] = useState(false);
  const [viewerImage, setViewerImage] = useState<string | undefined>();

  // Default to first complaint if ID not in params
  const targetId = id || complaints[0]?.id;
  const complaint = complaints.find(c => c.id.toLowerCase() === targetId?.toLowerCase()) || complaints[0];

  if (!complaint) return <div className="p-8 text-center">No complaints found in system.</div>;

  const steps = ['Submitted', 'Verified', 'Assigned', 'In Progress', 'Resolved'];
  const currentStepIndex = steps.indexOf(complaint.status);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    const found = complaints.find(c => c.id.toLowerCase().includes(searchInput.trim().toLowerCase()));
    if (found) {
      navigate(`/track/${found.id}`);
      showToast(`Loaded Complaint #${found.id}`);
    } else {
      showToast(`Complaint ID "${searchInput}" not found`);
    }
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;
    addComment(complaint.id, 'Arun Kumar', 'Citizen', newCommentText);
    setNewCommentText('');
  };

  const handlePostFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    addFeedback(complaint.id, starRating, feedbackComment);
    setFeedbackComment('');
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24 animate-in fade-in duration-300">
      
      {/* Header Bar */}
      <header className="px-6 py-4 flex items-center justify-between bg-white shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 text-slate-600 hover:text-emerald-800 rounded-full hover:bg-slate-100">
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl font-black text-slate-900">Track Complaint</h1>
            <p className="text-xs text-slate-500">Live Status & Timeline Progress</p>
          </div>
        </div>

        <button 
          onClick={() => setShowQRModal(true)}
          className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-extrabold flex items-center gap-2"
        >
          <QrCode size={16} /> QR Scanner
        </button>
      </header>

      <div className="max-w-4xl mx-auto w-full p-4 md:p-6 space-y-6">
        
        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="m3-card p-3 flex items-center gap-3">
          <Search size={20} className="text-slate-400 ml-2" />
          <input 
            type="text" 
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search Complaint ID (e.g. GR-2026-1001)..." 
            className="flex-1 outline-none text-sm font-semibold p-2" 
          />
          <button 
            type="button" 
            onClick={() => setShowQRModal(true)} 
            className="p-2 bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-800 rounded-xl transition-colors"
          >
            <QrCode size={20} />
          </button>
          <button type="submit" className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold text-xs shadow-sm">
            Search
          </button>
        </form>

        {/* Current Complaint Details Card */}
        <div className="m3-card p-6 space-y-4">
          <div className="flex flex-wrap justify-between items-start gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-400 uppercase">Ticket #{complaint.id}</span>
                <span className="bg-slate-100 text-slate-700 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                  {complaint.category}
                </span>
                <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase ${
                  complaint.priority === 'Emergency' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {complaint.priority} Priority
                </span>
              </div>
              <h2 className="text-2xl font-black text-slate-900 mt-2">{complaint.title}</h2>
              <p className="text-xs text-slate-500 mt-1">{complaint.description}</p>
            </div>

            <div className="text-right">
              <span className={`px-4 py-1.5 rounded-full text-xs font-extrabold uppercase shadow-sm ${
                complaint.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
                complaint.status === 'In Progress' ? 'bg-blue-100 text-blue-800 border border-blue-300' :
                'bg-amber-100 text-amber-800 border border-amber-300'
              }`}>
                {complaint.status}
              </span>
              <p className="text-[10px] text-slate-400 mt-2 font-semibold">Updated: {complaint.updatedAt}</p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-6 text-xs font-semibold text-slate-600">
            <span className="flex items-center gap-1.5"><MapPin size={16} className="text-emerald-700" /> {complaint.location.village}, {complaint.location.ward}</span>
            <span className="flex items-center gap-1.5"><Clock size={16} className="text-emerald-700" /> Filed: {complaint.date}</span>
          </div>
        </div>

        {/* Status Timeline */}
        <div className="m3-card p-6">
          <h3 className="font-black text-slate-900 text-lg mb-6 flex items-center gap-2">
            📊 Complaint Resolution Timeline
          </h3>

          <div className="relative pl-6 border-l-2 border-slate-200 space-y-6">
            {steps.map((step, index) => {
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;

              return (
                <div key={step} className="relative flex items-center justify-between group">
                  <div className={`absolute -left-[31px] w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                    isCompleted ? 'bg-emerald-700 border-emerald-700 text-white' : 'bg-white border-slate-300 text-slate-300'
                  }`}>
                    {isCompleted ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                  </div>

                  <div>
                    <h4 className={`font-extrabold text-sm ${isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>
                      Step {index + 1}: {step}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {isCurrent ? 'Current active stage' : isCompleted ? 'Completed stage' : 'Pending stage'}
                    </p>
                  </div>

                  {isCompleted && (
                    <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full">
                      Verified ✓
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Assigned Officer Details */}
        {complaint.assignedWorker && (
          <div className="m3-card p-6 bg-gradient-to-br from-emerald-900 to-emerald-950 text-white flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center font-bold text-2xl border border-white/20">
                👨‍🔧
              </div>
              <div>
                <span className="bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full">
                  Assigned Field Officer
                </span>
                <h3 className="text-lg font-black mt-1">{complaint.assignedWorker.name}</h3>
                <p className="text-xs text-emerald-200">{complaint.assignedWorker.designation} • {complaint.assignedWorker.department}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <a 
                href={`tel:${complaint.assignedWorker.phone}`}
                className="px-4 py-2.5 bg-white text-emerald-900 font-extrabold rounded-2xl text-xs flex items-center gap-2 hover:bg-emerald-50 transition-colors"
              >
                <Phone size={16} /> Call Officer
              </a>
            </div>
          </div>
        )}

        {/* Before & After Photo Comparison */}
        {(complaint.beforeImage || complaint.afterImage) && (
          <div className="m3-card p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-black text-slate-900 text-lg flex items-center gap-2">
                📸 Work Inspection Photos
              </h3>
              <span className="text-[11px] font-bold text-emerald-800">Tap photo to expand</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {complaint.beforeImage ? (
                <div 
                  onClick={() => setViewerImage(complaint.beforeImage)}
                  className="space-y-2 cursor-pointer group"
                >
                  <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                    Before Inspection Photo
                  </span>
                  <div className="relative overflow-hidden rounded-2xl border border-slate-200">
                    <img 
                      src={complaint.beforeImage} 
                      alt="Before work" 
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" 
                    />
                    <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-extrabold text-xs">
                      🔍 Tap to View Fullscreen
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 border border-dashed border-slate-300 rounded-2xl text-center space-y-1">
                  <ImageIcon className="mx-auto text-slate-400" size={28} />
                  <p className="text-xs font-bold text-slate-500">No Image Uploaded</p>
                </div>
              )}

              {complaint.afterImage ? (
                <div 
                  onClick={() => setViewerImage(complaint.afterImage)}
                  className="space-y-2 cursor-pointer group"
                >
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                    After Resolution Photo
                  </span>
                  <div className="relative overflow-hidden rounded-2xl border border-slate-200">
                    <img 
                      src={complaint.afterImage} 
                      alt="After work" 
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" 
                    />
                    <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-extrabold text-xs">
                      🔍 Tap to View Fullscreen
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 border border-dashed border-slate-300 rounded-2xl text-center space-y-1">
                  <ImageIcon className="mx-auto text-slate-400" size={28} />
                  <p className="text-xs font-bold text-slate-500">No Image Uploaded</p>
                </div>
              )}
            </div>
          </div>
        )}

        <ImageViewerModal
          isOpen={!!viewerImage}
          onClose={() => setViewerImage(undefined)}
          imageUrl={viewerImage}
          title={`Inspection Photo - #${complaint.id}`}
          locationInfo={`${complaint.location.village}, ${complaint.location.gramPanchayat}`}
          date={complaint.date}
        />

        {/* Comments & Activity Log */}
        <div className="m3-card p-6 space-y-4">
          <h3 className="font-black text-slate-900 text-lg flex items-center gap-2">
            💬 Activity Comments & Log ({complaint.comments.length})
          </h3>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {complaint.comments.map(c => (
              <div key={c.id} className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-xs text-slate-900">{c.author} <span className="text-slate-400 font-normal">({c.role})</span></span>
                  <span className="text-[10px] text-slate-400">{c.timestamp}</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handlePostComment} className="flex gap-2 pt-2">
            <input 
              type="text" 
              value={newCommentText}
              onChange={(e) => setNewCommentText(e.target.value)}
              placeholder="Add citizen comment or enquiry..." 
              className="flex-1 p-3 bg-slate-100 rounded-2xl text-xs font-semibold outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20" 
            />
            <button type="submit" className="px-5 py-3 bg-emerald-700 text-white rounded-2xl font-bold text-xs flex items-center gap-1">
              <Send size={16} /> Post
            </button>
          </form>
        </div>

        {/* Citizen Feedback */}
        <div className="m3-card p-6 space-y-4">
          <h3 className="font-black text-slate-900 text-lg flex items-center gap-2">
            ⭐ Citizen Rating & Feedback
          </h3>

          {complaint.feedback ? (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2">
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                {[...Array(complaint.feedback.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-xs text-slate-800">"{complaint.feedback.comment}"</p>
              <p className="text-[10px] text-slate-400">Submitted on {complaint.feedback.date}</p>
            </div>
          ) : (
            <form onSubmit={handlePostFeedback} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Rate Resolution Quality</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setStarRating(star)}
                      className={`p-2 rounded-xl border transition-all ${
                        star <= starRating ? 'text-amber-500 border-amber-300 bg-amber-50' : 'text-slate-300 border-slate-200'
                      }`}
                    >
                      <Star size={24} fill={star <= starRating ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                </div>
              </div>

              <textarea 
                value={feedbackComment}
                onChange={(e) => setFeedbackComment(e.target.value)}
                placeholder="How satisfied are you with the resolution?" 
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold outline-none h-20"
              />

              <button type="submit" className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold rounded-2xl text-xs shadow-md">
                Submit Feedback
              </button>
            </form>
          )}
        </div>
      </div>

      {/* QR Code Modal Simulation */}
      {showQRModal && (
        <div className="fixed inset-0 z-[999] bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] max-w-sm w-full p-6 text-center space-y-4">
            <h3 className="font-black text-slate-900 text-lg">QR Code Scanner</h3>
            <div className="w-48 h-48 bg-slate-900 text-white mx-auto rounded-2xl flex flex-col items-center justify-center relative overflow-hidden border-4 border-emerald-500">
              <QrCode size={120} className="text-emerald-400" />
              <div className="absolute inset-x-0 h-1 bg-emerald-400 shadow-[0_0_15px_#10b981] animate-bounce"></div>
            </div>
            <p className="text-xs text-slate-500">Align QR code on complaint acknowledgment sheet</p>
            <button onClick={() => setShowQRModal(false)} className="w-full py-2.5 bg-slate-200 text-slate-800 font-bold rounded-xl text-xs">
              Close Scanner
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
