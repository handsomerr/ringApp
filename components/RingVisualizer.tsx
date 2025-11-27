import React from 'react';

interface RingVisualizerProps {
  status: 'connected' | 'syncing' | 'disconnected';
  batteryLevel: number;
}

export const RingVisualizer: React.FC<RingVisualizerProps> = ({ status }) => {
  return (
    <div className="relative flex flex-col items-center justify-center py-10">
      {/* 3D Ring Effect */}
      <div className="relative w-40 h-40">
        {/* Shadow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full" />
        
        {/* Ring Body */}
        <div className={`
          relative w-full h-full rounded-full border-[16px] 
          ${status === 'syncing' ? 'animate-pulse border-indigo-500/50' : 'border-zinc-700'}
          bg-gradient-to-br from-zinc-800 to-black
          shadow-[inset_0_2px_10px_rgba(0,0,0,0.8),0_10px_20px_rgba(0,0,0,0.5)]
          flex items-center justify-center
          transform rotate-x-60
        `}>
           <div className="absolute inset-0 rounded-full border-t border-white/20" />
           
           {/* Sensors */}
           <div className="absolute bottom-2 w-full flex justify-center space-x-2 opacity-80">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />
              <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />
           </div>
        </div>
      </div>
      
      <div className="mt-4 text-center">
         <p className={`text-sm font-medium ${status === 'syncing' ? 'text-indigo-400' : 'text-zinc-500'}`}>
            {status === 'syncing' ? 'Syncing Data...' : 'Connected'}
         </p>
      </div>
    </div>
  );
};