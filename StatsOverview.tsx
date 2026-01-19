
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { DailyRecord } from '../types';

interface StatsOverviewProps {
  recentRecords: DailyRecord[];
}

const StatsOverview: React.FC<StatsOverviewProps> = ({ recentRecords }) => {
  const data = recentRecords.slice(-7).map(r => ({
    name: r.date.split('-').slice(1).join('/'), // MM/DD
    score: r.totalPointsEarned,
  }));

  // Ensure we have at least 7 days for the chart, fill with 0 if missing
  while (data.length < 7) {
    data.unshift({ name: '---', score: 0 });
  }

  return (
    <div className="h-64 w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#94a3b8', fontSize: 10 }}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#94a3b8', fontSize: 10 }}
          />
          <Tooltip 
            cursor={{ fill: 'rgba(99, 102, 241, 0.1)' }}
            contentStyle={{ 
              borderRadius: '12px', 
              border: 'none', 
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
              backgroundColor: 'rgba(255,255,255,0.9)'
            }}
          />
          <Bar dataKey="score" radius={[6, 6, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index === data.length - 1 ? '#6366f1' : '#cbd5e1'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StatsOverview;
