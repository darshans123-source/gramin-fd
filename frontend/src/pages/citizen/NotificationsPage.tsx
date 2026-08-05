import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGramin } from '../../context/GraminContext';
import { ChevronLeft, Bell, CheckCircle2, Trash2, Check, ArrowRight, Filter, AlertTriangle } from 'lucide-react';

export default function NotificationsPage() {
  const navigate = useNavigate();
  const { notifications, markNotificationAsRead, clearNotifications, showToast } = useGramin();
  const [filter, setFilter] = useState<'all' | 'unread' | 'complaint' | 'announcement' | 'alert'>('all');

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter !== 'all') return n.type === filter;
    return true;
  });

  const markAllAsRead = () => {
    notifications.forEach(n => markNotificationAsRead(n.id));
    showToast('All notifications marked as read');
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24 animate-in fade-in duration-300">
      <header className="px-6 py-4 flex items-center justify-between bg-white shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 text-slate-600 hover:text-emerald-800 rounded-full hover:bg-slate-100">
            <ChevronLeft size={24} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-slate-900">Notifications</h1>
              {unreadCount > 0 && (
                <span className="bg-red-600 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-full animate-pulse">
                  {unreadCount} Unread
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">Live Complaint Status, Official GP Alerts & System Updates</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button 
              onClick={markAllAsRead}
              className="px-3 py-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 rounded-xl text-xs font-extrabold flex items-center gap-1 transition-colors"
            >
              <Check size={14} /> Mark All Read
            </button>
          )}
          <button 
            onClick={clearNotifications}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            title="Clear All Notifications"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </header>

      {/* Filter Toolbar */}
      <div className="bg-white border-b border-slate-200 px-6 py-2.5 flex gap-2 overflow-x-auto text-xs shrink-0 sticky top-16 z-10">
        {[
          { key: 'all', label: `All (${notifications.length})` },
          { key: 'unread', label: `Unread (${unreadCount})` },
          { key: 'complaint', label: 'Complaints' },
          { key: 'announcement', label: 'Announcements' },
          { key: 'alert', label: 'Emergency Alerts' }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key as any)}
            className={`px-3.5 py-1 rounded-full font-extrabold transition-all whitespace-nowrap ${
              filter === tab.key 
                ? 'bg-emerald-700 text-white shadow-xs' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="max-w-3xl mx-auto w-full p-4 md:p-6 space-y-4">
        {filteredNotifications.length === 0 ? (
          <div className="m3-card p-12 text-center space-y-2">
            <Bell size={44} className="text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-slate-600">No notifications found for this filter</p>
          </div>
        ) : (
          filteredNotifications.map(n => (
            <div 
              key={n.id}
              onClick={() => {
                markNotificationAsRead(n.id);
                if (n.link) navigate(n.link);
              }}
              className={`m3-card p-5 space-y-2 cursor-pointer transition-all hover:border-emerald-600 ${
                !n.read ? 'border-l-4 border-l-emerald-600 bg-emerald-50/50' : 'bg-white opacity-85'
              }`}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase ${
                    n.type === 'alert' ? 'bg-red-100 text-red-800' :
                    n.type === 'complaint' ? 'bg-emerald-100 text-emerald-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {n.type}
                  </span>
                  {!n.read && (
                    <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                  )}
                </div>
                <span className="text-[10px] text-slate-400 font-semibold">{n.time}</span>
              </div>

              <h3 className="font-extrabold text-slate-900 text-sm flex items-center justify-between">
                <span>{n.title}</span>
                <ArrowRight size={14} className="text-slate-400" />
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">{n.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

