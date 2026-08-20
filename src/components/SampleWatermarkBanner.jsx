import React from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';

export const SampleWatermarkBanner = () => {
  return (
    <div className="w-full bg-[#0A0A0A] dark:bg-[#111111] text-[#E5E5E5] py-2 px-4 border-b border-white/10 select-none z-40 relative font-mono text-[10px] sm:text-[11px] tracking-wider">
      <div className="max-w-editorial mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5">
        
        {/* Left: Watermark Notice */}
        <div className="flex items-center gap-2 uppercase">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block shrink-0" />
          <span className="font-bold text-white tracking-widest">KANLOOK FASHION</span>
          <span className="text-white/30 hidden sm:inline">•</span>
          <span className="text-white/70 hidden sm:inline">SAMPLE PREVIEW</span>
          <span className="text-white/30">•</span>
          <span className="text-emerald-400 font-extrabold tracking-widest">POWERED BY AXION SOLUTIONS</span>
        </div>

        {/* Right: Direct WhatsApp Order Link */}
        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/94772793749?text=Hello%20KanLook%20Fashion%2C%20I%20would%20like%20to%20place%20an%20order"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-400 text-[10px] font-bold tracking-wider uppercase transition-all"
          >
            <MessageCircle className="w-3 h-3 fill-current" />
            <span>Hotline: +94 77 279 3749</span>
          </a>
        </div>

      </div>
    </div>
  );
};
