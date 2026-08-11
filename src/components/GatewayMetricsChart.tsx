import React, { useState, useEffect } from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  Legend,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { 
  InternetIcon, 
  RefreshIcon, 
  SecuredIcon, 
  ActivityIcon, 
  CheckCircleIcon,
  HelpCircleIcon
} from 'tdesign-icons-react';
import Tooltip from './Tooltip';

interface MetricsPoint {
  time: string;
  proxyLatency: number; // EdgeOne L4 Proxy Line (ms)
  customLatency: number; // Custom Gateway Line (ms)
  directLatency: number; // Direct Line (ms)
  packetLoss: number;   // Packet Loss (%)
  requests: number;     // Requests / sec
}

export function GatewayMetricsChart() {
  const [timeRange, setTimeRange] = useState<'1h' | '6h' | '24h'>('1h');
  const [activeLines, setActiveLines] = useState<{ proxy: boolean; custom: boolean; direct: boolean }>({
    proxy: true,
    custom: true,
    direct: false,
  });
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [metricsData, setMetricsData] = useState<MetricsPoint[]>([]);

  // Generate realistic time-series data based on selected time range
  const generateData = (range: '1h' | '6h' | '24h'): MetricsPoint[] => {
    const pointsCount = range === '1h' ? 12 : range === '6h' ? 18 : 24;
    const now = new Date();
    const data: MetricsPoint[] = [];

    for (let i = pointsCount - 1; i >= 0; i--) {
      const pointTime = new Date(now.getTime() - i * (range === '1h' ? 5 : range === '6h' ? 20 : 60) * 60 * 1000);
      const timeStr = pointTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      // Base latency + random variance
      const proxyBase = 18 + Math.sin(i * 0.8) * 4 + (Math.random() * 3);
      const customBase = 45 + Math.cos(i * 0.5) * 8 + (Math.random() * 6);
      const directBase = 120 + Math.sin(i * 1.2) * 15 + (Math.random() * 12);

      data.push({
        time: timeStr,
        proxyLatency: Math.round(proxyBase * 10) / 10,
        customLatency: Math.round(customBase * 10) / 10,
        directLatency: Math.round(directBase * 10) / 10,
        packetLoss: Math.round((Math.random() * 0.15) * 100) / 100,
        requests: Math.floor(1200 + Math.random() * 400 + Math.sin(i) * 300)
      });
    }
    return data;
  };

  useEffect(() => {
    setMetricsData(generateData(timeRange));
  }, [timeRange]);

  const handleRefreshMetrics = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setMetricsData(generateData(timeRange));
      setIsRefreshing(false);
    }, 500);
  };

  // Compute live averages
  const avgProxy = metricsData.length 
    ? (metricsData.reduce((acc, curr) => acc + curr.proxyLatency, 0) / metricsData.length).toFixed(1)
    : '21.4';
  const avgCustom = metricsData.length 
    ? (metricsData.reduce((acc, curr) => acc + curr.customLatency, 0) / metricsData.length).toFixed(1)
    : '48.2';
  const avgPacketLoss = metricsData.length
    ? (metricsData.reduce((acc, curr) => acc + curr.packetLoss, 0) / metricsData.length).toFixed(2)
    : '0.04';

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-md">
            <InternetIcon size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-xs text-slate-800 uppercase tracking-wider font-display">
                Multi-Channel Gateway Line Latency & Connection Stability
              </h3>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold px-2 py-0.5 rounded font-sans flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Network Active
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              กราฟความเสถียรและค่าความหน่วง (Latency / Jitter) เรียลไทม์ของสายส่งสัญญาณ EdgeOne Gateway Lines
            </p>
          </div>
        </div>

        {/* Controls: Range selector & refresh button */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex bg-slate-100 p-0.5 rounded-md border border-slate-200 text-xs">
            {(['1h', '6h', '24h'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all cursor-pointer ${
                  timeRange === range 
                    ? 'bg-white text-indigo-700 shadow-xs' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {range === '1h' ? '1 ชม.' : range === '6h' ? '6 ชม.' : '24 ชม.'}
              </button>
            ))}
          </div>

          <button
            onClick={handleRefreshMetrics}
            disabled={isRefreshing}
            className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-md transition-all cursor-pointer"
            title="รีเฟรชข้อมูลเครือข่าย"
          >
            <RefreshIcon size={14} className={isRefreshing ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* Metric Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Card 1: EdgeOne L4 Proxy Latency */}
        <div className="bg-slate-50/80 border border-slate-200/80 p-3 rounded-lg flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-500 font-medium">EdgeOne L4 Proxy</span>
            <span className="text-[9px] bg-indigo-100 text-indigo-800 font-semibold px-1.5 py-0.5 rounded font-mono">line-1</span>
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span className="text-xl font-bold font-mono text-indigo-900">{avgProxy}</span>
            <span className="text-[10px] text-slate-500">ms (เฉลี่ย)</span>
          </div>
          <div className="mt-1 flex items-center justify-between text-[10px] text-emerald-600 font-medium">
            <span>ความเร็วสูงสุด (Optimal)</span>
            <span className="font-bold">99.99% Uptime</span>
          </div>
        </div>

        {/* Card 2: Custom Gateway Line Latency */}
        <div className="bg-slate-50/80 border border-slate-200/80 p-3 rounded-lg flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-500 font-medium">Custom Line</span>
            <span className="text-[9px] bg-slate-200 text-slate-700 font-semibold px-1.5 py-0.5 rounded font-mono">line-2</span>
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span className="text-xl font-bold font-mono text-slate-800">{avgCustom}</span>
            <span className="text-[10px] text-slate-500">ms (เฉลี่ย)</span>
          </div>
          <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500 font-medium">
            <span>สำรอง (Fallback)</span>
            <span className="font-bold">99.92% Uptime</span>
          </div>
        </div>

        {/* Card 3: Packet Loss */}
        <div className="bg-slate-50/80 border border-slate-200/80 p-3 rounded-lg flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-500 font-medium">Packet Loss</span>
            <ActivityIcon size={14} className="text-slate-400" />
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span className="text-xl font-bold font-mono text-emerald-700">{avgPacketLoss}%</span>
            <span className="text-[10px] text-slate-500">การสูญเสียข้อมูล</span>
          </div>
          <div className="mt-1 flex items-center justify-between text-[10px] text-emerald-600 font-medium">
            <span>ความเสถียรระดับดีมาก</span>
            <CheckCircleIcon size={12} />
          </div>
        </div>

        {/* Card 4: Gateway Line Selector Toggles */}
        <div className="bg-slate-50/80 border border-slate-200/80 p-3 rounded-lg flex flex-col justify-between">
          <span className="text-[11px] text-slate-500 font-medium mb-1">เลือกแสดงผลเส้นทาง:</span>
          <div className="flex flex-col gap-1 text-[11px]">
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={activeLines.proxy}
                onChange={(e) => setActiveLines(prev => ({ ...prev, proxy: e.target.checked }))}
                className="rounded text-indigo-600 focus:ring-indigo-500"
              />
              <span className="text-indigo-800 font-semibold">EdgeOne Proxy Line</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={activeLines.custom}
                onChange={(e) => setActiveLines(prev => ({ ...prev, custom: e.target.checked }))}
                className="rounded text-slate-600 focus:ring-slate-500"
              />
              <span className="text-slate-700 font-medium">Custom Line</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={activeLines.direct}
                onChange={(e) => setActiveLines(prev => ({ ...prev, direct: e.target.checked }))}
                className="rounded text-amber-600 focus:ring-amber-500"
              />
              <span className="text-amber-700 font-medium">Direct Line</span>
            </label>
          </div>
        </div>
      </div>

      {/* Main Recharts Chart Area */}
      <div className="h-[220px] w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={metricsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorProxy" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorCustom" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#64748b" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#64748b" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorDirect" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#d97706" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#d97706" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={{ stroke: '#e2e8f0' }} />
            <YAxis tick={{ fontSize: 10, fill: '#64748b' }} unit="ms" axisLine={{ stroke: '#e2e8f0' }} />
            <RechartsTooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#1e293b',
                borderRadius: '8px',
                color: '#f8fafc',
                fontSize: '11px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              formatter={(value: any, name: any) => [
                `${value} ms`,
                name === 'proxyLatency' ? 'EdgeOne Proxy Line' : name === 'customLatency' ? 'Custom Line' : 'Direct Line'
              ]}
              labelStyle={{ fontWeight: 'bold', color: '#cbd5e1', marginBottom: '4px' }}
            />
            <Legend 
              wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }}
              formatter={(value) => (
                <span className="text-slate-600 font-medium">
                  {value === 'proxyLatency' ? 'EdgeOne Proxy Line (line-1)' : value === 'customLatency' ? 'Custom Line (line-2)' : 'Direct Line'}
                </span>
              )}
            />
            {activeLines.proxy && (
              <Area 
                type="monotone" 
                dataKey="proxyLatency" 
                stroke="#4f46e5" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorProxy)" 
              />
            )}
            {activeLines.custom && (
              <Area 
                type="monotone" 
                dataKey="customLatency" 
                stroke="#64748b" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorCustom)" 
              />
            )}
            {activeLines.direct && (
              <Area 
                type="monotone" 
                dataKey="directLatency" 
                stroke="#d97706" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorDirect)" 
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
