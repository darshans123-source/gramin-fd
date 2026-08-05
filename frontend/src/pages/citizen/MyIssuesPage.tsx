import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGramin } from '../../context/GraminContext';
import { ChevronLeft, Search, Filter, Plus, ArrowRight, Clock, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import { ComplaintStatus, PriorityLevel } from '../../types';

export default function MyIssuesPage() {
  const navigate = useNavigate();
  const { complaints } = useGramin();

  const [selectedTab, setSelectedTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const filteredComplaints = complaints.filter(c => {
    // Status tab filter
    if (selectedTab === 'Pending' && c.status !== 'Submitted' && c.status !== 'Verified') return false;
    if (selectedTab === 'In Progress' && c.status !== 'Assigned' && c.status !== 'In Progress') return false;
    if (selectedTab === 'Resolved' && c.status !== 'Resolved') return false;
    if (selectedTab === 'Rejected' && c.status !== 'Rejected') return false;

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = c.title.toLowerCase().includes(q);
      const matchId = c.id.toLowerCase().includes(q);
      const matchCat = c.category.toLowerCase().includes(q);
      if (!matchTitle && !matchId && !matchCat) return false;
    }

    // Priority filter
    if (priorityFilter !== 'All' && c.priority !== priorityFilter) return false;

    // Category filter
    if (categoryFilter !== 'All' && c.category !== categoryFilter) return false;

    return true;
  });

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24 animate-in fade-in duration-300">
      
      {/* App Header */}
      <header className="px-6 py-4 flex items-center justify-between bg-white shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 text-slate-600 hover:text-emerald-800 rounded-full hover:bg-slate-100">
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl font-black text-slate-900">My Complaints</h1>
            <p className="text-xs text-slate-500">Track and manage filed village issues</p>
          </div>
        </div>

        <button 
          onClick={() => navigate('/report')}
          className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-2xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm"
        >
          <Plus size={16} /> File Complaint
        </button>
      </header>

      <div className="max-w-5xl mx-auto w-full p-4 md:p-6 space-y-6">
        
        {/* Filter Tabs Bar */}
        <div className="flex gap-2 overflow-x-auto pb-1 border-b border-slate-200">
          {['All', 'Pending', 'In Progress', 'Resolved', 'Rejected'].map(tab => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all whitespace-nowrap ${
                selectedTab === tab
                  ? 'bg-emerald-800 text-white shadow-md'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search & Filter Controls */}
        <div className="m3-card p-4 flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[200px] flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-2xl">
            <Search size={18} className="text-slate-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by title, ID or category..." 
              className="bg-transparent outline-none text-xs font-semibold w-full"
            />
          </div>

          <div className="flex items-center gap-3">
            <select 
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="bg-slate-100 border border-slate-200 text-xs font-bold p-2.5 rounded-2xl outline-none"
            >
              <option value="All">Priority: All</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Emergency">Emergency</option>
            </select>

            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-slate-100 border border-slate-200 text-xs font-bold p-2.5 rounded-2xl outline-none"
            >
              <option value="All">Category: All</option>
              <option value="Street Lights">Street Lights</option>
              <option value="Water Supply">Water Supply</option>
              <option value="Roads">Roads</option>
              <option value="Sanitation">Sanitation</option>
            </select>
          </div>
        </div>

        {/* Complaints Grid */}
        {filteredComplaints.length === 0 ? (
          <div className="m3-card p-12 text-center space-y-3">
            <Layers size={48} className="text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-700">No complaints matching filter</h3>
            <p className="text-xs text-slate-500">Try adjusting search or priority filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredComplaints.map(c => (
              <div 
                key={c.id}
                className="m3-card p-5 space-y-4 flex flex-col justify-between hover:border-emerald-600 transition-colors"
              >
                <div>
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-xs font-bold text-slate-400">{c.id}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                      c.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' :
                      c.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {c.status}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-slate-900 text-base mt-2">{c.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1">{c.description}</p>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <div className="flex justify-between text-xs text-slate-500 font-semibold">
                    <span>📍 {c.location.village}, {c.location.ward}</span>
                    <span>📅 {c.date}</span>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-slate-500 mb-1">
                      <span>Progress Status</span>
                      <span>{c.progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${c.status === 'Resolved' ? 'bg-emerald-600' : 'bg-amber-500'}`}
                        style={{ width: `${c.progress}%` }}
                      />
                    </div>
                  </div>

                  <button 
                    onClick={() => navigate(`/track/${c.id}`)}
                    className="w-full py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-extrabold rounded-2xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    Track Status & Details <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
