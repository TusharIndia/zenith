import dayjs from 'dayjs';
import { Sun, Sunrise, Sunset } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SunCycleTimeline({ sunrise, sunset }) {
  const now = dayjs();
  const rise = dayjs(sunrise);
  const set = dayjs(sunset);

  const totalMinutes = set.diff(rise, 'minute');
  const elapsedMinutes = now.diff(rise, 'minute');
  const progress = Math.min(Math.max(elapsedMinutes / totalMinutes, 0), 1);

  const isDay = now.isAfter(rise) && now.isBefore(set);

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass overflow-hidden rounded-[2.5rem] p-8 border border-white/5 bg-gradient-to-br from-[#1b1f2c] via-[#171b28] to-[#1b1f2c]"
    >
      <div className="mb-10 flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-amber-400/80">Solar Transit</p>
          </div>
          <h3 className="font-serif text-3xl font-bold text-white tracking-tight leading-none">Celestial Cycle</h3>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">
            {isDay ? 'Sun is currently tracking across the meridian' : 'Sun is currently below the local horizon'}
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500 mb-1">Daylight Duration</p>
          <p className="font-serif text-2xl font-bold text-white">
            {Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m
          </p>
        </div>
      </div>

      <div className="relative h-24 w-full px-4">
        {/* The Track */}
        <div className="absolute top-1/2 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        
        {/* The Arc */}
        <svg className="absolute h-full w-full left-0 top-0 overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
          <path 
            d="M 0 40 Q 50 -10 100 40" 
            fill="none" 
            stroke="url(#arcGradient)" 
            strokeWidth="0.5" 
            strokeDasharray="2,2" 
            opacity="0.3"
          />
          <defs>
            <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fb923c" />
              <stop offset="50%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f43f5e" />
            </linearGradient>
          </defs>
        </svg>

        {/* Sunrise Point */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="h-4 w-4 glass rounded-full flex items-center justify-center p-0.5 border-orange-400/30">
            <Sunrise className="h-2.5 w-2.5 text-orange-400" />
          </div>
          <div className="mt-4 text-center">
            <p className="font-mono text-[9px] uppercase tracking-tighter text-slate-500">Sunrise</p>
            <p className="font-serif text-sm font-bold text-white">{rise.format('HH:mm')}</p>
          </div>
        </div>

        {/* Current Position */}
        {isDay && (
          <motion.div 
            className="absolute top-0 flex flex-col items-center -translate-y-4"
            style={{ left: `${progress * 100}%` }}
          >
            <div className="relative">
              <div className="absolute inset-0 h-10 w-10 bg-amber-400/20 rounded-full blur-xl animate-pulse" />
              <div className="relative h-10 w-10 glass rounded-full flex items-center justify-center border-amber-400/40">
                <Sun className="h-5 w-5 text-amber-400 animate-[spin_8s_linear_infinite]" />
              </div>
            </div>
            <div className="mt-8 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
              <p className="font-mono text-[9px] font-bold text-amber-400 uppercase tracking-widest">{now.format('HH:mm')}</p>
            </div>
          </motion.div>
        )}

        {/* Sunset Point */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="h-4 w-4 glass rounded-full flex items-center justify-center p-0.5 border-rose-400/30">
            <Sunset className="h-2.5 w-2.5 text-rose-400" />
          </div>
          <div className="mt-4 text-center">
            <p className="font-mono text-[9px] uppercase tracking-tighter text-slate-500">Sunset</p>
            <p className="font-serif text-sm font-bold text-white">{set.format('HH:mm')}</p>
          </div>
        </div>
      </div>

      <div className="mt-12 flex justify-between px-2 pt-6 border-t border-white/5">
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-orange-400/40" />
            <p className="font-mono text-[8px] uppercase tracking-widest text-slate-500">Ascension Phase</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-rose-400/40" />
            <p className="font-mono text-[8px] uppercase tracking-widest text-slate-500">Descent Vector</p>
          </div>
        </div>
        <p className="font-mono text-[8px] uppercase tracking-widest text-slate-600">Calculated via planetary alignment</p>
      </div>
    </motion.section>
  );
}
