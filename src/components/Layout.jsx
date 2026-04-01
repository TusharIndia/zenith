import {
  CalendarDays,
  ChevronLeft,
  Compass,
  Home,
  Menu,
  Search,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import LocationSearch from './LocationSearch';

function getGpsBadge(permissionState, location) {
  if (permissionState === 'granted' && location?.label === 'Detected GPS Location') {
    return { label: 'Active Status', variant: 'ok' };
  }

  if (permissionState === 'denied') {
    return { label: 'Connection Denied', variant: 'bad' };
  }

  return { label: 'Scanning Atmos', variant: 'neutral' };
}

export default function Layout({
  children,
  location,
  locationError,
  permissionState,
  onRetryLocation,
  onLocationSelect,
  isGpsLoading,
}) {
  const gps = getGpsBadge(permissionState, location);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navClass = ({ isActive }) =>
    [
      'flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all duration-300',
      isActive
        ? 'bg-cyan-500/20 text-cyan-400 shadow-[0_0_15px_rgba(0,242,255,0.15)] border border-cyan-500/30'
        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200',
    ].join(' ');

  return (
    <div className="mx-auto grid min-h-screen w-full max-w-[1600px] grid-cols-1 gap-6 p-4 lg:grid-cols-[280px_minmax(0,1fr)] lg:p-6 selection:bg-cyan-500/30">
      {/* Mobile Header */}
      <div className="glass flex items-center justify-between rounded-3xl p-4 lg:hidden">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-500/80">Zenith Observatory</p>
          <p className="mt-1 font-serif text-lg font-semibold text-white truncate max-w-[200px]">{location?.label ?? 'Acquiring...'}</p>
        </div>
        <button type="button" className="btn-zenith-glass" onClick={() => setMobileNavOpen((v) => !v)}>
          <Menu className="h-4 w-4" />
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileNavOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass rounded-3xl p-4 overflow-hidden lg:hidden"
          >
            <nav className="space-y-2">
              <NavLink to="/" end className={navClass} onClick={() => setMobileNavOpen(false)}>
                <Home className="h-4 w-4" />
                Live Dashboard
              </NavLink>
              <NavLink to="/historical" className={navClass} onClick={() => setMobileNavOpen(false)}>
                <CalendarDays className="h-4 w-4" />
                Historical Insights
              </NavLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside
        className={[
          'glass sticky top-6 hidden h-[calc(100vh-48px)] flex-col rounded-[2.5rem] p-4 lg:flex transition-all duration-500',
          collapsed ? 'w-24' : 'w-72',
        ].join(' ')}
      >
        <div className="mb-6 flex items-center justify-between px-2">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-500/80">Active Node</span>
            </div>
          )}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl text-slate-400 transition-all hover:bg-white/10 hover:text-white"
            onClick={() => setCollapsed((v) => !v)}
          >
            {collapsed ? <Menu className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </button>
        </div>

        <div className="mb-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-cyan-950/40 via-slate-900/40 to-indigo-950/40 p-5 border border-white/5">
          {!collapsed ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-white">Zenith</h1>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-400/70">Atmospheric Observatory</p>
            </motion.div>
          ) : (
            <div className="flex justify-center">
              <span className="font-serif text-2xl font-bold text-white">Z</span>
            </div>
          )}
        </div>

        <nav className="space-y-2 px-1">
          <NavLink to="/" end className={navClass}>
            <Home className="h-4 w-4" />
            {!collapsed && 'Live Dashboard'}
          </NavLink>
          <NavLink to="/historical" className={navClass}>
            <CalendarDays className="h-4 w-4" />
            {!collapsed && 'Historical Insights'}
          </NavLink>
        </nav>

        {!collapsed && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 space-y-4 rounded-3xl border border-white/5 bg-white/5 p-5 backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">Location Feed</p>
              <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                gps.variant === 'ok' ? 'bg-emerald-500/10 text-emerald-400' : 
                gps.variant === 'bad' ? 'bg-rose-500/10 text-rose-400' : 'bg-amber-500/10 text-amber-400'
              }`}>
                <div className={`h-1 w-1 rounded-full ${
                  gps.variant === 'ok' ? 'bg-emerald-400' : 
                  gps.variant === 'bad' ? 'bg-rose-400' : 'bg-amber-400'
                }`} />
                {gps.label}
              </div>
            </div>
            <p className="font-serif text-lg text-white leading-tight">{location?.label ?? 'Acquiring coordinates...'}</p>
            <button type="button" className="btn-zenith-glass w-full justify-center group" onClick={onRetryLocation}>
              <Compass className="h-4 w-4 transition-transform group-hover:rotate-180 duration-500" />
              Recalibrate GPS
            </button>
            {locationError && <p className="text-[10px] text-rose-400/80 text-center">{locationError}</p>}
          </motion.div>
        )}

        <div className="mt-auto pt-6 flex justify-center border-t border-white/5">
          <Link to="https://open-meteo.com/" target="_blank" rel="noreferrer" className="font-mono text-[9px] uppercase tracking-widest text-slate-500 hover:text-cyan-400 transition-colors">
            Telemetry via Open-Meteo
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <section className="min-w-0 space-y-6">
        <header className="glass relative z-40 overflow-visible rounded-[2.5rem] p-6 sm:p-8">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-[1px] w-8 bg-cyan-500/50" />
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-500/90">Atmospheric Data Stream</p>
              </div>
              <h2 className="font-serif text-3xl font-bold text-white sm:text-5xl tracking-tight leading-none">
                {location?.label ?? 'Scanning for Observatory Location...'}
              </h2>
              <p className="mt-4 font-mono text-xs text-slate-400 flex items-center gap-2">
                {location ? (
                  <>
                    <Search className="h-3 w-3 text-cyan-500/60" />
                    COORDINATES: {location.latitude.toFixed(4)}°N, {location.longitude.toFixed(4)}°E
                  </>
                ) : 'Awaiting sensor authorization and GPS lock...'}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="flex-1 max-w-md">
              <LocationSearch onSelect={onLocationSelect} />
            </div>
            <div className="hidden md:flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/5 border border-white/5 font-mono text-[10px] text-slate-500 uppercase tracking-widest">
              {isGpsLoading ? (
                <span className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                  Satellite Link Pending
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Quantum Signal Locked
                </span>
              )}
            </div>
          </div>
        </header>

        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 min-w-0"
        >
          {children}
        </motion.main>
      </section>
    </div>
  );
}
