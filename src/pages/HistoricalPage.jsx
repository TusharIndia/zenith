import dayjs from 'dayjs';
import { BarChart3, CalendarRange, Compass, Gauge, History, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import ChartPanel from '../components/ChartPanel';
import LoadingSkeleton from '../components/LoadingSkeleton';
import MetricCard from '../components/MetricCard';
import { useHistoricalWeather } from '../hooks/useWeatherData';
import { clampDateRange, formatDateInput, formatIstTime } from '../utils/formatters';

export default function HistoricalPage({ location }) {
  const today = formatDateInput(new Date());
  const [startDate, setStartDate] = useState(formatDateInput(dayjs().subtract(90, 'day')));
  const [endDate, setEndDate] = useState(today);
  const [temperatureUnit, setTemperatureUnit] = useState('celsius');

  const validation = clampDateRange(startDate, endDate, 730);

  const { data, loading, error } = useHistoricalWeather({
    location,
    startDate,
    endDate,
    temperatureUnit,
    enabled: validation.isValid,
  });

  const symbol = temperatureUnit === 'celsius' ? '°' : '°F';

  const chartData = useMemo(() => {
    if (!data) return null;

    const labels = data.weather.daily.time;

    const temperatureSeries = labels.map((day, index) => ({
      label: dayjs(day).format('DD MMM'),
      mean: data.weather.daily.temperature_2m_mean[index],
      max: data.weather.daily.temperature_2m_max[index],
      min: data.weather.daily.temperature_2m_min[index],
    }));

    const sunSeries = labels.map((day, index) => {
      const sunrise = dayjs(data.weather.daily.sunrise[index]);
      const sunset = dayjs(data.weather.daily.sunset[index]);

      return {
        label: dayjs(day).format('DD MMM'),
        sunrise: sunrise.hour() + sunrise.minute() / 60,
        sunset: sunset.hour() + sunset.minute() / 60,
      };
    });

    const precipitationSeries = labels.map((day, index) => ({
      label: dayjs(day).format('DD MMM'),
      precipitation: data.weather.daily.precipitation_sum[index],
    }));

    const windSeries = labels.map((day, index) => ({
      label: dayjs(day).format('DD MMM'),
      speed: data.weather.daily.wind_speed_10m_max[index],
      direction: data.weather.daily.wind_direction_10m_dominant[index],
    }));

    const airSeries = data.pm10Daily.map((entry, index) => ({
      label: dayjs(entry.date).format('DD MMM'),
      pm10: entry.value,
      pm25: data.pm25Daily[index]?.value ?? 0,
    }));

    return {
      temperatureSeries,
      sunSeries,
      precipitationSeries,
      windSeries,
      airSeries,
    };
  }, [data]);

  if (!location) {
    return (
      <div className="glass flex items-center gap-4 rounded-3xl p-6 border-cyan-500/20">
        <Search className="h-5 w-5 text-cyan-500 animate-pulse" />
        <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">Awaiting GPS Lock for Historical Telemetry...</p>
      </div>
    );
  }

  if (!validation.isValid) {
    return (
      <div className="glass flex items-center gap-4 rounded-3xl p-6 border-rose-500/30">
        <Compass className="h-5 w-5 text-rose-500" />
        <p className="font-mono text-xs uppercase tracking-widest text-rose-400">Parameter Conflict: {validation.message}</p>
      </div>
    );
  }

  if (loading) return <LoadingSkeleton />;

  if (error) {
    return (
      <div className="glass flex items-center gap-4 rounded-3xl p-6 border-rose-500/30 text-rose-400 font-mono text-xs uppercase">
        Telemetry Error: {error}
      </div>
    );
  }

  if (!data || !chartData) return null;

  const totalDays = dayjs(endDate).diff(dayjs(startDate), 'day') + 1;

  return (
    <section className="space-y-6">
      {/* Historical Configuration */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass flex flex-wrap items-end gap-6 rounded-[2rem] p-6 border border-white/5"
      >
        <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
                <History className="h-3 w-3 text-cyan-500" />
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">Archive Search</p>
            </div>
            <div className="flex items-center gap-4">
                <label className="flex flex-col gap-1 text-[10px] uppercase font-bold text-slate-600 tracking-widest font-mono">
                  From Node
                  <input
                    type="date"
                    className="rounded-xl border border-white/5 bg-transparent px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-cyan-500/50"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    max={endDate}
                  />
                </label>
                <div className="h-6 w-[1px] bg-white/10 mt-4" />
                <label className="flex flex-col gap-1 text-[10px] uppercase font-bold text-slate-600 tracking-widest font-mono">
                  To Node
                  <input
                    type="date"
                    className="rounded-xl border border-white/5 bg-transparent px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-cyan-500/50"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    min={startDate}
                    max={today}
                  />
                </label>
            </div>
        </div>

        <div className="glass inline-flex items-center overflow-hidden rounded-2xl border border-white/5 p-1 ml-auto">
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
      </motion.div>

      {/* Aggregate Matrix */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard icon={CalendarRange} title="Temporal Span" value={totalDays} unit="cycles" tone="info" />
        <MetricCard icon={Gauge} title="Initial Zenith (IST)" value={formatIstTime(data.weather.daily.sunrise[0])} trend="down" tone="warm" />
        <MetricCard
          icon={Compass}
          title="Latest Vector"
          value={data.dominantDirectionLabels[data.dominantDirectionLabels.length - 1]}
          tone="neutral"
        />
        <MetricCard icon={BarChart3} title="Data Density" value={data.weather.daily.time.length} unit="pts" tone="cool" />
      </section>

      {/* Deep Analytics Streams */}
      <section className="grid gap-6 xl:grid-cols-2">
        <ChartPanel
          title="Historical Thermal Spectrum"
          subtitle="Mean, peak and valley over selected range"
          data={chartData.temperatureSeries}
          points={chartData.temperatureSeries.length}
          yAxisLabel={symbol}
          series={[
            { key: 'mean', name: 'Mean Flux', color: '#00f2ff' },
            { key: 'max', name: 'Peak Flux', color: '#fb923c' },
            { key: 'min', name: 'Valley Flux', color: '#6366f1' },
          ]}
        />

        <ChartPanel
          title="Solar Transit Timeline"
          subtitle="Sunrise & sunset points"
          data={chartData.sunSeries}
          points={chartData.sunSeries.length}
          yAxisLabel="Hour"
          series={[
            { key: 'sunrise', name: 'Ascension', color: '#fb923c' },
            { key: 'sunset', name: 'Descent', color: '#f43f5e' },
          ]}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <ChartPanel
          title="Accumulated Moisture"
          subtitle="Total precipitation per cycle"
          type="bar"
          data={chartData.precipitationSeries}
          points={chartData.precipitationSeries.length}
          yAxisLabel="mm"
          series={[{ key: 'precipitation', name: 'Volume', color: '#0ea5e9' }]}
        />

        <ChartPanel
          title="Wind Velocity & Vector"
          subtitle="Max speed and dominant alignment"
          data={chartData.windSeries}
          points={chartData.windSeries.length}
          yAxisLabel="km/h"
          series={[
            { key: 'speed', name: 'Velocity', color: '#10b981' },
            { key: 'direction', name: 'Bearing', color: '#8b5cf6' },
          ]}
        />
      </section>

      <ChartPanel
        title="Particulate Density Trend"
        subtitle="PM10 vs PM2.5 atmospheric sensors"
        data={chartData.airSeries}
        points={chartData.airSeries.length}
        yAxisLabel="µg/m³"
        series={[
          { key: 'pm10', name: 'PM10 Density', color: '#0ea5e9' },
          { key: 'pm25', name: 'PM2.5 Density', color: '#fb923c' },
        ]}
      />
    </section>
  );
}
