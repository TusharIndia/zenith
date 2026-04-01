import dayjs from 'dayjs';
import { motion } from 'framer-motion';
import {
  CloudSun,
  Droplets,
  Gauge,
  Thermometer,
  Wind,
  Waves,
  Radiation,
  Atom,
  LocateFixed,
  AlertTriangle,
  CircleDashed,
  Cpu,
} from 'lucide-react';
import { useState } from 'react';
import ChartPanel from '../components/ChartPanel';
import LoadingSkeleton from '../components/LoadingSkeleton';
import MetricCard from '../components/MetricCard';
import SunCycleTimeline from '../components/SunCycleTimeline';
import { useWeatherForDate } from '../hooks/useWeatherData';
import { formatDateInput, formatValue } from '../utils/formatters';

function getCondition(snapshot) {
  if (snapshot.precipitation > 1.5) return 'Precipitation Probable';
  if (snapshot.humidity > 78) return 'Atmospheric Saturation';
  if (snapshot.uvIndex > 7) return 'Spectral Radiation High';
  return 'Optical Clarity: Nominal';
}

function getAlerts(snapshot) {
  const alerts = [];
  if (snapshot.uvIndex >= 8) alerts.push('Intense UV spectrum detected. Protection required.');
  if (snapshot.precipitationProbabilityMax >= 70) alerts.push('Hydrological event probable in this cycle.');
  if (snapshot.temperatureMax >= 35) alerts.push('Thermal peak warning: System stress likely.');
  return alerts;
}

