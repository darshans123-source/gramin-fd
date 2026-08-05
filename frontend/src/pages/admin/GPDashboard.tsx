import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGramin } from '../../context/GraminContext';
import { BarChart3, Users, CheckCircle2, Clock, ShieldCheck, UserPlus, FileText, Download, ArrowRight, X, Building2, MapPin } from 'lucide-react';
import { Complaint } from '../../types';
import EnterpriseDataTable from '../../components/EnterpriseDataTable';

export default function GPDashboard() {
  const navigate = useNavigate();
  const { location, complaints, updateComplaintStatus, assignWorker, showToast } = useGramin();

  const [assigningComplaint, setAssigningComplaint] = useState<Complaint | null>(null);
  const [workerName, setWorkerName] = useState('Ramesh Kumar');
  const [workerPhone, setWorkerPhone] = useState('+91 98450 12345');

  const total = complaints.length;
  const resolved = complaints.filter(c => c.status === 'Resolved').length;
  const pending = complaints.filter(c => c.status === 'Submitted' || c.status === 'Verified').length;
  const inProgress = complaints.filter(c => c.status === 'Assigned' || c.status === 'In Progress').length;

  const handleAssignWorkerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (assigningComplaint) {
      assignWorker(assigningComplaint.id, workerName, workerPhone);
      setAssigningComplaint(null);
    }
  };

  const exportReport = () => {
    showToast('Exporting Gram Panchayat Monthly SLA Report (CSV/Excel)...');
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24 animate-in fade-in duration-300">
      
      {/* Official Government Officer Header */}
      <header className="px-6 py-5 bg-emerald-950 text-white shadow-lg sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-emerald-800">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 bg-white/10 rounded-2xl flex items-center justify-center font-bold text-xl border border-white/20">
            🏛️
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black">{location.gramPanchayat} Executive Desk</h1>
              <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">Panchayat Office</span>
            </div>
            <p className="text-xs text-emerald-200 font-medium">
              {location.village} Village • Hobli: {location.hobli || 'Kasaba'} • Taluk: {location.taluk} ({location.district})
            </p>
          </div>
        </div>

        <button 
          onClick={exportReport}
          className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-2xl text-xs font-extrabold flex items-center gap-2 shadow-md transition-colors border border-emerald-500/50"
        >
          <Download size={16} /> Export Monthly SLA Report
        </button>
      </header>

      <div className="max-w-7xl mx-auto w-full p-4 md:p-6 space-y-6">
        
        {/* Analytics Key Performance Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="m3-card p-5 border-l-4 border-l-slate-700 bg-white">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total Grievances</p>
            <h3 className="text-3xl font-black text-slate-900 mt-1">{total}</h3>
            <p className="text-[10px] text-slate-400 font-semibold mt-1">Logged in GP Ledger</p>
          </div>

          <div className="m3-card p-5 border-l-4 border-l-emerald-600 bg-white">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">SLA Resolved</p>
            <h3 className="text-3xl font-black text-emerald-700 mt-1">{resolved}</h3>
            <p className="text-[10px] text-emerald-600 font-semibold mt-1">{Math.round((resolved/total)*100 || 0)}% Resolution Rate</p>
          </div>

          <div className="m3-card p-5 border-l-4 border-l-amber-500 bg-white">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Pending Assignment</p>
            <h3 className="text-3xl font-black text-amber-700 mt-1">{pending}</h3>
            <p className="text-[10px] text-amber-600 font-semibold mt-1">Requires Officer Dispatch</p>
          </div>

          <div className="m3-card p-5 border-l-4 border-l-blue-600 bg-white">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">In Field Operations</p>
            <h3 className="text-3xl font-black text-blue-700 mt-1">{inProgress}</h3>
            <p className="text-[10px] text-blue-600 font-semibold mt-1">Lineman / Field Crew Active</p>
          </div>
        </div>

        {/* Enterprise Data Table */}
        <EnterpriseDataTable 
          data={complaints}
          title={`${location.gramPanchayat} Public Grievance Operations`}
          subtitle={`Live Gram Panchayat Registry • Ward 1 to 5 (${location.district} District)`}
          onAssignClick={(c) => setAssigningComplaint(c)}
          onUpdateStatusClick={(c) => {
            updateComplaintStatus(c.id, 'In Progress', 50, 'Panchayat Officer initiated resolution workflow.');
          }}
        />
      </div>

      {/* Assign Worker Modal */}
      {assigningComplaint && (
        <div className="fixed inset-0 z-[999] bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleAssignWorkerSubmit} className="bg-white rounded-[32px] max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-100">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <div>
                <h3 className="font-black text-slate-900 text-base">Assign Officer / Field Crew</h3>
                <p className="text-xs text-slate-500">Ticket #{assigningComplaint.id} ({assigningComplaint.category})</p>
              </div>
              <button type="button" onClick={() => setAssigningComplaint(null)} className="text-slate-400 hover:text-slate-700"><X size={20} /></button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Field Worker / Lineman Name</label>
              <input 
                type="text" 
                value={workerName} 
                onChange={(e) => setWorkerName(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold outline-none focus:border-emerald-600"
                required 
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Worker Official Phone</label>
              <input 
                type="text" 
                value={workerPhone} 
                onChange={(e) => setWorkerPhone(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold outline-none focus:border-emerald-600"
                required 
              />
            </div>

            <button type="submit" className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold rounded-2xl text-xs shadow-md transition-colors">
              Confirm Officer Assignment
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
