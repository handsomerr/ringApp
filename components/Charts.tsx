import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { HeartRatePoint, SleepStage } from '../types';

interface SimpleChartProps {
  data: HeartRatePoint[];
  color: string;
  yDomain?: [number, number] | [string, string];
}

export const LineAreaChart: React.FC<SimpleChartProps> = ({ data, color, yDomain = ['dataMin - 5', 'dataMax + 5'] }) => {
  return (
    <div className="h-32 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`color-${color}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis 
            dataKey="time" 
            stroke="#52525b" 
            fontSize={10} 
            tickLine={false}
            axisLine={false}
            interval={4}
          />
          <YAxis hide domain={yDomain} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
            itemStyle={{ color: color }}
            cursor={{ stroke: '#3f3f46', strokeWidth: 1 }}
          />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke={color} 
            strokeWidth={2}
            fillOpacity={1} 
            fill={`url(#color-${color})`} 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

interface SleepStageChartProps {
  data: SleepStage[];
}

export const SleepStageChart: React.FC<SleepStageChartProps> = ({ data }) => {
  // Transform data for stacked bar representation if needed, or simple bar
  // The screenshot shows a timeline. We will approximate with a bar chart for now.
  return (
    <div className="h-40 w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
           <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
           <XAxis dataKey="name" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
           <YAxis hide />
           <Tooltip 
             cursor={{fill: 'transparent'}}
             contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '8px', color: '#fff' }}
           />
           <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
           </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

interface SemiCircleGaugeProps {
  score: number;
}

export const SemiCircleGauge: React.FC<SemiCircleGaugeProps> = ({ score }) => {
  const radius = 80;
  const stroke = 12;
  const normalizedScore = Math.min(100, Math.max(0, score));
  const circumference = radius * Math.PI;
  const strokeDashoffset = circumference - (normalizedScore / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg width="200" height="110" viewBox="0 0 200 110" className="overflow-visible">
        {/* Background Arc */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth={stroke}
          strokeLinecap="round"
        />
        {/* Value Arc */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="#fff"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
        />
        {/* Ticks decoration (simplified) */}
        <g transform="translate(100, 100)">
           {[...Array(9)].map((_, i) => (
             <line 
               key={i} 
               x1="0" y1="-60" x2="0" y2="-70" 
               stroke="rgba(255,255,255,0.5)" 
               strokeWidth="1" 
               transform={`rotate(${(i - 4) * 20})`}
             />
           ))}
        </g>
      </svg>
      <div className="absolute top-16 flex flex-col items-center">
         <span className="text-4xl font-bold text-white tracking-wider">{score}</span>
         <span className="text-xs text-white/80 mt-1">恢复得分</span>
      </div>
    </div>
  );
};

interface ConcentricRingsProps {
  steps: number;
  stepsGoal: number;
  distance: number;
  distanceGoal: number;
  calories: number;
  caloriesGoal: number;
}

export const ConcentricActivityRings: React.FC<ConcentricRingsProps> = ({
  steps, stepsGoal,
  distance, distanceGoal,
  calories, caloriesGoal
}) => {
  
  const Ring = ({ r, color, value, max }: { r: number, color: string, value: number, max: number }) => {
    const c = 2 * Math.PI * r;
    const pct = Math.min(1, value / max);
    const offset = c - (pct * c);
    
    return (
      <>
        <circle cx="50%" cy="50%" r={r} stroke={color} strokeWidth="12" strokeOpacity="0.2" fill="none" />
        <circle 
          cx="50%" cy="50%" r={r} 
          stroke={color} strokeWidth="12" fill="none"
          strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
          className="transition-all duration-1000 ease-out origin-center -rotate-90"
        />
      </>
    );
  };

  return (
    <svg width="160" height="160" viewBox="0 0 160 160">
      <Ring r={65} color="#3b82f6" value={steps} max={stepsGoal} />
      <Ring r={48} color="#10b981" value={distance} max={distanceGoal} />
      <Ring r={31} color="#f97316" value={calories} max={caloriesGoal} />
    </svg>
  );
};