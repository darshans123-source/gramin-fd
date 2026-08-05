import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Bell, Search, User, House, FileText, Map, UserCircle, Plus, MapPin, ShieldCheck, ChevronDown, Landmark, Wrench, BarChart3, Building2, Wifi, WifiOff, Sun, Navigation, Info, Menu, Volume2, VolumeX, LogIn, LogOut } from 'lucide-react';
import { GraminProvider, useGramin } from './context/GraminContext';

// Pages
import CitizenHome from './pages/citizen/CitizenHome';
import ReportIssue from './pages/citizen/ReportIssuePage';
import VillageInfoPage from './pages/citizen/VillageInfoPage';
import MyIssues from './pages/citizen/MyIssuesPage';
import Profile from './pages/citizen/ProfilePage';
import EmergencyContactsPage from './pages/citizen/EmergencyContactsPage';
import ComplaintTrackingPage from './pages/citizen/ComplaintTrackingPage';
import ComplaintDetails from './pages/citizen/ComplaintDetailsPage';
import AnnouncementsPage from './pages/citizen/AnnouncementsPage';
import NotificationsPage from './pages/citizen/NotificationsPage';
import CategoryPage from './pages/citizen/CategoryPage';
import SearchPage from './pages/citizen/SearchPage';
import SettingsPage from './pages/citizen/SettingsPage';
import SchemesPage from './pages/citizen/SchemesPage';
import LogoShowcase from './pages/citizen/LogoShowcase';

// Logo Component
import GraminLogo from './components/GraminLogo';

// Multi-Level Governance Dashboards
import GPDashboard from './pages/admin/GPDashboard';
import FieldWorkerPortal from './pages/worker/FieldWorkerPortal';
import TalukDashboard from './pages/admin/TalukDashboard';
import DistrictDashboard from './pages/admin/DistrictDashboard';
import StateDashboard from './pages/admin/StateDashboard';

// Modals & Components
import GraminAgent from './components/GraminAgent';
import LocationSelectorModal from './components/LocationSelectorModal';
import AuthModal from './components/AuthModal';
import SplashScreen from './components/SplashScreen';

function NavItem({ to, icon: Icon, label }: { to: string; icon: any; label: string }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link to={to} className={`flex flex-col items-center justify-center min-h-[48px] min-w-[48px] px-2 py-1 transition-all ${isActive ? 'text-[#0B5D3B] font-bold scale-105' : 'text-slate-500 hover:text-[#0B5D3B]'}`}>
      <div className={`p-1.5 rounded-xl transition-all ${isActive ? 'bg-[#EBF6EC] text-[#0B5D3B]' : 'hover:bg-[#F6FBF5]'}`}>
        <Icon size={20} fill={isActive ? 'currentColor' : 'none'} />
      </div>
      <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-extrabold truncate max-w-[64px] sm:max-w-none text-center">{label}</span>
    </Link>
  );
}