export default function CurrentWeatherPage({ location }) {
  const [selectedDate, setSelectedDate] = useState(formatDateInput(new Date()));
  const [temperatureUnit, setTemperatureUnit] = useState('celsius');

  const { data, loading, error } = useWeatherForDate({
    location,
    selectedDate,
    temperatureUnit,
  });

  const symbol = temperatureUnit === 'celsius' ? '°' : '°F';

  if (!location) {
    return (
      <div className="glass flex items-center gap-4 rounded-3xl p-6 border-cyan-500/20">
        <CircleDashed className="h-5 w-5 text-cyan-500 animate-spin" />
        <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">Scanning Satellite Link for GPS Coordinates...</p>
      </div>
    );
  }

  if (loading) return <LoadingSkeleton />;

  if (error) {
    return (
      <div className="glass flex items-center gap-4 rounded-3xl p-6 border-rose-500/30">
        <AlertTriangle className="h-5 w-5 text-rose-500" />
        <p className="font-mono text-xs uppercase tracking-widest text-rose-400">Telemetry Feed Error: {error}</p>
      </div>
    );
  }

  if (!data) return null;

  const condition = getCondition(data.snapshot);
  const alerts = getAlerts(data.snapshot);

  const hourlyData = data.weather.hourly.time.map((value, index) => ({
    label: dayjs(value).format('HH:mm'),
    temperature: data.weather.hourly.temperature_2m[index],
    rainProbability: data.weather.hourly.precipitation_probability[index],
    humidity: data.weather.hourly.relative_humidity_2m[index],
    precipitation: data.weather.hourly.precipitation[index],
    visibility: data.weather.hourly.visibility[index] / 1000,
    windSpeed: data.weather.hourly.wind_speed_10m[index],
    pm10: data.airQuality.hourly.pm10[index],
    pm25: data.airQuality.hourly.pm2_5[index],
  }));

  const weeklyData = (data.weekly.time ?? []).map((value, index) => ({
    label: dayjs(value).format('ddd'),
    max: data.weekly.temperature_2m_max[index],
    min: data.weekly.temperature_2m_min[index],
  }));

  const metricItems = [
    {
      icon: Thermometer,
      title: 'Thermal Extremes',
      value: `${formatValue(data.snapshot.temperatureMin)}${symbol} / ${formatValue(data.snapshot.temperatureMax)}${symbol}`,
      unit: '',
      tone: 'warm',
    },
    {
      icon: Droplets,
      title: 'H2O Saturation',
      value: formatValue(data.snapshot.humidity),
      unit: '%',
      tone: 'cool',
    },
    {
      icon: Radiation,
      title: 'UV Magnitude',
      value: formatValue(data.snapshot.uvIndex),
      note: data.snapshot.uvIndex > 7 ? 'Critical Exposure' : 'Nominal Flux',
      tone: 'warm',
    },
    {
      icon: Wind,
      title: 'Velocity Vector',
      value: formatValue(data.snapshot.windSpeedMax),
      unit: 'km/h',
      tone: 'info',
    },
    {
      icon: Waves,
      title: 'Accumulation',
      value: formatValue(data.snapshot.precipitation),
      unit: 'mm',
      tone: 'cool',
    },
    {
      icon: Gauge,
      title: 'Air Quality (AQI)',
      value: formatValue(data.snapshot.aqi),
      tone: 'neutral',
    },
    {
      icon: Atom,
      title: 'CO2 Particles',
      value: formatValue(data.snapshot.co2),
      unit: 'ppm',
      tone: 'neutral',
    },
    {
      icon: Atom,
      title: 'PM10 Density',
      value: formatValue(data.snapshot.pm10),
      unit: 'µg/m³',
      tone: 'neutral',
    },
    {
      icon: Atom,
      title: 'PM2.5 Density',
      value: formatValue(data.snapshot.pm2_5),
      unit: 'µg/m³',
      tone: 'neutral',
    },
    {
      icon: Gauge,
      title: 'Carbon Monoxide',
      value: formatValue(data.snapshot.co),
      unit: 'µg/m³',
      tone: 'neutral',
    },
    {
      icon: Gauge,
      title: 'Nitrogen Dioxide',
      value: formatValue(data.snapshot.no2),
      unit: 'µg/m³',
      tone: 'neutral',
    },
    {
      icon: Gauge,
      title: 'Sulphur Dioxide',
      value: formatValue(data.snapshot.so2),
      unit: 'µg/m³',
      tone: 'neutral',
    },
    {
      icon: LocateFixed,
      title: 'Station Index',
      value: `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`,
      trend: 'down',
      tone: 'neutral',
    },
  ];

  return (
    <section className="space-y-6">
      {/* Precision Controls */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="glass inline-flex items-center gap-3 rounded-2xl px-4 py-2 border border-white/5">
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-500/70">Temporal Filter</span>
          <input
            type="date"
            className="rounded-xl border border-white/5 bg-transparent px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-500/50"
            value={selectedDate}
            max={formatDateInput(dayjs().add(16, 'day'))}
            min={formatDateInput(dayjs().subtract(92, 'day'))}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        <div className="glass inline-flex items-center overflow-hidden rounded-2xl border border-white/5 p-1">
          <button
            type="button"
            onClick={() => setTemperatureUnit('celsius')}
            className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all rounded-xl ${
              temperatureUnit === 'celsius' ? 'bg-cyan-500 text-[#00363a] shadow-[0_0_15px_#00f2ff]' : 'text-slate-400 hover:text-white'
            }`}
          >
            Celsius
          </button>
          <button
            type="button"
            onClick={() => setTemperatureUnit('fahrenheit')}
            className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all rounded-xl ${
              temperatureUnit === 'fahrenheit' ? 'bg-cyan-500 text-[#00363a] shadow-[0_0_15px_#00f2ff]' : 'text-slate-400 hover:text-white'
            }`}
          >
            Fahrenheit
          </button>
        </div>
      </div>

      {/* Main Observatory Hero */}
      <motion.section
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass overflow-hidden rounded-[3rem] p-8 sm:p-12 relative border border-white/10"
      >
        <div className="absolute top-0 right-0 p-8">
           <Cpu className="h-12 w-12 text-cyan-500/10" />
        </div>
        
        <div className="relative z-10 grid gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[1px] w-12 bg-cyan-500" />
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-500">Live Telemetry Feed</p>
            </div>
            
            <div className="flex items-baseline gap-4">
              <motion.p 
                key={`${data.snapshot.temperatureCurrent}-${temperatureUnit}`}
                initial={{ filter: 'blur(10px)', opacity: 0 }}
                animate={{ filter: 'blur(0px)', opacity: 1 }}
                className="font-serif text-[120px] leading-none font-bold text-white tracking-tighter sm:text-[160px]"
              >
                {formatValue(data.snapshot.temperatureCurrent, '', 0)}
              </motion.p>
              <span className="font-serif text-6xl font-bold text-cyan-400 mb-8 sm:text-8xl">{symbol}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
               <div className="flex items-center gap-4 px-5 py-3 rounded-3xl bg-white/5 border border-white/10">
                  <CloudSun className="h-6 w-6 text-cyan-500" />
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-widest text-slate-500">Optics Status</p>
                    <p className="font-serif text-lg text-white font-semibold leading-none">{condition}</p>
                  </div>
               </div>
               <div className="px-5 py-3 rounded-3xl border border-white/5 bg-white/5">
                  <p className="font-mono text-[8px] uppercase tracking-widest text-slate-500">Atmos Feel</p>
                  <p className="font-serif text-lg text-white font-semibold leading-none">
                    {formatValue(data.snapshot.temperatureCurrent + 0.8, '', 1)}{symbol}
                  </p>
               </div>
            </div>
          </div>

          <div className="flex flex-col justify-center border-t border-white/5 pt-8 md:border-t-0 md:pt-0 md:border-l md:pl-12">
            <div className="space-y-6">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500 mb-1">Observation Zone</p>
                <p className="font-serif text-xl text-white font-bold">{data.weather.timezone}</p>
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500 mb-1">Temporal Alignment</p>
                <p className="font-serif text-3xl text-white leading-none">
                  {dayjs().format('HH:mm')}<span className="text-cyan-500/50 text-xl ml-1">{dayjs().format('A')}</span>
                </p>
                <p className="mt-1 font-mono text-[10px] text-slate-400">{dayjs().format('ddd, DD MMMM YYYY')}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Atmospheric Alerts */}
      {alerts.length > 0 && (
        <section className="glass rounded-[2rem] p-6 border-amber-500/20 bg-amber-500/5">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="h-5 w-5 text-amber-400" />
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">Environmental Advisory</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {alerts.map((item) => (
              <div key={item} className="rounded-2xl bg-white/5 px-4 py-3 border border-white/5">
                <p className="text-xs font-serif text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Telemetry Matrix */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {metricItems.map((item) => (
          <MetricCard key={item.title} {...item} />
        ))}
      </section>

      {/* Solar Transit Timeline */}
      <SunCycleTimeline sunrise={data.snapshot.sunrise} sunset={data.snapshot.sunset} />

      {/* Data Visualization Streams */}
      <section className="grid gap-6 xl:grid-cols-2">
        <ChartPanel
          title="Thermal Trajectory"
          subtitle="Hourly sensor data readings"
          yAxisLabel={symbol}
          data={hourlyData}
          points={hourlyData.length}
          series={[{ key: 'temperature', name: `Temperature (${symbol})`, color: '#00f2ff' }]}
        />

        <ChartPanel
          title="Atmospheric Saturation"
          subtitle="Relative Humidity by hour"
          yAxisLabel="%"
          data={hourlyData}
          points={hourlyData.length}
          series={[{ key: 'humidity', name: 'Humidity', color: '#0ea5e9' }]}
        />

        <ChartPanel
          title="Accumulated Moisture"
          subtitle="Precipitation by hour"
          yAxisLabel="mm"
          data={hourlyData}
          points={hourlyData.length}
          type="bar"
          series={[{ key: 'precipitation', name: 'Volume', color: '#6366f1' }]}
        />

        <ChartPanel
          title="Optical Range"
          subtitle="Visibility by hour"
          yAxisLabel="km"
          data={hourlyData}
          points={hourlyData.length}
          series={[{ key: 'visibility', name: 'Visibility', color: '#10b981' }]}
        />

        <ChartPanel
          title="Wind Velocity Dynamics"
          subtitle="Wind Speed by hour"
          yAxisLabel="km/h"
          data={hourlyData}
          points={hourlyData.length}
          series={[{ key: 'windSpeed', name: 'Velocity', color: '#f43f5e' }]}
        />

        <ChartPanel
          title="Particulate Concentration"
          subtitle="PM10 & PM2.5 by hour"
          yAxisLabel="µg/m³"
          data={hourlyData}
          points={hourlyData.length}
          series={[
            { key: 'pm10', name: 'PM10 Density', color: '#0ea5e9' },
            { key: 'pm25', name: 'PM2.5 Density', color: '#fb923c' },
          ]}
        />
      </section>

      <ChartPanel
        title="Weekly Atmospheric Projection"
        subtitle="7-day thermal spectrum outlook"
        yAxisLabel={symbol}
        data={weeklyData}
        points={weeklyData.length}
        type="bar"
        series={[
          { key: 'max', name: 'Peak Thermal', color: '#fb923c' },
          { key: 'min', name: 'Valley Thermal', color: '#0ea5e9' },
        ]}
      />
    </section>
  );
}
