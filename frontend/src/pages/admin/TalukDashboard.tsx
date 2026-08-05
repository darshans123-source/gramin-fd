import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGramin } from '../../context/GraminContext';
import { Building2, BarChart3, AlertTriangle, ArrowRight, ShieldCheck, Download } from 'lucide-react';
import EnterpriseDataTable from '../../components/EnterpriseDataTable';

const PANCHAYATS_DATA = [
  { gp: 'Kotehalli GP', total: 128, resolved: 105, pending: 23, slaScore: '92%' },
  { gp: 'Chelur GP', total: 94, resolved: 80, pending: 14, slaScore: '89%' },
  { gp: 'Kadaba GP', total: 110, resolved: 91, pending: 19, slaScore: '86%' },
  { gp: 'Nittur GP', total: 76, resolved: 70, pending: 6, slaScore: '95%' }
];

export default function TalukDashboard() {
  const navigate = useNavigate();
  const { location, complaints, showToast } = useGramin();

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24 animate-in fade-in duration-300">
      
      {/* Official Taluk Header */}
      <header className="px-6 py-5 bg-blue-950 text-white shadow-lg sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-blue-800">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-white/10 rounded-2xl flex items-center justify-center font-bold text-xl border border-white/20">
            🏢
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black">{location.taluk} Taluk Executive Officer (TAO) Desk</h1>
              <span className="bg-blue-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase">Taluk Level</span>
            </div>
            <p className="text-xs text-blue-200 font-medium">Monitoring Gram Panchayats across {location.taluk} Taluk, {location.district} District</p>
          </div>
        </div>

        <button 
          onClick={() => showToast('Exporting Taluk SLA Compliance Report...')}
          className="px-4 py-2.5 bg-blue-700 hover:bg-blue-600 text-white rounded-2xl text-xs font-extrabold flex items-center gap-2 shadow-md transition-colors border border-blue-500/50"
        >
          <Download size={16} /> Export Taluk SLA Ledger
        </button>
      </header>

      <div className="max-w-7xl mx-auto w-full p-4 md:p-6 space-y-6">
        
        {/* Gram Panchayat Performance Matrix */}
        <div className="m3-card p-6 space-y-4 bg-white border border-slate-200">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                🏛️ Gram Panchayat SLA Performance Ledger
              </h2>
              <p className="text-xs text-slate-500 font-medium">{location.taluk} Taluk Gram Panchayat Monitoring Unit</p>
            </div>
            <span className="text-xs bg-blue-100 text-blue-900 font-extrabold px-3 py-1 rounded-full">
              4 Active Gram Panchayats
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 uppercase text-slate-600 font-bold">
                <tr>
                  <th className="p-3.5">Gram Panchayat Name</th>
                  <th className="p-3.5">Total Grievances</th>
                  <th className="p-3.5">Resolved</th>
                  <th className="p-3.5">Pending</th>
                  <th className="p-3.5">SLA Compliance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-semibold">
                {PANCHAYATS_DATA.map(p => (
                  <tr key={p.gp} className="hover:bg-slate-50">
                    <td className="p-3.5 font-extrabold text-slate-900 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> {p.gp}
                    </td>
                    <td className="p-3.5 font-mono">{p.total}</td>
                    <td className="p-3.5 text-emerald-700 font-extrabold">{p.resolved}</td>
                    <td className="p-3.5 text-amber-700 font-extrabold">{p.pending}</td>
                    <td className="p-3.5 text-blue-700 font-black text-sm">{p.slaScore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Real Grievance Ledger */}
        <EnterpriseDataTable 
          data={complaints}
          title={`${location.taluk} Taluk Grievance Surveillance`}
          subtitle={`Multi-Panchayat Live Stream • ${location.district} District`}
        />
      </div>
    </div>
  );
}
