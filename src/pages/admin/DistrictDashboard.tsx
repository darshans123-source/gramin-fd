import React from 'react';
import { useGramin } from '../../context/GraminContext';
import { BarChart3, Award, FileSpreadsheet, Download, ShieldCheck } from 'lucide-react';
import EnterpriseDataTable from '../../components/EnterpriseDataTable';

const TALUKS_DATA = [
  { taluk: 'Gubbi Taluk', gps: 32, complaints: 1420, resolved: 1310, rank: '#1' },
  { taluk: 'Tiptur Taluk', gps: 28, complaints: 1100, resolved: 980, rank: '#2' },
  { taluk: 'Kunigal Taluk', gps: 30, complaints: 1250, resolved: 1080, rank: '#3' },
  { taluk: 'Tumakuru City Rural', gps: 24, complaints: 890, resolved: 790, rank: '#4' }
];

export default function DistrictDashboard() {
  const { location, complaints, showToast } = useGramin();

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24 animate-in fade-in duration-300">
      
      {/* Official District Collectorate Header */}
      <header className="px-6 py-5 bg-teal-950 text-white shadow-lg sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-teal-800">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-white/10 rounded-2xl flex items-center justify-center font-bold text-xl border border-white/20">
            🏛️
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black">{location.district} District Collector (DC) & CEO Zilla Panchayat Desk</h1>
              <span className="bg-teal-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">Zilla Panchayat</span>
            </div>
            <p className="text-xs text-teal-200 font-medium">District Administrative Headquarters • {location.state}</p>
          </div>
        </div>

        <button 
          onClick={() => showToast('Exporting District Governance Master Audit Report...')}
          className="px-4 py-2.5 bg-teal-700 hover:bg-teal-600 text-white rounded-2xl text-xs font-extrabold flex items-center gap-2 shadow-md transition-colors border border-teal-500/50"
        >
          <Download size={16} /> Export Zilla Panchayat Audit
        </button>
      </header>

      <div className="max-w-7xl mx-auto w-full p-4 md:p-6 space-y-6">
        
        {/* District Taluk Performance Rankings */}
        <div className="m3-card p-6 space-y-4 bg-white border border-slate-200">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                🏆 {location.district} Taluk Performance Rankings
              </h2>
              <p className="text-xs text-slate-500 font-medium">District Collectorate Key Governance Metrics</p>
            </div>
            <span className="text-xs bg-teal-100 text-teal-900 font-extrabold px-3 py-1 rounded-full">
              4 Taluks Audited
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 uppercase text-slate-600 font-bold">
                <tr>
                  <th className="p-3.5">Rank</th>
                  <th className="p-3.5">Taluk Name</th>
                  <th className="p-3.5">Total GP Count</th>
                  <th className="p-3.5">Logged Issues</th>
                  <th className="p-3.5">Resolved</th>
                  <th className="p-3.5">Resolution %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-semibold">
                {TALUKS_DATA.map(t => {
                  const rate = Math.round((t.resolved / t.complaints) * 100);
                  return (
                    <tr key={t.taluk} className="hover:bg-slate-50">
                      <td className="p-3.5 font-black text-emerald-700">{t.rank}</td>
                      <td className="p-3.5 font-extrabold text-slate-900">{t.taluk}</td>
                      <td className="p-3.5 font-mono">{t.gps} GPs</td>
                      <td className="p-3.5 font-mono">{t.complaints}</td>
                      <td className="p-3.5 text-emerald-700 font-extrabold">{t.resolved}</td>
                      <td className="p-3.5 text-teal-800 font-black text-sm">{rate}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live District Complaints Ledger */}
        <EnterpriseDataTable 
          data={complaints}
          title={`${location.district} District Collectorate Grievance Ledger`}
          subtitle={`Integrated Zilla Panchayat Monitoring System • Government of Karnataka`}
        />
      </div>
    </div>
  );
}
