import { motion } from 'framer-motion';

export default function MetricCard({ icon: Icon, title, value, unit, note, trend, tone = 'neutral' }) {
  const tones = {
    warm: 'text-amber-400 group-hover:shadow-[0_0_20px_rgba(251,191,36,0.15)] bg-amber-400/5 border-amber-400/10',
    cool: 'text-cyan-400 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] bg-cyan-400/5 border-cyan-400/10',
    info: 'text-indigo-400 group-hover:shadow-[0_0_20px_rgba(129,140,248,0.15)] bg-indigo-400/5 border-indigo-400/10',
    neutral: 'text-slate-400 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.08)] bg-white/5 border-white/10',
  };

  const accentColor = {
    warm: 'text-amber-400',
    cool: 'text-cyan-400',
    info: 'text-indigo-400',
    neutral: 'text-slate-300',
  };

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      className={`glass group flex flex-col justify-between p-6 rounded-[2rem] transition-all duration-300 ${tones[tone]}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] opacity-60">Observatory Feed</p>
          <h3 className="font-serif text-lg font-semibold text-white tracking-tight leading-tight">{title}</h3>
        </div>
        <div className={`p-2.5 rounded-2xl bg-white/5 backdrop-blur-md transition-colors group-hover:bg-white/10 ${accentColor[tone]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-8 flex items-baseline gap-2">
        <span className="font-serif text-3xl font-bold text-white tracking-tighter">
          {value}
        </span>
        {unit && (
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest opacity-40">
            {unit}
          </span>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between">
        {note ? (
          <p className="font-mono text-[9px] uppercase tracking-wider text-slate-500">{note}</p>
        ) : (
          <div className="h-[2px] w-12 bg-white/5" />
        )}
        
        {trend && (
          <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
            trend === 'up' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
          }`}>
            <div className={`h-1 w-1 rounded-full ${trend === 'up' ? 'bg-emerald-400' : 'bg-rose-400'}`} />
            {trend === 'up' ? 'Increase' : 'Nominal'}
          </div>
        )}
      </div>
    </motion.div>
  );
}
