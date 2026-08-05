import React from 'react';
import { GraminLogo } from '../../components/GraminLogo';
import { Download, CheckCircle, Sparkles, Layers, ShieldCheck, Image, FileCode } from 'lucide-react';

export default function LogoShowcase() {
  const logoAssets = [
    { title: "1. Header Logo (Horizontal)", file: "gramin-header-logo.svg", pngFile: "gramin-header-logo.png", variant: "horizontal" as const, desc: "Primary logo for website navigation header bar (40px-60px height)." },
    { title: "2. Compact Header Logo", file: "gramin-header-logo-compact.svg", pngFile: "gramin-header-logo-compact.png", variant: "compact" as const, desc: "Single-line compact variant ideal for tight headers or mobile bars." },
    { title: "3. Icon Only (Favicon & App Badge)", file: "gramin-icon.svg", pngFile: "gramin-icon.png", variant: "icon" as const, desc: "Standalone circular vector icon containing village, WiFi, sun, fields, & sprout." },
    { title: "4. White Version (For Dark Headers)", file: "gramin-header-logo-white.svg", pngFile: "gramin-header-logo-white.png", variant: "white" as const, desc: "Inverted white & mint green vectors tailored for dark navigation bars." },
    { title: "5. Dark Version (For Light Headers)", file: "gramin-header-logo-dark.svg", pngFile: "gramin-header-logo-dark.png", variant: "dark" as const, desc: "Deep dark green (#1B5E20) and leaf green (#2E7D32) vectors for light headers." }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0B5D3B] via-[#08482E] to-[#1B5E20] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#4CAF50]/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 opacity-10 pointer-events-none">
          <GraminLogo variant="icon" height={300} />
        </div>
        
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#F59E0B] text-slate-950 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
            <Sparkles size={14} /> Brand Identity Redesign Complete
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
            Gramin Smart GP — Official Brand Assets
          </h1>
          <p className="text-emerald-100/90 text-sm sm:text-base max-w-2xl font-medium">
            Redesigned horizontal header logo suite, minimalist vector icon, high-readability navbar variants, crisp scalable SVG + transparent PNGs.
          </p>
        </div>
      </div>

      {/* Real-World Website Navbar Live Preview */}
      <div className="space-y-4">
        <h2 className="text-xl font-black text-[#1B5E20] flex items-center gap-2">
          <ShieldCheck className="text-[#2E7D32]" size={22} />
          Navbar Live Preview (40px, 50px, 60px test)
        </h2>

        {/* Light Header Navbar Preview */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Light Header Navbar (Standard Website Mode)</div>
          <div className="flex items-center justify-between bg-[#F6FBF5] p-3 rounded-xl border border-[#DCEFD9]">
            <GraminLogo variant="horizontal" height={44} />
            <div className="flex items-center gap-4 text-xs font-bold text-[#1B5E20]">
              <span className="bg-[#EBF6EC] px-3 py-1.5 rounded-full border border-[#DCEFD9]">Home</span>
              <span className="hover:text-emerald-700">Services</span>
              <span className="hover:text-emerald-700">Grievances</span>
              <span className="bg-[#1B5E20] text-white px-3.5 py-1.5 rounded-xl shadow-sm">Login</span>
            </div>
          </div>
        </div>

        {/* Dark Header Navbar Preview */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-sm space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Dark Header Navbar (Dark Mode / High-Contrast Gov Portal)</div>
          <div className="flex items-center justify-between bg-[#08482E] p-3 rounded-xl border border-[#0B5D3B]">
            <GraminLogo variant="white" height={44} />
            <div className="flex items-center gap-4 text-xs font-bold text-white">
              <span className="bg-[#0B5D3B] px-3 py-1.5 rounded-full border border-emerald-500/30">Home</span>
              <span className="text-emerald-200 hover:text-white">Services</span>
              <span className="text-emerald-200 hover:text-white">Grievances</span>
              <span className="bg-[#F59E0B] text-slate-950 font-black px-3.5 py-1.5 rounded-xl shadow-sm">Login</span>
            </div>
          </div>
        </div>
      </div>

      {/* Asset Deliverable Grid (All 6 outputs) */}
      <div className="space-y-4">
        <h2 className="text-xl font-black text-[#1B5E20] flex items-center gap-2">
          <Layers className="text-[#2E7D32]" size={22} />
          Complete Deliverable Outputs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {logoAssets.map((asset, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className={`p-6 flex items-center justify-center min-h-[160px] ${asset.variant === 'white' ? 'bg-[#08482E]' : 'bg-[#F9FBF8]'}`}>
                {asset.variant === 'icon' ? (
                  <div className="flex items-center gap-6">
                    <GraminLogo variant="icon" height={80} />
                    <GraminLogo variant="icon" height={48} />
                    <GraminLogo variant="icon" height={32} />
                  </div>
                ) : (
                  <GraminLogo variant={asset.variant} height={52} />
                )}
              </div>
              <div className="p-5 border-t border-slate-100 space-y-3">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">{asset.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{asset.desc}</p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                  <a
                    href={`/assets/logo/${asset.file}`}
                    download
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#EBF6EC] hover:bg-[#d8edd9] text-[#1B5E20] font-extrabold text-xs py-2 px-3 rounded-xl transition-colors border border-[#DCEFD9]"
                  >
                    <FileCode size={14} /> Download SVG
                  </a>
                  <a
                    href={`/assets/logo/${asset.pngFile}`}
                    download
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#1B5E20] hover:bg-[#08482E] text-white font-extrabold text-xs py-2 px-3 rounded-xl transition-colors shadow-sm"
                  >
                    <Image size={14} /> Download PNG
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Specifications & Guidelines Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-lg font-black text-[#1B5E20]">Design System & Technical Specifications</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-medium text-slate-700">
          <div className="p-4 rounded-2xl bg-[#F6FBF5] border border-[#DCEFD9]">
            <div className="font-bold text-[#1B5E20] mb-1">Dark Green Primary</div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#1B5E20] border border-slate-300"></div>
              <code>#1B5E20</code>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#F6FBF5] border border-[#DCEFD9]">
            <div className="font-bold text-[#2E7D32] mb-1">Leaf Green Secondary</div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#2E7D32] border border-slate-300"></div>
              <code>#2E7D32</code>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#F6FBF5] border border-[#DCEFD9]">
            <div className="font-bold text-[#4CAF50] mb-1">Light Green Accent</div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#4CAF50] border border-slate-300"></div>
              <code>#4CAF50</code>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#F6FBF5] border border-[#DCEFD9]">
            <div className="font-bold text-[#F59E0B] mb-1">Sun Gold Highlight</div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#F59E0B] border border-slate-300"></div>
              <code>#F59E0B</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
