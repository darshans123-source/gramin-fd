import React, { useState } from 'react';
import { X, Lock, Mail, User as UserIcon, Phone, ShieldCheck, Key, Eye, EyeOff, CheckCircle2, ArrowRight, UserCheck } from 'lucide-react';
import { useGramin } from '../context/GraminContext';
import { GovernanceRole } from '../types';
import { soundFx } from '../utils/audio';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'signup' | 'forgot';
}

const ROLE_OPTIONS: { role: GovernanceRole; label: string; description: string; badge: string }[] = [
  { role: 'citizen', label: 'Citizen / Resident', description: 'Report issues, track complaints & access schemes', badge: 'Public' },
  { role: 'field_worker', label: 'Field Worker / Lineman', description: 'Inspect, update work progress & upload repair proof', badge: 'Field' },
  { role: 'village_secretary', label: 'Village Secretary', description: 'Manage records, e-Khata & GP meeting resolutions', badge: 'GP Admin' },
  { role: 'pdo', label: 'Panchayat Development Officer (PDO)', description: 'Approve projects, allocate funds & oversee GP ops', badge: 'Officer' },
  { role: 'gp_admin', label: 'GP Admin / President', description: 'Overarch GP operations, complaints & staff assignments', badge: 'GP Executive' },
  { role: 'taluk_officer', label: 'Taluk Panchayat Officer', description: 'Monitor multi-GP performance & escalations', badge: 'Taluk' },
  { role: 'district_officer', label: 'District Officer (CEO ZP)', description: 'District-level analytics & policy enforcement', badge: 'District' },
  { role: 'state_admin', label: 'State Director', description: 'State-wide Smart GP analytics & monitoring', badge: 'State HQ' },
];

export default function AuthModal({ isOpen, onClose, initialMode = 'login' }: AuthModalProps) {
  const { login, registerUser, resetPassword } = useGramin();

  const [mode, setMode] = useState<'login' | 'signup' | 'forgot' | 'reset_sent'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<GovernanceRole>('citizen');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playClick();
    setErrorMsg(null);

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please provide valid email / phone and password.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      login(email, password, role, rememberMe);
      soundFx.playSuccess();
      setIsLoading(false);
      onClose();
    }, 800);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !email.trim() || !password.trim() || !phone.trim()) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      registerUser({
        name,
        email,
        phone,
        role,
        gramPanchayat: 'Kotehalli GP',
        district: 'Tumakuru',
        village: 'Kotehalli'
      }, password);
      setIsLoading(false);
      onClose();
    }, 900);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email.trim()) {
      setErrorMsg('Please enter your registered email address.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      resetPassword(email);
      setIsLoading(false);
      setMode('reset_sent');
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Top Banner */}
        <div className="bg-emerald-950 text-white p-6 relative shrink-0">
          <button 
            onClick={onClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-full hover:bg-emerald-900 transition-colors"
          >
            <X size={20} />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-emerald-800 rounded-xl flex items-center justify-center font-black text-xl text-amber-400 border border-amber-500/40">
              G
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-amber-400">Govt of Karnataka</span>
              <h2 className="text-xl font-black tracking-tight">Gramin e-Governance Portal</h2>
            </div>
          </div>
          <p className="text-xs text-slate-300 font-medium">Official Single Sign-On (SSO) Portal for Panchayat Services</p>
        </div>

        {/* Tab Headers */}
        {mode !== 'reset_sent' && (
          <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-bold shrink-0">
            <button
              onClick={() => { setMode('login'); setErrorMsg(null); }}
              className={`flex-1 py-3 text-center border-b-2 transition-all ${
                mode === 'login' ? 'border-emerald-700 text-emerald-900 bg-white font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Sign In / Login
            </button>
            <button
              onClick={() => { setMode('signup'); setErrorMsg(null); }}
              className={`flex-1 py-3 text-center border-b-2 transition-all ${
                mode === 'signup' ? 'border-emerald-700 text-emerald-900 bg-white font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Register Account
            </button>
          </div>
        )}

        {/* Form Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs font-bold flex items-center gap-2">
              <span className="text-sm">⚠️</span>
              <span>{errorMsg}</span>
            </div>
          )}

          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">Select Role / Access Level</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as GovernanceRole)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs font-extrabold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                >
                  {ROLE_OPTIONS.map(r => (
                    <option key={r.role} value={r.role}>
                      [{r.badge}] {r.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">Registered Mobile / Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. arun.kumar@karnataka.gov.in or 9876543210"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-extrabold text-slate-700">Password</label>
                  <button 
                    type="button" 
                    onClick={() => setMode('forgot')} 
                    className="text-[11px] font-bold text-emerald-700 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-emerald-700 rounded border-slate-300 focus:ring-emerald-600"
                  />
                  <span className="text-xs font-semibold text-slate-600">Remember session on this device</span>
                </label>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#0B5D3B] hover:bg-[#08482E] text-white py-3 rounded-2xl font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <span className="animate-spin text-lg">⏳</span>
                  ) : (
                    <>
                      <span>Authenticate & Access Dashboard</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    onClose();
                  }}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 rounded-2xl font-extrabold text-xs transition-all flex items-center justify-center gap-2 border border-slate-300"
                >
                  <UserCheck size={16} className="text-[#0B5D3B]" />
                  <span>Continue as Guest Citizen</span>
                </button>
              </div>

              <div className="pt-2 border-t border-slate-200 text-[10px] text-slate-400 font-bold flex justify-between items-center">
                <span>🔒 Govt of Karnataka e-Governance SSO</span>
                <span>Created by Darshan • v2.4.0</span>
              </div>
            </form>
          )}

          {mode === 'signup' && (
            <form onSubmit={handleSignupSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">Full Name (As in Ration Card/Aadhaar)</label>
                <div className="relative">
                  <UserIcon size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Arun Kumar"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">Select Account Type / Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as GovernanceRole)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-extrabold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                >
                  {ROLE_OPTIONS.map(r => (
                    <option key={r.role} value={r.role}>
                      [{r.badge}] {r.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="arun@gmail.com"
                      className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">Mobile Number</label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 9876543210"
                      className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-emerald-800 hover:bg-emerald-900 text-white py-3 rounded-2xl font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2 mt-4"
              >
                {isLoading ? (
                  <span className="animate-spin text-lg">⏳</span>
                ) : (
                  <>
                    <span>Create Account & Log In</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleForgotSubmit} className="space-y-4">
              <div className="text-center py-2">
                <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center mx-auto mb-2">
                  <Key size={24} />
                </div>
                <h3 className="font-black text-slate-900 text-base">Reset Password</h3>
                <p className="text-xs text-slate-500 font-medium">Enter your registered email address or mobile number to receive a secure OTP reset link.</p>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">Registered Email or Phone</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email or phone number"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold rounded-2xl text-xs"
                >
                  Back to Login
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-2xl text-xs shadow-md"
                >
                  {isLoading ? 'Sending...' : 'Send Reset Link'}
                </button>
              </div>
            </form>
          )}

          {mode === 'reset_sent' && (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="text-lg font-black text-slate-900">Reset Password Email Sent!</h3>
              <p className="text-xs text-slate-600 font-medium max-w-sm mx-auto">
                We have sent an authentication link and OTP to <strong>{email}</strong>. Please check your inbox and follow instructions.
              </p>
              <button
                onClick={() => setMode('login')}
                className="px-6 py-2.5 bg-emerald-800 text-white font-extrabold rounded-2xl text-xs shadow-md hover:bg-emerald-900 transition-colors"
              >
                Return to Sign In
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
