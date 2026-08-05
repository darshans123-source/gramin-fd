import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Landmark, ExternalLink, CheckCircle2, FileText, Download, Eye, Upload, Trash2, Share2, Plus, X, Search, Sparkles } from 'lucide-react';
import { governmentSchemes } from '../../data';
import { useGramin } from '../../context/GraminContext';
import { Scheme, DocumentItem } from '../../types';

export default function SchemesPage() {
  const navigate = useNavigate();
  const { documents, uploadDocument, deleteDocument, showToast, location } = useGramin();

  const [activeTab, setActiveTab] = useState<'schemes' | 'documents'>('schemes');
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [selectedDocPreview, setSelectedDocPreview] = useState<DocumentItem | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Upload Form State
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState<DocumentItem['category']>('Property & Tax');
  const [docDescription, setDocDescription] = useState('');

  const triggerDownload = (doc: DocumentItem) => {
    const textContent = `GRAMIN SMART GP - AI SMART VILLAGE PLATFORM\nGRAM PANCHAYAT: ${doc.gramPanchayat.toUpperCase()}\n\nDocument Title: ${doc.title}\nCategory: ${doc.category}\nVersion: ${doc.version}\nUploaded By: ${doc.uploadedBy}\nDate: ${doc.uploadedDate}\n\nSummary:\n${doc.description || 'Official Smart GP Certificate/Document.'}\n\nVerified Digital Seal: SMART-GP-SEAL-${doc.id}`;
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${doc.title.replace(/\s+/g, '_')}_${doc.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Downloaded document "${doc.title}"`);
  };

  const handleShareDoc = (doc: DocumentItem) => {
    const shareText = `Gramin KA e-Gov Document: ${doc.title} (${doc.id}) - ${doc.category}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      showToast('Document link copied to clipboard!');
    }
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle.trim()) {
      showToast('Please enter document title.');
      return;
    }
    uploadDocument({
      title: docTitle,
      category: docCategory,
      fileSize: '1.2 MB',
      fileType: 'PDF',
      uploadedBy: 'Citizen Desk',
      fileUrl: '#',
      gramPanchayat: location.gramPanchayat,
      description: docDescription
    });
    setIsUploadModalOpen(false);
    setDocTitle('');
    setDocDescription('');
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24 animate-in fade-in duration-300">
      <header className="px-6 py-4 flex items-center justify-between bg-white shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 text-slate-600 hover:text-emerald-800 rounded-full hover:bg-slate-100">
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl font-black text-slate-900">Schemes & Document Vault</h1>
            <p className="text-xs text-slate-500">Government Welfare Programs & Official GP Document Repository</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setActiveTab('schemes')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'schemes' ? 'bg-emerald-700 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🏛️ Welfare Schemes
          </button>
          <button 
            onClick={() => setActiveTab('documents')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'documents' ? 'bg-emerald-700 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            📂 Document Vault ({documents.length})
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto w-full p-4 md:p-6 space-y-6">
        
        {activeTab === 'schemes' && (
          <div className="space-y-6">
            {governmentSchemes.map(sch => (
              <div key={sch.id} className="m3-card p-6 space-y-4 bg-white border border-slate-200">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center font-bold text-2xl border border-emerald-200 shrink-0">
                    {sch.icon}
                  </div>
                  <div>
                    <span className="bg-emerald-50 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                      {sch.department}
                    </span>
                    <h2 className="text-xl font-black text-slate-900 mt-1">{sch.title}</h2>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{sch.description}</p>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                  <h4 className="font-extrabold text-xs text-slate-900">Eligibility Criteria:</h4>
                  <ul className="text-xs text-slate-600 space-y-1 pl-4 list-disc">
                    {sch.eligibility.map((e, idx) => <li key={idx}>{e}</li>)}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
                  <p className="text-xs font-extrabold text-emerald-800">🎁 Benefit: {sch.benefits}</p>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setSelectedScheme(sch)}
                      className="px-4 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 rounded-2xl text-xs font-extrabold flex items-center gap-1.5 transition-colors"
                    >
                      <Sparkles size={14} /> Check Eligibility
                    </button>
                    {sch.applyLink && (
                      <a 
                        href={sch.applyLink} 
                        target="_blank" 
                        rel="noreferrer"
                        className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-2xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm transition-colors"
                      >
                        Official Portal <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-emerald-950 text-white p-6 rounded-3xl shadow-lg">
              <div>
                <h2 className="text-lg font-black flex items-center gap-2">
                  📂 {location.gramPanchayat} Document Vault
                </h2>
                <p className="text-xs text-emerald-200">Public e-Khata Guidelines, GP Meeting Resolutions & Tax Schedules</p>
              </div>
              <button 
                onClick={() => setIsUploadModalOpen(true)}
                className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-2xl text-xs font-extrabold flex items-center gap-2 border border-emerald-500/50 shadow-md"
              >
                <Plus size={16} /> Upload New Document
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {documents.map(doc => (
                <div key={doc.id} className="m3-card p-5 bg-white space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <span className="bg-slate-100 text-slate-700 text-[10px] font-mono font-extrabold px-2.5 py-0.5 rounded-full">
                        {doc.id} • {doc.version}
                      </span>
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                        {doc.category}
                      </span>
                    </div>
                    <h3 className="font-black text-slate-900 text-base mt-2">{doc.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{doc.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="flex justify-between text-[11px] text-slate-400 font-semibold">
                      <span>By: {doc.uploadedBy}</span>
                      <span>{doc.uploadedDate} ({doc.fileSize})</span>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <button 
                        onClick={() => setSelectedDocPreview(doc)}
                        className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5"
                      >
                        <Eye size={14} /> Preview
                      </button>
                      <button 
                        onClick={() => triggerDownload(doc)}
                        className="flex-1 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-xs"
                      >
                        <Download size={14} /> Download
                      </button>
                      <button 
                        onClick={() => handleShareDoc(doc)}
                        className="p-2 text-slate-500 hover:text-emerald-800 hover:bg-slate-100 rounded-xl"
                        title="Share Document"
                      >
                        <Share2 size={16} />
                      </button>
                      <button 
                        onClick={() => deleteDocument(doc.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl"
                        title="Delete Document"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Scheme Eligibility Modal */}
      {selectedScheme && (
        <div className="fixed inset-0 z-[999] bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] max-w-lg w-full p-6 space-y-4 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                <span>{selectedScheme.icon}</span> Eligibility Verification
              </h3>
              <button onClick={() => setSelectedScheme(null)} className="text-slate-400 hover:text-slate-700"><X size={20} /></button>
            </div>

            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-1">
              <h4 className="font-black text-emerald-950 text-sm">{selectedScheme.title}</h4>
              <p className="text-xs text-emerald-800 font-semibold">{selectedScheme.benefits}</p>
            </div>

            <div className="space-y-3 text-xs font-bold text-slate-700">
              <p>Check all conditions that apply to your household:</p>
              {selectedScheme.eligibility.map((rule, idx) => (
                <label key={idx} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4 text-emerald-700 rounded border-slate-300" />
                  <span>{rule}</span>
                </label>
              ))}
            </div>

            <div className="pt-2">
              <button 
                onClick={() => {
                  showToast(`Eligible! Directed to official portal for ${selectedScheme.title}`);
                  if (selectedScheme.applyLink) window.open(selectedScheme.applyLink, '_blank');
                  setSelectedScheme(null);
                }}
                className="w-full py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-2xl text-xs shadow-md"
              >
                Proceed to Apply Online
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Document Preview Drawer/Modal */}
      {selectedDocPreview && (
        <div className="fixed inset-0 z-[999] bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] max-w-lg w-full p-6 space-y-4 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <div>
                <span className="font-mono text-[10px] font-bold text-slate-400">{selectedDocPreview.id}</span>
                <h3 className="font-black text-slate-900 text-base">{selectedDocPreview.title}</h3>
              </div>
              <button onClick={() => setSelectedDocPreview(null)} className="text-slate-400 hover:text-slate-700"><X size={20} /></button>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-xs">
              <div className="flex justify-between text-slate-500 font-semibold">
                <span>Category: {selectedDocPreview.category}</span>
                <span>Version: {selectedDocPreview.version}</span>
              </div>
              <p className="text-slate-700 font-medium">{selectedDocPreview.description}</p>
              <div className="p-3 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-xl text-[11px] font-extrabold">
                🏛️ Official Digital Seal Verified • Govt of Karnataka RDPR
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => triggerDownload(selectedDocPreview)}
                className="flex-1 py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-2xl text-xs shadow-md flex items-center justify-center gap-2"
              >
                <Download size={16} /> Download Copy (.txt / PDF)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Document Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-[999] bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleUploadSubmit} className="bg-white rounded-[32px] max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="font-black text-slate-900 text-base">Upload Document to Vault</h3>
              <button type="button" onClick={() => setIsUploadModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={20} /></button>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">Document Title</label>
              <input 
                type="text"
                required
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                placeholder="e.g. Property Tax Receipt 2026"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">Document Category</label>
              <select
                value={docCategory}
                onChange={(e) => setDocCategory(e.target.value as any)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none focus:border-emerald-600"
              >
                <option value="Property & Tax">Property & Tax</option>
                <option value="Certificates">Certificates</option>
                <option value="GP Sanctions">GP Sanctions</option>
                <option value="Schemes & Welfare">Schemes & Welfare</option>
                <option value="Minutes & Resolutions">Minutes & Resolutions</option>
                <option value="General">General</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">Description / Summary</label>
              <textarea 
                value={docDescription}
                onChange={(e) => setDocDescription(e.target.value)}
                placeholder="Brief summary of document..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none h-20 focus:border-emerald-600"
              />
            </div>

            <button type="submit" className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-2xl text-xs shadow-md">
              Upload & Save to Vault
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