function MainLayout() {
  const navigate = useNavigate();
  const { location, role, setRole, user, logout, isAuthenticated, notifications, isOnline, gpsStatus, gpsAccuracy, language, setLanguage, t, soundMuted, setSoundMuted } = useGramin();
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const unreadNotifs = notifications.filter(n => !n.read).length;

  const getUserInitials = (name?: string) => {
    if (!name) return 'AK';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.substring(0, 2).toUpperCase();
  };

  const roles = [
    { id: 'citizen', label: t.roleCitizen, path: '/' },
    { id: 'field_worker', label: t.roleWorker, path: '/field-worker' },
    { id: 'secretary', label: t.roleSecretary, path: '/gp-dashboard' },
    { id: 'pdo', label: t.rolePDO, path: '/gp-dashboard' },
    { id: 'gp_admin', label: t.roleGPAdmin, path: '/gp-dashboard' },
    { id: 'taluk_officer', label: t.roleTaluk, path: '/taluk-dashboard' },
    { id: 'district_officer', label: t.roleDistrict, path: '/district-dashboard' },
    { id: 'state_admin', label: t.roleState, path: '/state-dashboard' }
  ];

  const activeRoleObj = roles.find(r => r.id === role) || roles[0];

  return (
    <div className="flex flex-col min-h-screen bg-[#F6FBF5] font-sans antialiased text-slate-900 selection:bg-emerald-200 overflow-x-hidden max-w-full relative">
      
      {/* 6-Second Premium Animated Splash Screen */}
      {showSplash && (
        <SplashScreen 
          onComplete={() => {
            setShowSplash(false);
          }} 
        />
      )}

      {/* Subtle Background Layered Contour Textures (<5% Opacity) */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.04] bg-repeat"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 20 Q 25 5, 50 20 T 100 20 M0 50 Q 25 35, 50 50 T 100 50 M0 80 Q 25 65, 50 80 T 100 80' fill='none' stroke='%0B5D3B' stroke-width='1.5'/%3E%3C/svg%3E")`
        }}
      />

      {/* Top Banner: Official Govt Header Bar (#0B5D3B Deep Green) */}
      <header className="bg-white border-b border-[#DCEFD9] sticky top-0 z-30 shadow-sm w-full relative">
        
        {/* Role Switcher Banner */}
        <div className="bg-[#0B5D3B] text-slate-100 px-3 md:px-4 py-1.5 text-xs flex items-center justify-between gap-2 border-b border-[#08482E] relative z-40">
          <div className="flex items-center gap-2 font-bold shrink-0">
            <span className="bg-[#08482E] text-emerald-100 border border-[#4CAF50]/40 px-2.5 py-0.5 rounded-md text-[10px] uppercase font-black tracking-wider shadow-sm">
              🌿 {t.govtTitle}
            </span>
            <span className="hidden sm:inline text-emerald-100/80">• {t.tagline}</span>
            <button 
              onClick={() => setShowSplash(true)} 
              className="hidden sm:inline-flex items-center gap-1 bg-[#F59E0B]/20 hover:bg-[#F59E0B]/40 text-amber-200 px-2 py-0.5 rounded text-[10px] font-extrabold border border-[#F59E0B]/40 transition-colors"
              title="Replay 6-Second Splash Screen Animation"
            >
              ✨ Replay Intro
            </button>
          </div>

          {/* Desktop (>1200px): All 8 Role Buttons */}
          <div className="hidden xl:flex items-center gap-1 text-[11px]">
            <span className="text-emerald-100/70 font-medium shrink-0 mr-1">{t.activeMode}:</span>
            {roles.map(r => (
              <button
                key={r.id}
                onClick={() => {
                  setRole(r.id as any);
                  navigate(r.path);
                }}
                className={`px-2.5 py-1 rounded-full transition-all shrink-0 text-[10px] font-extrabold ${
                  role === r.id 
                    ? 'bg-[#F59E0B] text-slate-950 shadow-md font-black' 
                    : 'bg-[#08482E] text-emerald-100 hover:bg-[#0c5738]'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          {/* Tablet (768px-1199px): Active Role Badge + Role Portal Dropdown */}
          <div className="hidden md:flex xl:hidden items-center gap-2 relative">
            <span className="text-emerald-100/70 text-[11px] font-medium">{t.activeMode}:</span>
            <span className="bg-[#F59E0B] text-slate-950 px-2.5 py-0.5 rounded-full text-[10px] font-black">
              {activeRoleObj.label}
            </span>
            <button
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className="bg-[#08482E] hover:bg-[#0c5738] text-white px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 border border-[#4CAF50]/30"
            >
              <span>{t.rolePortal}</span>
              <ChevronDown size={12} className={`transition-transform ${isRoleDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isRoleDropdownOpen && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-[#08482E] border border-[#0B5D3B] rounded-xl shadow-2xl py-1 z-50 animate-in fade-in zoom-in-95 duration-150">
                {roles.map(r => (
                  <button
                    key={r.id}
                    onClick={() => {
                      setRole(r.id as any);
                      navigate(r.path);
                      setIsRoleDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs font-bold transition-colors flex items-center justify-between ${
                      role === r.id ? 'bg-[#0B5D3B] text-white font-black' : 'text-emerald-100 hover:bg-[#0c5738]'
                    }`}
                  >
                    <span>{r.label}</span>
                    {role === r.id && <span className="text-[10px] bg-[#F59E0B] text-slate-950 px-1.5 py-0.2 rounded font-black uppercase">Active</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile (<768px): Single Role Portal Menu Dropdown */}
          <div className="flex md:hidden items-center gap-1.5 relative">
            <span className="bg-[#F59E0B] text-slate-950 px-2 py-0.5 rounded-full text-[10px] font-black truncate max-w-[90px]">
              {activeRoleObj.label}
            </span>
            <button
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className="bg-[#08482E] hover:bg-[#0c5738] text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1 border border-[#4CAF50]/30 min-h-[32px]"
              aria-label="Role Portal Menu"
            >
              <Menu size={13} />
              <span>{t.rolePortal}</span>
              <ChevronDown size={11} className={`transition-transform ${isRoleDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isRoleDropdownOpen && (
              <div className="absolute right-0 top-full mt-1 w-52 bg-[#08482E] border border-[#0B5D3B] rounded-2xl shadow-2xl py-1 z-50 animate-in fade-in duration-200 max-h-80 overflow-y-auto">
                <div className="px-3 py-1 text-[10px] font-bold text-emerald-200/80 border-b border-[#0B5D3B] uppercase tracking-wider">
                  Select Role Portal
                </div>
                {roles.map(r => (
                  <button
                    key={r.id}
                    onClick={() => {
                      setRole(r.id as any);
                      navigate(r.path);
                      setIsRoleDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs font-extrabold transition-colors flex items-center justify-between min-h-[44px] ${
                      role === r.id ? 'bg-[#0B5D3B] text-white font-black' : 'text-emerald-100 hover:bg-[#0c5738]'
                    }`}
                  >
                    <span>{r.label}</span>
                    {role === r.id && <span className="text-[9px] bg-[#F59E0B] text-slate-950 px-1.5 py-0.5 rounded font-black">Active</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Main Navigation Header */}
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-2.5 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 md:h-16">
          
          {/* Mobile Layout First Row & Desktop Logo */}
          <div className="flex items-center justify-between w-full md:w-auto">
            {/* Logo & Brand */}
            <Link to="/logo-showcase" className="flex items-center gap-2 group py-1" title="View Gramin Logo Brand Assets">
              <GraminLogo variant="horizontal" height={44} />
            </Link>

            {/* Mobile Header Row 1 Actions: Notifications | Profile / Login */}
            <div className="flex items-center gap-1.5 md:hidden">
              <Link to="/search" className="p-2 text-slate-600 hover:bg-[#F6FBF5] rounded-xl transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center" title={t.searchPlaceholder}>
                <Search size={18} />
              </Link>

              <Link to="/notifications" className="p-2 text-slate-600 hover:bg-[#F6FBF5] rounded-xl transition-colors relative min-h-[40px] min-w-[40px] flex items-center justify-center" title={t.notificationsTitle}>
                <Bell size={18} />
                {unreadNotifs > 0 && (
                  <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-red-600 text-white text-[9px] font-black rounded-full flex items-center justify-center shadow-md animate-pulse">
                    {unreadNotifs}
                  </span>
                )}
              </Link>

              {isAuthenticated ? (
                <div className="flex items-center gap-1">
                  <Link to="/profile" className="p-1 bg-[#EBF6EC] rounded-xl transition-colors border border-[#DCEFD9] flex items-center justify-center min-h-[40px]">
                    <div className="w-7 h-7 bg-[#0B5D3B] text-white rounded-lg flex items-center justify-center font-extrabold text-[11px]">
                      {getUserInitials(user?.name)}
                    </div>
                  </Link>
                  <button onClick={logout} className="p-2 text-slate-400 hover:text-red-600 rounded-xl min-h-[40px] min-w-[40px] flex items-center justify-center" title={t.logout}>
                    <LogOut size={16} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="bg-[#0B5D3B] hover:bg-[#08482E] text-white px-2.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1 shadow-sm min-h-[40px]"
                >
                  <LogIn size={14} />
                  <span>{t.login}</span>
                </button>
              )}
            </div>
          </div>

          {/* Desktop & Mobile Row 2 Controls: Status Badges, Language, Location */}
          <div className="flex items-center justify-between md:justify-end gap-1.5 md:gap-3 w-full md:w-auto pt-1 md:pt-0 border-t md:border-t-0 border-[#DCEFD9]">
            
            {/* Status Badges: Internet, GPS, Weather */}
            <div className="hidden lg:flex items-center gap-1.5 text-[11px] font-bold">
              <div className={`px-2 py-0.5 rounded-full flex items-center gap-1 border ${
                isOnline ? 'bg-[#EBF6EC] text-[#0B5D3B] border-[#DCEFD9]' : 'bg-red-50 text-red-800 border-red-200'
              }`}>
                {isOnline ? <Wifi size={12} className="text-[#0B5D3B]" /> : <WifiOff size={12} className="text-red-600" />}
                <span>{isOnline ? t.online : t.offline}</span>
              </div>

              <div className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-900 border border-blue-200 flex items-center gap-1">
                <Navigation size={12} className="text-blue-600" />
                <span>
                  {gpsStatus === 'calibrated' 
                    ? `${t.gpsActive} ${gpsAccuracy ? `(±${gpsAccuracy}m)` : ''}`
                    : gpsStatus === 'locating' ? t.gpsLocating : 'GPS Manual'}
                </span>
              </div>

              <div className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 flex items-center gap-1">
                <Sun size={12} className="text-amber-600" />
                <span>30°C</span>
              </div>
            </div>

            {/* Language & Audio Sound Controls */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => {
                  const nextMuted = !soundMuted;
                  setSoundMuted(nextMuted);
                  if (!nextMuted) {
                    import('./utils/audio').then(m => m.soundFx.playClick());
                  }
                }}
                className={`p-1.5 rounded-xl border text-xs flex items-center justify-center transition-colors ${
                  soundMuted ? 'bg-red-50 text-red-600 border-red-200' : 'bg-[#EBF6EC] text-[#0B5D3B] border-[#DCEFD9]'
                }`}
                title={soundMuted ? "Enable UI Sound Effects" : "Mute UI Sound Effects"}
              >
                {soundMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              </button>

              <div className="bg-[#F6FBF5] p-0.5 sm:p-1 rounded-xl border border-[#DCEFD9] text-xs font-bold flex gap-0.5 shrink-0">
                <button 
                  onClick={() => setLanguage('kn')}
                  className={`px-1.5 sm:px-2 py-0.5 rounded-lg text-[10px] sm:text-[11px] ${language === 'kn' ? 'bg-[#0B5D3B] text-white font-black' : 'text-slate-600 hover:text-slate-900'}`}
                  title="ಕನ್ನಡ"
                >
                  ಕನ್ನಡ
                </button>
                <button 
                  onClick={() => setLanguage('en')}
                  className={`px-1.5 sm:px-2 py-0.5 rounded-lg text-[10px] sm:text-[11px] ${language === 'en' ? 'bg-[#0B5D3B] text-white font-black' : 'text-slate-600 hover:text-slate-900'}`}
                  title="English"
                >
                  EN
                </button>
                <button 
                  onClick={() => setLanguage('hi')}
                  className={`px-1.5 sm:px-2 py-0.5 rounded-lg text-[10px] sm:text-[11px] ${language === 'hi' ? 'bg-[#0B5D3B] text-white font-black' : 'text-slate-600 hover:text-slate-900'}`}
                  title="हिंदी"
                >
                  हिंदी
                </button>
              </div>
            </div>

            {/* Location Badge Dropdown Button */}
            <button 
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-1.5 bg-[#EBF6EC] hover:bg-[#DCEFD9] border border-[#DCEFD9] text-[#0B5D3B] px-2.5 sm:px-3.5 py-1.5 rounded-xl md:rounded-2xl transition-colors text-left truncate max-w-[180px] sm:max-w-none"
            >
              <MapPin size={16} className="text-[#0B5D3B] shrink-0" />
              <div className="truncate">
                <p className="text-[11px] sm:text-xs font-extrabold text-[#0B5D3B] flex items-center gap-0.5 truncate">
                  <span className="truncate">{location.gramPanchayat}</span> <ChevronDown size={12} className="shrink-0" />
                </p>
                <p className="text-[9px] sm:text-[10px] text-slate-600 font-semibold truncate">
                  {location.village}, {location.district}
                </p>
              </div>
            </button>

            {/* Desktop Actions: Search, Notifications, Profile */}
            <div className="hidden md:flex items-center gap-1.5">
              <Link to="/search" className="p-2 text-slate-600 hover:text-[#0B5D3B] hover:bg-[#F6FBF5] rounded-2xl transition-colors" title={t.searchPlaceholder}>
                <Search size={19} />
              </Link>

              <Link to="/notifications" className="p-2 text-slate-600 hover:text-[#0B5D3B] hover:bg-[#F6FBF5] rounded-2xl transition-colors relative" title={t.notificationsTitle}>
                <Bell size={19} />
                {unreadNotifs > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-600 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center shadow-md animate-pulse">
                    {unreadNotifs}
                  </span>
                )}
              </Link>

              {isAuthenticated ? (
                <div className="flex items-center gap-1">
                  <Link to="/profile" className="p-1 bg-[#EBF6EC] hover:bg-[#DCEFD9] rounded-2xl transition-colors border border-[#DCEFD9] flex items-center gap-2 pr-3">
                    <div className="w-7 h-7 bg-[#0B5D3B] text-white rounded-xl flex items-center justify-center font-extrabold text-xs shadow-sm">
                      {getUserInitials(user?.name)}
                    </div>
                    <span className="text-xs font-extrabold text-[#0B5D3B]">{user?.name?.split(' ')[0]}</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                    title={t.logout}
                  >
                    <LogOut size={17} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="bg-[#0B5D3B] hover:bg-[#08482E] text-white px-3 py-2 rounded-2xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <LogIn size={15} />
                  <span>{t.login}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content View */}
      <main className="flex-1 overflow-y-auto pb-24">
        <Routes>
          <Route path="/" element={<CitizenHome />} />
          <Route path="/report" element={<ReportIssue />} />
          <Route path="/village-info" element={<VillageInfoPage />} />
          <Route path="/map" element={<VillageInfoPage />} />
          <Route path="/issues" element={<MyIssues />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/complaint/:id" element={<ComplaintDetails />} />
          <Route path="/track" element={<ComplaintTrackingPage />} />
          <Route path="/track/:id" element={<ComplaintTrackingPage />} />
          <Route path="/announcements" element={<AnnouncementsPage />} />
          <Route path="/emergency" element={<EmergencyContactsPage />} />
          <Route path="/schemes" element={<SchemesPage />} />
          <Route path="/water" element={<CategoryPage title="Water Supply" />} />
          <Route path="/roads" element={<CategoryPage title="Roads & Potholes" />} />
          <Route path="/lights" element={<CategoryPage title="Street Lights" />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/logo-showcase" element={<LogoShowcase />} />

          {/* Governance Dashboards */}
          <Route path="/gp-dashboard" element={<GPDashboard />} />
          <Route path="/field-worker" element={<FieldWorkerPortal />} />
          <Route path="/taluk-dashboard" element={<TalukDashboard />} />
          <Route path="/district-dashboard" element={<DistrictDashboard />} />
          <Route path="/state-dashboard" element={<StateDashboard />} />
        </Routes>
      </main>

      {/* Site Footer Credit Bar */}
      <footer className="bg-[#1B5E20] text-emerald-100 py-3.5 px-4 text-center text-xs font-medium border-t border-[#2E7D32] mb-16 md:mb-20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-black text-white tracking-wide">GRAMIN SMART GP</span>
            <span className="text-emerald-400">•</span>
            <span className="text-emerald-200/90 font-medium">AI Smart Village Platform</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300">
            <span>Developed by <strong className="text-white font-black underline decoration-[#4CAF50] underline-offset-2">Darshan</strong></span>
          </div>
        </div>
      </footer>

      {/* Bottom Floating Mobile Navigation */}
      <div className="h-16 md:h-20 bg-white/95 backdrop-blur-md border-t border-[#DCEFD9] px-2 sm:px-6 flex items-center justify-around shrink-0 fixed bottom-0 left-0 right-0 z-40 shadow-lg w-full max-w-full">
        <nav className="flex items-center justify-around w-full max-w-md md:max-w-2xl mx-auto px-1">
          <NavItem to="/" icon={House} label={t.navHome} />
          <NavItem to="/report" icon={FileText} label={t.navReport} />
          <NavItem to="/village-info" icon={Info} label={t.navVillageInfo} />
          <NavItem to="/issues" icon={FileText} label={t.navMyIssues} />
          <NavItem to="/profile" icon={UserCircle} label={t.navProfile} />
        </nav>
      </div>

      {/* Floating Action Button (Quick Report) */}
      <Link 
        to="/report" 
        className="fixed bottom-24 right-28 bg-[#0B5D3B] hover:bg-[#08482E] text-white p-4 rounded-full shadow-xl hover:scale-105 transition-all z-[997] hidden sm:flex items-center gap-2 font-bold text-sm border border-[#4CAF50]/40"
        title="Report New Issue"
      >
        <Plus size={22} />
        <span>Report Issue</span>
      </Link>

      {/* Gramin Agent AI Floating Assistant */}
      <GraminAgent />

      {/* Location Selector Modal */}
      <LocationSelectorModal 
        isOpen={isLocationModalOpen} 
        onClose={() => setIsLocationModalOpen(false)} 
      />

      {/* Auth Modal (Single Sign-On) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <GraminProvider>
        <MainLayout />
      </GraminProvider>
    </Router>
  );
}

