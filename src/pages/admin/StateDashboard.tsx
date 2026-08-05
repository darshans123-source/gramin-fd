import React from 'react';
import { useGramin } from '../../context/GraminContext';
import { Landmark, Award, ShieldCheck, MapPin, Download, BarChart3, CheckCircle2, AlertTriangle, Building2 } from 'lucide-react';
import EnterpriseDataTable from '../../components/EnterpriseDataTable';

const DISTRICTS_RANKING = [
  { district: 'Tumakuru', totalGPs: 330, resolutionRate: '94.2%', budgetUtilized: '₹42.5 Cr', rank: '1' },
  { district: 'Bengaluru Rural', totalGPs: 104, resolutionRate: '92.8%', budgetUtilized: '₹28.1 Cr', rank: '2' },
  { district: 'Mysuru', totalGPs: 266, resolutionRate: '91.5%', budgetUtilized: '₹38.9 Cr', rank: '3' },
  { district: 'Hassan', totalGPs: 257, resolutionRate: '89.4%', budgetUtilized: '₹31.2 Cr', rank: '4' }
];

export default function StateDashboard() {
  const { location, complaints, showToast } = useGramin();

  const totalGrievances = complaints.length;
  const totalResolved = complaints.filter(c => c.status === 'Resolved').length;

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24 animate-in fade-in duration-300">
      <header className="px-6 py-5 bg-emerald-950 text-white shadow-lg sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-emerald-800">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 bg-white/10 rounded-2xl flex items-center justify-center font-bold text-xl border border-white/20">
            🏛️
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black">{location.state} Regional Smart GP Command Centre</h1>
              <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">GRAMIN HQ</span>
            </div>
            <p className="text-xs text-emerald-200 font-medium">Smart Village AI & Digital Governance Network</p>
          </div>
        </div>

        <button 
          onClick={() => showToast('Exporting State-wide Panchayat Performance Ledger (PDF/Excel)...')}
          className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-2xl text-xs font-extrabold flex items-center gap-2 shadow-md transition-colors border border-emerald-500/50"
        >
          <Download size={16} /> Export State Executive Summary
        </button>
      </header>

      <div className="max-w-7xl mx-auto w-full p-4 md:p-6 space-y-6">
        
        {/* High Level State KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="m3-card p-5 border-l-4 border-l-emerald-600 bg-white">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total State Gram Panchayats</p>
            <h3 className="text-3xl font-black text-slate-900 mt-1">5,963</h3>
            <p className="text-[10px] text-emerald-600 font-semibold mt-1">100% Digitized in Gramin</p>
          </div>

          <div className="m3-card p-5 border-l-4 border-l-blue-600 bg-white">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Live Active Grievances</p>
            <h3 className="text-3xl font-black text-blue-700 mt-1">{totalGrievances}</h3>
            <p className="text-[10px] text-blue-600 font-semibold mt-1">Synced across 31 Districts</p>
          </div>

          <div className="m3-card p-5 border-l-4 border-l-purple-600 bg-white">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">State SLA Resolution Rate</p>
            <h3 className="text-3xl font-black text-purple-700 mt-1">92.4%</h3>
            <p className="text-[10px] text-purple-600 font-semibold mt-1">Average Resolution Time: 1.8 Days</p>
          </div>

          <div className="m3-card p-5 border-l-4 border-l-amber-500 bg-white">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Panchayat Funds Disbursed</p>
            <h3 className="text-3xl font-black text-amber-700 mt-1">₹1,420 Cr</h3>
            <p className="text-[10px] text-amber-600 font-semibold mt-1">Jal Jeevan & 15th FC Grants</p>
          </div>
        </div>

        {/* District Leaderboard Table */}
        <div className="m3-card p-6 space-y-4 bg-white border border-slate-200">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
            🥇 District Leaderboard & Scheme Utilization
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 uppercase text-slate-600 font-bold">
                <tr>
                  <th className="p-3">Rank</th>
                  <th className="p-3">District</th>
                  <th className="p-3">Total Gram Panchayats</th>
                  <th className="p-3">Resolution Rate</th>
                  <th className="p-3">Scheme Budget Utilized</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-semibold">
                {DISTRICTS_RANKING.map(d => (
                  <tr key={d.district} className="hover:bg-slate-50">
                    <td className="p-3 font-black text-emerald-700">#{d.rank}</td>
                    <td className="p-3 font-extrabold text-slate-900">{d.district}</td>
                    <td className="p-3">{d.totalGPs} GPs</td>
                    <td className="p-3 text-emerald-700 font-extrabold">{d.resolutionRate}</td>
                    <td className="p-3 text-blue-700 font-black">{d.budgetUtilized}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Master State Grievances Registry */}
        <EnterpriseDataTable 
          data={complaints}
          title={`${location.state} State Grievance Operations Ledger`}
          subtitle={`Master Real-Time Stream • Department of Rural Development & Panchayat Raj`}
        />

      </div>
    </div>
  );
}

