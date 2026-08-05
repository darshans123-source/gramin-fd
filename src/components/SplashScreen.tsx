import React, { useEffect, useState } from 'react';
import GraminLogo from './GraminLogo';
import { soundFx } from '../utils/audio';
import { Sparkles, Volume2, VolumeX, ArrowRight } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
  autoStart?: boolean;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete, autoStart = true }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<1 | 2 | 3>(1);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    soundFx.playStartupChime();

    const durationMs = 6000;
    const intervalMs = 30;
    const totalSteps = durationMs / intervalMs;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const currentPct = Math.min(100, Math.round((step / totalSteps) * 100));
      setProgress(currentPct);

      if (step >= totalSteps * (2 / 6) && step < totalSteps * (4 / 6)) {
        setPhase(2);
      } else if (step >= totalSteps * (4 / 6)) {
        setPhase(3);
      }

      if (step >= totalSteps) {
        clearInterval(timer);
        setIsFadingOut(true);
        setTimeout(() => {
          onComplete();
        }, 700);
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [onComplete]);

  const handleSkip = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      onComplete();
    }, 300);
  };

  const toggleSound = () => {
    setIsMuted(!isMuted);
    soundFx.setMuted(!isMuted);
  };

  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F5F9F5] to-[#EBF6EC] font-sans transition-opacity duration-700 selection:bg-emerald-200 ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Top Bar: Brand Pill & Controls */}
      <div className="w-full max-w-7xl px-4 sm:px-8 pt-6 flex items-center justify-between z-30">
        <div className="flex items-center gap-2.5 bg-white/80 backdrop-blur-xl px-4 py-2 rounded-full border border-[#DCEFD9] shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-[#4CAF50] animate-pulse" />
          <span className="text-xs font-black text-[#1B5E20] tracking-wider uppercase">
            GRAMIN SMART GP
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleSound}
            className="p-2.5 rounded-full bg-white/80 hover:bg-white text-[#1B5E20] border border-[#DCEFD9] shadow-sm hover:scale-105 transition-all text-xs font-bold flex items-center justify-center"
            title={isMuted ? "Unmute Sound" : "Mute Sound"}
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <button
            onClick={handleSkip}
            className="px-4 py-2 rounded-full bg-[#1B5E20] hover:bg-[#08482E] text-white shadow-md hover:shadow-lg transition-all text-xs font-extrabold flex items-center gap-2 border border-[#4CAF50]/40 group"
          >
            <span>Skip Intro</span>
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Parallax Vector Landscape & Light Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Soft Ambient Light Aura */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gradient-radial from-[#81C784]/20 via-[#4CAF50]/10 to-transparent blur-3xl" />

        {/* Floating Light Ambient Particles */}
        <div className="absolute inset-0 opacity-40">
          {[
            { left: '10%', top: '20%', size: 'w-2 h-2', delay: '0s' },
            { left: '85%', top: '15%', size: 'w-3 h-3', delay: '1s' },
            { left: '20%', top: '70%', size: 'w-2 h-2', delay: '2s' },
            { left: '75%', top: '75%', size: 'w-3 h-3', delay: '1.5s' }
          ].map((pt, idx) => (
            <div
              key={idx}
              className={`absolute ${pt.size} rounded-full bg-[#81C784] blur-xs animate-pulse`}
              style={{ left: pt.left, top: pt.top, animationDelay: pt.delay }}
            />
          ))}
        </div>

        {/* Flying Birds in V-Formation */}
        <div className="absolute top-16 right-[-10%] opacity-50 animate-[flyBirds_20s_linear_infinite]">
          <svg width="120" height="30" viewBox="0 0 100 30" fill="none" stroke="#1B5E20" strokeWidth="2" strokeLinecap="round">
            <path d="M 0 10 Q 10 0 20 10 Q 30 0 40 10" />
            <path d="M 30 18 Q 40 8 50 18 Q 60 8 70 18" />
            <path d="M 60 8 Q 70 -2 80 8 Q 90 -2 100 8" />
          </svg>
        </div>

        {/* Minimal Rolling Hills & Village Silhouette */}
        <div className="absolute bottom-0 inset-x-0 h-44 opacity-80">
          <svg viewBox="0 0 1200 240" className="w-full h-full" preserveAspectRatio="none">
            <path d="M 0 160 Q 300 80, 600 150 T 1200 120 L 1200 240 L 0 240 Z" fill="#2E7D32" opacity="0.35" />
            <path d="M 0 180 Q 400 130, 800 190 T 1200 170 L 1200 240 L 0 240 Z" fill="#1B5E20" opacity="0.45" />
            <path d="M 520 240 C 540 180, 580 150, 570 120 L 590 120 C 600 150, 570 190, 560 240 Z" fill="#FFFFFF" opacity="0.5" />
          </svg>
        </div>
      </div>

      {/* Main Center Content: Frosted Glass Logo Card & Headlines */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-4 max-w-3xl my-auto">
        
        {/* Frosted Glass Logo Card with Soft Green Glow & Scale Animation */}
        <div
          className={`transition-all duration-1000 ease-out transform ${
            phase >= 1 ? 'scale-100 opacity-100' : 'scale-80 opacity-0'
          }`}
        >
          <div className="relative px-8 py-5 rounded-3xl bg-white/75 backdrop-blur-2xl border border-white/80 shadow-[0_20px_50px_rgba(27,94,32,0.15)] animate-[float_4s_ease-in-out_infinite]">
            <GraminLogo variant="horizontal" height={80} />
          </div>
        </div>

        {/* Main Heading & Subtitle */}
        <div className="mt-8 space-y-3 max-w-2xl">
          {/* Main Heading (Phase 2 & 3) */}
          <div
            className={`transition-all duration-700 delay-300 transform ${
              phase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-snug bg-gradient-to-r from-[#1B5E20] via-[#08482E] to-[#2E7D32] bg-clip-text text-transparent">
              Empowering Villages with AI & Digital Innovation
            </h1>
          </div>

          {/* Subtitle (Phase 3) */}
          <div
            className={`transition-all duration-700 delay-500 transform ${
              phase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <p className="text-xs sm:text-sm font-extrabold text-[#2E7D32] tracking-[0.2em] uppercase flex items-center justify-center gap-2">
              <span>Smart Village</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#4CAF50]" />
              <span>Stronger Future</span>
            </p>
          </div>

          {/* Developer Credit Glass Badge (Phase 3) */}
          <div
            className={`transition-all duration-700 delay-700 pt-3 flex justify-center transform ${
              phase >= 3 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'
            }`}
          >
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-xl px-5 py-1.5 rounded-full border border-[#4CAF50]/30 shadow-md">
              <Sparkles size={14} className="text-[#FFC107] animate-pulse" />
              <span className="text-xs font-extrabold text-slate-700 tracking-wide">
                Developed by <span className="text-[#1B5E20] font-black underline decoration-[#4CAF50] underline-offset-2">Darshan</span>
              </span>
            </div>
          </div>
        </div>

        {/* Circular Progress Loader */}
        <div className="mt-8 flex flex-col items-center gap-2">
          <div className="relative w-14 h-14 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90 transform">
              <defs>
                <linearGradient id="loaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1B5E20" />
                  <stop offset="100%" stopColor="#4CAF50" />
                </linearGradient>
              </defs>
              <circle
                cx="28"
                cy="28"
                r={radius}
                className="text-slate-200/80"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="transparent"
              />
              <circle
                cx="28"
                cy="28"
                r={radius}
                strokeWidth="3.5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                stroke="url(#loaderGrad)"
                fill="transparent"
                className="transition-all duration-75 ease-linear"
              />
            </svg>
            <span className="absolute text-xs font-mono font-black text-[#1B5E20]">
              {progress}%
            </span>
          </div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2E7D32]/80">
            Initializing Platform...
          </span>
        </div>
      </div>

      <div className="h-6 z-20" />

      {/* Embedded 60 FPS Keyframes */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes flyBirds {
          0% { transform: translate(0, 0); }
          100% { transform: translate(-700px, -30px); }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
