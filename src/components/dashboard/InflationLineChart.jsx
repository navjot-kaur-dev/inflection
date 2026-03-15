import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { formatDate } from '../../utils/formatters';

export default function InflationLineChart({ data }) {
  const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div className="h-[280px] w-full max-w-full overflow-hidden mt-4">
      <ResponsiveContainer width="99%" height="100%">
        <LineChart data={sortedData}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-primary)" strokeOpacity={0.05} vertical={false} />
          <XAxis 
            dataKey="date" 
            tickFormatter={formatDate} 
            stroke="var(--color-text-muted)" 
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            stroke="var(--color-text-muted)" 
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${v}`}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: 'var(--color-surface)', border: 'none', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            labelStyle={{ color: 'var(--color-text-main)', fontWeight: 'bold' }}
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="var(--color-primary)" 
            strokeWidth={4} 
            dot={{ r: 4, fill: 'var(--color-primary)', strokeWidth: 0 }}
            activeDot={{ r: 6, strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}