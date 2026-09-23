import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { BarChart3, TrendingUp, PieChart as PieIcon } from 'lucide-react';

export interface ChatGraphData {
  type?: 'bar' | 'line' | 'pie' | string;
  title: string;
  unit?: string;
  data: Array<{ name: string; value: number }>;
}

const COLORS = ['#db2777', '#0284c7', '#059669', '#d97706', '#6366f1', '#475569'];

export const ChatGraphVisual: React.FC<{ chart: ChatGraphData }> = ({ chart }) => {
  const [viewType, setViewType] = useState<'bar' | 'line' | 'pie'>(() => {
    if (chart.type === 'line') return 'line';
    if (chart.type === 'pie') return 'pie';
    return 'bar';
  });

  if (!chart || !Array.isArray(chart.data) || chart.data.length === 0) {
    return null;
  }

  // Format chart data ensuring numeric values
  const safeData = chart.data.map((item) => ({
    name: item.name || '',
    value: typeof item.value === 'number' ? item.value : Number(item.value) || 0,
  }));

  return (
    <div className="mt-2.5 pt-2.5 border-t border-slate-100/90 text-right">
      {/* Chart Header */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <div className="w-5 h-5 rounded-md bg-pink-50 text-pink-600 flex items-center justify-center shrink-0">
            {viewType === 'line' ? (
              <TrendingUp className="w-3 h-3" />
            ) : viewType === 'pie' ? (
              <PieIcon className="w-3 h-3" />
            ) : (
              <BarChart3 className="w-3 h-3" />
            )}
          </div>
          <span className="text-[11px] font-normal text-slate-700 truncate">
            {chart.title}
          </span>
        </div>

        {/* View Toggle Buttons */}
        <div className="flex items-center gap-0.5 bg-slate-100/80 p-0.5 rounded-md shrink-0">
          <button
            type="button"
            onClick={() => setViewType('bar')}
            title="نمودار میله‌ای"
            className={`p-1 rounded transition-colors ${
              viewType === 'bar' ? 'bg-white text-pink-600 shadow-2xs' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <BarChart3 className="w-2.5 h-2.5" />
          </button>
          <button
            type="button"
            onClick={() => setViewType('line')}
            title="نمودار خطی / روندی"
            className={`p-1 rounded transition-colors ${
              viewType === 'line' ? 'bg-white text-pink-600 shadow-2xs' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <TrendingUp className="w-2.5 h-2.5" />
          </button>
          <button
            type="button"
            onClick={() => setViewType('pie')}
            title="نمودار توزیع"
            className={`p-1 rounded transition-colors ${
              viewType === 'pie' ? 'bg-white text-pink-600 shadow-2xs' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <PieIcon className="w-2.5 h-2.5" />
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="w-full h-36 bg-slate-50/70 rounded-xl p-1.5 border border-slate-100">
        <ResponsiveContainer width="100%" height="100%">
          {viewType === 'line' ? (
            <LineChart data={safeData} margin={{ top: 8, right: 10, left: -20, bottom: 4 }}>
              <XAxis
                dataKey="name"
                tick={{ fontSize: 9, fill: '#64748b' }}
                tickLine={false}
                axisLine={{ stroke: '#e2e8f0' }}
              />
              <YAxis
                tick={{ fontSize: 9, fill: '#64748b' }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '11px',
                  color: '#ffffff',
                  direction: 'rtl',
                  textAlign: 'right',
                  padding: '6px 10px',
                }}
                itemStyle={{ color: '#f472b6' }}
                formatter={(value: any) => [`${value} ${chart.unit || ''}`, 'مقدار']}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#db2777"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#db2777', strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#be185d' }}
              />
            </LineChart>
          ) : viewType === 'pie' ? (
            <PieChart margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '11px',
                  color: '#ffffff',
                  direction: 'rtl',
                  textAlign: 'right',
                  padding: '6px 10px',
                }}
                formatter={(value: any) => [`${value} ${chart.unit || ''}`, 'مقدار']}
              />
              <Pie
                data={safeData}
                cx="50%"
                cy="50%"
                innerRadius={24}
                outerRadius={46}
                paddingAngle={3}
                dataKey="value"
              >
                {safeData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          ) : (
            <BarChart data={safeData} margin={{ top: 8, right: 10, left: -20, bottom: 4 }}>
              <XAxis
                dataKey="name"
                tick={{ fontSize: 9, fill: '#64748b' }}
                tickLine={false}
                axisLine={{ stroke: '#e2e8f0' }}
              />
              <YAxis
                tick={{ fontSize: 9, fill: '#64748b' }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '11px',
                  color: '#ffffff',
                  direction: 'rtl',
                  textAlign: 'right',
                  padding: '6px 10px',
                }}
                itemStyle={{ color: '#f472b6' }}
                formatter={(value: any) => [`${value} ${chart.unit || ''}`, 'مقدار']}
              />
              <Bar dataKey="value" fill="#db2777" radius={[4, 4, 0, 0]}>
                {safeData.map((_, index) => (
                  <Cell
                    key={`bar-${index}`}
                    fill={index === 0 ? '#db2777' : index === 1 ? '#0284c7' : '#059669'}
                  />
                ))}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Mini Legend / Indicators */}
      <div className="flex flex-wrap items-center justify-start gap-x-2.5 gap-y-1 mt-1.5 px-1">
        {safeData.slice(0, 4).map((item, idx) => (
          <div key={idx} className="flex items-center gap-1 text-[10px] text-slate-500 font-normal">
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: COLORS[idx % COLORS.length] }}
            />
            <span className="truncate max-w-[100px]">{item.name}</span>
            <span className="text-slate-400">({item.value} {chart.unit || ''})</span>
          </div>
        ))}
      </div>
    </div>
  );
};
