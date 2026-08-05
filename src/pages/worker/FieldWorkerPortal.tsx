import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGramin } from '../../context/GraminContext';
import { Wrench, MapPin, Camera, CheckCircle2, Navigation, Upload, X } from 'lucide-react';
import { Complaint } from '../../types';

export default function FieldWorkerPortal() {
  const navigate = useNavigate();
  const { complaints, updateComplaintStatus, showToast } = useGramin();

  const [activeTask, setActiveTask] = useState<Complaint | null>(null);
  const [afterPhotoUrl, setAfterPhotoUrl] = useState<string>(
    'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800&auto=format&fit=crop'
  );
  const [workerRemark, setWorkerRemark] = useState('');

  const fieldTasks = complaints.filter(c => c.status !== 'Resolved' && c.status !== 'Rejected');

  const handleCompleteTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTask) {
      updateComplaintStatus(
        activeTask.id, 
        'Resolved', 
        100, 
        workerRemark || 'Work completed by field staff on site. Tested and verified.', 
        afterPhotoUrl
      );
      showToast(`Task #${activeTask.id} marked as RESOLVED!`);
      setActiveTask(null);
      setWorkerRemark('');
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24 animate-in fade-in duration-300">
      
      {/* Header */}
      <header className="px-6 py-5 bg-slate-900 text-white shadow-lg sticky top-0 z-20 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center font-bold text-white">
            <Wrench size={22} />
          </div>
          <div>
            <h1 className="text-xl font-black">Field Worker Portal</h1>
            <p className="text-xs text-slate-400">Ramesh Kumar (Senior Lineman Desk)</p>
          </div>
        </div>

        <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-extrabold px-3 py-1 rounded-full">
          {fieldTasks.length} Assigned Tasks
        </span>
      </header>

      <div className="max-w-4xl mx-auto w-full p-4 md:p-6 space-y-6">
        
        <div className="space-y-4">
          <h2 className="font-black text-slate-900 text-lg flex items-center gap-2">
            🛠️ Tasks Assigned to You
          </h2>

          {fieldTasks.length === 0 ? (
            <div className="m3-card p-12 text-center space-y-2">
              <CheckCircle2 size={48} className="text-emerald-600 mx-auto" />
              <p className="font-bold text-slate-700">All assigned field tasks resolved!</p>
            </div>
          ) : (
            fieldTasks.map(task => (
              <div key={task.id} className="m3-card p-6 space-y-4 border-l-4 border-l-amber-500">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-mono text-xs font-bold text-slate-400">Ticket #{task.id}</span>
                    <h3 className="font-black text-slate-900 text-lg mt-1">{task.title}</h3>
                    <p className="text-xs text-slate-500">{task.description}</p>
                  </div>
                  <span className="bg-amber-100 text-amber-800 text-xs font-extrabold px-3 py-1 rounded-full uppercase">
                    {task.status}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-1.5"><MapPin size={16} className="text-emerald-700" /> {task.location.village}, {task.location.ward}</span>
                  <a 
                    href={`https://maps.google.com/?q=${task.location.lat},${task.location.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-800 font-extrabold flex items-center gap-1 underline"
                  >
                    <Navigation size={14} /> Open GPS Navigation
                  </a>
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={() => setActiveTask(task)}
                    className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold rounded-2xl text-xs shadow-md flex items-center justify-center gap-2"
                  >
                    <Camera size={16} /> Upload Resolution Photo & Complete Task
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Complete Task Modal */}
      {activeTask && (
        <div className="fixed inset-0 z-[999] bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleCompleteTask} className="bg-white rounded-[32px] max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="font-black text-slate-900 text-base">Complete Work #{activeTask.id}</h3>
              <button type="button" onClick={() => setActiveTask(null)} className="text-slate-400 hover:text-slate-700"><X size={20} /></button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Upload Work After Photo</label>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-center space-y-2">
                <img src={afterPhotoUrl} alt="After photo preview" className="w-full h-32 object-cover rounded-xl border" />
                <button 
                  type="button" 
                  onClick={() => showToast('Simulating live photo capture from camera...')}
                  className="text-xs font-bold text-emerald-800 underline"
                >
                  Capture Live Photo
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Resolution Remarks / Notes</label>
              <textarea 
                value={workerRemark}
                onChange={(e) => setWorkerRemark(e.target.value)}
                placeholder="Details of repair done on site..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold outline-none h-20"
                required
              />
            </div>

            <button type="submit" className="w-full py-3.5 bg-emerald-700 text-white font-extrabold rounded-2xl text-xs shadow-md">
              Submit Completion & Mark Resolved
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
