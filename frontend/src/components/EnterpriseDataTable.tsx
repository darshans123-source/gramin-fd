import React, { useState, useMemo } from 'react';
import { 
  Search, ArrowUpDown, ArrowUp, ArrowDown, Download, Printer, 
  Filter, Eye, ChevronLeft, ChevronRight, CheckCircle2, Clock, 
  AlertCircle, ShieldCheck, MapPin, ExternalLink
} from 'lucide-react';
import { Complaint } from '../types';
import { useNavigate } from 'react-router-dom';

interface EnterpriseDataTableProps {
  data: Complaint[];
  onAssignClick?: (complaint: Complaint) => void;
  onUpdateStatusClick?: (complaint: Complaint) => void;
  title?: string;
  subtitle?: string;
}

export default function EnterpriseDataTable({
  data,
  onAssignClick,
  onUpdateStatusClick,
  title = "Panchayat Public Grievance Register",
  subtitle = "Official e-Governance Record Ledger • Government of Karnataka"
}: EnterpriseDataTableProps) {
  const navigate = useNavigate();

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  // Sorting State
  const [sortField, setSortField] = useState<keyof Complaint | 'date'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set(data.map(d => d.category));
    return Array.from(set);
  }, [data]);

  // Filtering & Sorting Logic
  const filteredData = useMemo(() => {
    return data.filter(item => {
      const matchesSearch = 
        item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.location.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.location.gramPanchayat.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.assignedWorker?.name || '').toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
      const matchesPriority = priorityFilter === 'all' || item.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
    }).sort((a, b) => {
      let aVal: any = a[sortField as keyof Complaint] || '';
      let bVal: any = b[sortField as keyof Complaint] || '';

      if (sortField === 'date') {
        aVal = new Date(a.date).getTime();
        bVal = new Date(b.date).getTime();
      }

      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, searchTerm, statusFilter, categoryFilter, priorityFilter, sortField, sortOrder]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  const handleSort = (field: keyof Complaint | 'date') => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const exportToCSV = () => {
    const headers = ['Ticket ID', 'Title', 'Category', 'Priority', 'Status', 'Village', 'Taluk', 'District', 'Assigned Worker', 'Date'];
    const rows = filteredData.map(c => [
      c.id,
      `"${c.title.replace(/"/g, '""')}"`,
      c.category,
      c.priority,
      c.status,
      c.location.village,
      c.location.taluk,
      c.location.district,
      c.assignedWorker?.name || 'Unassigned',
      c.date
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `gramin_grievances_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden text-slate-900 font-sans">
      
      {/* Enterprise Table Toolbar Header */}
      <div className="p-6 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-4 border-b border-slate-800">
        <div>
          <h3 className="text-lg font-black tracking-tight text-white flex items-center gap-2">
            <ShieldCheck className="text-emerald-400 shrink-0" size={20} />
            {title}
          </h3>
          <p className="text-xs text-slate-400 font-semibold mt-0.5">{subtitle}</p>
        </div>

        {/* Action Buttons: CSV Export & Print */}
        <div className="flex items-center gap-2">
          <button
            onClick={exportToCSV}
            className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-600 text-white rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm focus:ring-2 focus:ring-emerald-400 focus:outline-none"
            title="Export Records to CSV File"
          >
            <Download size={15} /> Export CSV
          </button>
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-colors focus:ring-2 focus:ring-emerald-400 focus:outline-none"
            title="Print Official Ledger View"
          >
            <Printer size={15} /> Print
          </button>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Global Search Input */}
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            placeholder="Search Ticket ID, title, village, officer..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-300 rounded-2xl text-slate-900 font-medium placeholder-slate-400 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 transition-colors"
          />
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5">
            <Filter size={14} className="text-slate-500 shrink-0" />
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              className="p-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-emerald-600"
            >
              <option value="all">All Statuses</option>
              <option value="Submitted">Submitted</option>
              <option value="Verified">Verified</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
            className="p-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-emerald-600"
          >
            <option value="all">All Categories</option>
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => { setPriorityFilter(e.target.value); setCurrentPage(1); }}
            className="p-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-emerald-600"
          >
            <option value="all">All Priorities</option>
            <option value="Emergency">Emergency</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Main Table View */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-100/80 border-b border-slate-200 text-slate-700 font-extrabold uppercase tracking-wider">
              <th className="p-3.5 cursor-pointer hover:bg-slate-200/80 transition-colors" onClick={() => handleSort('id')}>
                <div className="flex items-center gap-1">
                  Ticket ID {sortField === 'id' ? (sortOrder === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />) : <ArrowUpDown size={12} className="text-slate-400" />}
                </div>
              </th>
              <th className="p-3.5 cursor-pointer hover:bg-slate-200/80 transition-colors" onClick={() => handleSort('title')}>
                <div className="flex items-center gap-1">
                  Title & Description {sortField === 'title' ? (sortOrder === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />) : <ArrowUpDown size={12} className="text-slate-400" />}
                </div>
              </th>
              <th className="p-3.5">Category</th>
              <th className="p-3.5">Location</th>
              <th className="p-3.5">Priority</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5">Assigned Officer</th>
              <th className="p-3.5 cursor-pointer hover:bg-slate-200/80 transition-colors" onClick={() => handleSort('date')}>
                <div className="flex items-center gap-1">
                  Date {sortField === 'date' ? (sortOrder === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />) : <ArrowUpDown size={12} className="text-slate-400" />}
                </div>
              </th>
              <th className="p-3.5 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={9} className="p-12 text-center text-slate-500 font-semibold">
                  No grievance records found matching your filters.
                </td>
              </tr>
            ) : (
              paginatedData.map((item) => {
                const statusBadgeClass = 
                  item.status === 'Resolved' ? 'bg-emerald-100 text-emerald-900 border-emerald-300' :
                  item.status === 'In Progress' ? 'bg-amber-100 text-amber-900 border-amber-300' :
                  item.status === 'Verified' ? 'bg-blue-100 text-blue-900 border-blue-300' :
                  'bg-red-100 text-red-900 border-red-300';

                const priorityBadgeClass = 
                  item.priority === 'Emergency' ? 'bg-red-600 text-white' :
                  item.priority === 'High' ? 'bg-amber-600 text-white' :
                  'bg-slate-200 text-slate-800';

                return (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                    {/* Ticket ID */}
                    <td className="p-3.5 font-mono font-bold text-slate-900">
                      <button 
                        onClick={() => navigate(`/track/${item.id}`)}
                        className="text-emerald-700 hover:underline flex items-center gap-1"
                      >
                        {item.id}
                      </button>
                    </td>

                    {/* Title */}
                    <td className="p-3.5 max-w-xs">
                      <p className="font-extrabold text-slate-900 truncate">{item.title}</p>
                      <p className="text-[11px] text-slate-500 line-clamp-1">{item.description}</p>
                    </td>

                    {/* Category */}
                    <td className="p-3.5 font-semibold text-slate-700">
                      <span className="bg-slate-100 px-2 py-1 rounded-md border border-slate-200">
                        {item.category}
                      </span>
                    </td>

                    {/* Location */}
                    <td className="p-3.5 font-medium text-slate-700">
                      <div className="flex items-center gap-1">
                        <MapPin size={13} className="text-emerald-600 shrink-0" />
                        <span className="truncate">{item.location.village}, {item.location.gramPanchayat}</span>
                      </div>
                    </td>

                    {/* Priority */}
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${priorityBadgeClass}`}>
                        {item.priority}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="p-3.5">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${statusBadgeClass}`}>
                        {item.status} ({item.progress}%)
                      </span>
                    </td>

                    {/* Assigned Worker */}
                    <td className="p-3.5 font-medium">
                      {item.assignedWorker ? (
                        <div className="text-slate-900 font-bold">
                          {item.assignedWorker.name}
                          <p className="text-[10px] text-slate-500 font-normal">{item.assignedWorker.department}</p>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">Unassigned</span>
                      )}
                    </td>

                    {/* Date */}
                    <td className="p-3.5 text-slate-600 font-mono text-[11px]">
                      {item.date}
                    </td>

                    {/* Action buttons */}
                    <td className="p-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {onAssignClick && item.status !== 'Resolved' && (
                          <button
                            onClick={() => onAssignClick(item)}
                            className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 rounded-lg text-[11px] font-bold transition-colors"
                            title="Assign Field Officer"
                          >
                            Assign
                          </button>
                        )}

                        {onUpdateStatusClick && item.status !== 'Resolved' && (
                          <button
                            onClick={() => onUpdateStatusClick(item)}
                            className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-lg text-[11px] font-bold transition-colors"
                            title="Update Resolution Progress"
                          >
                            Update
                          </button>
                        )}

                        <button
                          onClick={() => navigate(`/track/${item.id}`)}
                          className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded-lg transition-colors"
                          title="View Full Ticket Details"
                        >
                          <Eye size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-slate-600">
        <div className="flex items-center gap-2">
          <span>Showing {filteredData.length === 0 ? 0 : (currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, filteredData.length)} of {filteredData.length} entries</span>
          <select
            value={pageSize}
            onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}
            className="p-1.5 bg-white border border-slate-300 rounded-lg text-xs font-bold"
          >
            <option value={10}>10 per page</option>
            <option value={25}>25 per page</option>
            <option value={50}>50 per page</option>
          </select>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="p-2 border border-slate-300 rounded-xl disabled:opacity-40 hover:bg-slate-200 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>

          <span className="px-3 py-1 font-bold text-slate-800">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="p-2 border border-slate-300 rounded-xl disabled:opacity-40 hover:bg-slate-200 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
