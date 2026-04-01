import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Area,
  AreaChart,
  Brush,
} from 'recharts';
import { motion } from 'framer-motion';

const CustomTooltip = ({ active, payload, label, yAxisLabel }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-2xl p-4 shadow-2xl border-white/10 backdrop-blur-xl">
        <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 border-b border-white/5 pb-1">{label}</p>
        <div className="space-y-1.5">
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: entry.color }} />
              <p className="text-xs font-serif text-white">
                <span className="opacity-60">{entry.name}:</span> {entry.value}{yAxisLabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

function ChartContent({ type, data, series, yAxisLabel }) {
  const commonProps = {
    data,
    margin: { top: 20, right: 20, left: 0, bottom: 0 },
  };

  if (type === 'bar') {
    return (
      <BarChart {...commonProps}>
        <defs>
          {series.map((item) => (
            <linearGradient key={`grad-${item.key}`} id={`grad-${item.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={item.color} stopOpacity={0.8}/>
              <stop offset="95%" stopColor={item.color} stopOpacity={0.2}/>
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
        <XAxis 
          dataKey="label" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} 
          dy={10}
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} 
          width={30} 
        />
        <Tooltip content={<CustomTooltip yAxisLabel={yAxisLabel} />} />
        <Legend 
          verticalAlign="top" 
          align="right" 
          iconType="circle" 
          wrapperStyle={{ paddingBottom: '20px', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }} 
        />
        {series.map((item) => (
          <Bar 
            key={item.key} 
            dataKey={item.key} 
            name={item.name} 
            fill={`url(#grad-${item.key})`} 
            radius={[6, 6, 0, 0]} 
            barSize={12}
          />
        ))}
        <Brush 
          dataKey="label" 
          height={20} 
          stroke="#00f2ff" 
          fill="rgba(0, 0, 0, 0.2)" 
          travellerWidth={10}
        />
      </BarChart>
    );
  }

  return (
    <AreaChart {...commonProps}>
      <defs>
        {series.map((item) => (
          <linearGradient key={`grad-area-${item.key}`} id={`grad-area-${item.key}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={item.color} stopOpacity={0.3}/>
            <stop offset="95%" stopColor={item.color} stopOpacity={0}/>
          </linearGradient>
        ))}
      </defs>
      <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
      <XAxis 
        dataKey="label" 
        axisLine={false} 
        tickLine={false} 
        tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} 
        dy={10}
      />
      <YAxis 
        axisLine={false} 
        tickLine={false} 
        tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} 
        width={30} 
      />
      <Tooltip content={<CustomTooltip yAxisLabel={yAxisLabel} />} />
      <Legend 
        verticalAlign="top" 
        align="right" 
        iconType="circle" 
        wrapperStyle={{ paddingBottom: '20px', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }} 
      />
      {series.map((item) => (
        <Area
          key={item.key}
          type="monotone"
          dataKey={item.key}
          name={item.name}
          stroke={item.color}
          strokeWidth={3}
          fill={`url(#grad-area-${item.key})`}
          activeDot={{ r: 6, fill: item.color, stroke: '#fff', strokeWidth: 2 }}
        />
      ))}
      <Brush 
        dataKey="label" 
        height={20} 
        stroke="#00f2ff" 
        fill="rgba(0, 0, 0, 0.2)" 
        travellerWidth={10}
      />
    </AreaChart>
  );
}

export default function ChartPanel({ title, subtitle, data, series, type = 'line', yAxisLabel = '', points = 24 }) {
  return (
    <motion.section 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass overflow-hidden rounded-[2.5rem] p-6 sm:p-8 border border-white/5"
    >
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="h-1 w-1 rounded-full bg-cyan-500 shadow-[0_0_8px_#00f2ff]" />
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-500/80">Celestial Telemetry</p>
          </div>
          <h3 className="font-serif text-2xl font-bold text-white tracking-tight leading-none">{title}</h3>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">{subtitle} {yAxisLabel ? `(${yAxisLabel})` : ''}</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 font-mono text-[9px] font-bold text-slate-400 uppercase tracking-widest">
          <div className="h-1 w-4 bg-cyan-500/30 rounded-full overflow-hidden">
            <div className="h-full bg-cyan-500 w-1/2 animate-pulse" />
          </div>
          Interactive Feed
        </div>
      </div>
      
      <div className="w-full pb-4">
        <div className="h-[260px] w-full sm:h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <ChartContent type={type} data={data} series={series} yAxisLabel={yAxisLabel} />
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-4 pt-6 border-t border-white/5">
        <div className="flex -space-x-2">
          {[1,2,3].map(i => (
            <div key={i} className="h-6 w-6 rounded-full border-2 border-[#1b1f2c] bg-slate-800 flex items-center justify-center">
              <div className="h-1 w-1 rounded-full bg-slate-500" />
            </div>
          ))}
        </div>
        <p className="font-mono text-[9px] uppercase tracking-widest text-slate-600">Cross-referenced historical aggregates</p>
      </div>
    </motion.section>
  );
}
