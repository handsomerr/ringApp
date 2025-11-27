import React, { useState, useEffect } from 'react';
import { 
  User,
  ChevronRight,
  Settings,
  HelpCircle,
  Share2,
  Globe,
  Ruler,
  Menu,
  Home,
  Moon,
  Flame,
  Plus
} from 'lucide-react';

import { HealthMetrics, Tab, HeartRatePoint, SleepStage } from './types';
import { RingVisualizer } from './components/RingVisualizer';
import { MetricCard } from './components/MetricCard';
import { LineAreaChart, SleepStageChart, SemiCircleGauge, ConcentricActivityRings } from './components/Charts';
import { AICoach } from './components/AICoach';
import { analyzeDailySummary } from './services/geminiService';

// Mock Data
const generateMockData = (): HealthMetrics => {
  const hrHistory: HeartRatePoint[] = [];
  const spo2History: HeartRatePoint[] = [];
  
  for (let i = 0; i <= 24; i+=2) {
    const hour = i < 10 ? `0${i}` : `${i}`;
    hrHistory.push({ time: hour, value: 60 + Math.random() * 30 });
    spo2History.push({ time: hour, value: 95 + Math.random() * 4 });
  }

  const sleepStages: SleepStage[] = [
    { name: '深睡', value: 1.5, color: '#0ea5e9' }, // Sky Blue
    { name: '浅睡', value: 4.2, color: '#6366f1' }, // Indigo
    { name: '眼动', value: 1.8, color: '#eab308' }, // Yellow
    { name: '清醒', value: 0.5, color: '#f5f5f5' }, // White
  ];

  return {
    heartRate: 72,
    hrv: 45,
    spo2: 98,
    stressScore: 24,
    steps: 2432,
    calories: 120,
    distance: 1.8,
    sleepScore: 85,
    readinessScore: 78,
    bodyTempDeviation: 0.1,
    hrHistory,
    spo2History,
    sleepStages
  };
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.STATUS);
  const [metrics, setMetrics] = useState<HealthMetrics | null>(null);
  const [aiAdvice, setAiAdvice] = useState<string>("正在根据您的身体监测数据分析，生成健康建议...");
  const [showDeviceMenu, setShowDeviceMenu] = useState(false);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      const data = generateMockData();
      setMetrics(data);
      // Fetch AI advice
      if (process.env.API_KEY) {
        analyzeDailySummary(data).then(setAiAdvice);
      }
    }, 1000);
  }, []);

  const renderStatusTab = () => (
    <div className="space-y-4 pb-24">
      {/* Device Card */}
      <div className="bg-[#1c1c1e] rounded-2xl p-4 flex justify-between items-center mx-4">
        <div>
          <div className="text-zinc-400 text-xs mb-1">我的戒指</div>
          <div className="text-white text-lg font-medium">暂未添加</div>
          <div className="text-zinc-500 text-xs">去添加体验更多精彩吧！</div>
        </div>
        <button 
          onClick={() => setShowDeviceMenu(true)}
          className="bg-[#3b82f6] text-white px-5 py-2 rounded-full text-sm font-medium"
        >
          去添加
        </button>
      </div>

      {/* Recovery Report Card - The Main Hero */}
      <div className="relative mx-4 h-96 rounded-2xl overflow-hidden shadow-2xl">
         {/* Background Image */}
         <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop)' }}></div>
         {/* Overlay Gradient */}
         <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/90"></div>
         
         {/* Content */}
         <div className="relative z-10 h-full flex flex-col justify-between p-4">
            <div className="flex justify-between items-center text-white/90">
               <span className="font-medium">身体恢复报告</span>
               <div className="flex items-center space-x-1 text-xs text-white/70">
                 <span>暂无记录</span>
                 <ChevronRight className="w-4 h-4" />
               </div>
            </div>

            <div className="mt-8 mb-4">
              <SemiCircleGauge score={metrics?.readinessScore || 0} />
            </div>

            <div className="grid grid-cols-2 gap-4 text-center mb-6">
               <div className="bg-black/30 backdrop-blur-md rounded-xl p-2">
                  <div className="text-xs text-white/70 mb-1">前一晚睡眠时长</div>
                  <div className="text-white font-medium">--</div>
               </div>
               <div className="bg-black/30 backdrop-blur-md rounded-xl p-2">
                  <div className="text-xs text-white/70 mb-1">前一天活动消耗</div>
                  <div className="text-white font-medium">--</div>
               </div>
            </div>

            {/* AI Advice Section */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10">
               <div className="text-sm font-medium text-white mb-1">健康建议</div>
               <div className="text-xs text-white/80 leading-relaxed">
                  {metrics ? aiAdvice : "请先绑定并正确佩戴戒指，我们会根据您的身体监测数据，提供合适的健康建议，快来试试。"}
               </div>
            </div>
         </div>
      </div>

      {/* Heart Rate Card */}
      <MetricCard title="心率" className="mx-4">
         <div className="mt-4">
           {metrics ? (
             <>
               <LineAreaChart data={metrics.hrHistory} color="#ef4444" yDomain={[40, 160]} />
               <div className="flex items-baseline space-x-2 mt-2">
                 <span className="text-2xl font-bold text-white">{metrics.heartRate}</span>
                 <span className="text-xs text-zinc-500">平均心率</span>
               </div>
             </>
           ) : (
             <div className="h-32 flex items-center justify-center text-zinc-600">无数据</div>
           )}
         </div>
         <div className="flex justify-between text-xs text-zinc-600 mt-2 px-1">
            <span>00</span><span>04</span><span>08</span><span>12</span><span>16</span><span>20</span><span>24</span>
         </div>
      </MetricCard>

      {/* SpO2 Card */}
      <MetricCard title="血氧饱和度" className="mx-4">
         <div className="mt-4">
           {metrics ? (
             <>
               <LineAreaChart data={metrics.spo2History} color="#06b6d4" yDomain={[80, 100]} />
               <div className="flex items-baseline space-x-2 mt-2">
                 <span className="text-2xl font-bold text-white">{metrics.spo2}%</span>
                 <span className="text-xs text-zinc-500">平均血氧饱和度</span>
               </div>
             </>
           ) : (
             <div className="h-32 flex items-center justify-center text-zinc-600">无数据</div>
           )}
         </div>
         <div className="flex justify-between text-xs text-zinc-600 mt-2 px-1">
            <span>00</span><span>04</span><span>08</span><span>12</span><span>16</span><span>20</span><span>24</span>
         </div>
      </MetricCard>
    </div>
  );

  const renderSleepTab = () => (
    <div className="space-y-4 pb-24">
      {/* Date & Toggle */}
      <div className="px-4">
         <div className="flex bg-[#1c1c1e] p-1 rounded-lg mb-4">
            <button className="flex-1 py-1 text-center text-sm bg-zinc-700 text-white rounded-md">日</button>
            <button className="flex-1 py-1 text-center text-sm text-zinc-500">周</button>
            <button className="flex-1 py-1 text-center text-sm text-zinc-500">月</button>
         </div>
         <div className="text-center text-zinc-400 text-sm mb-4">
            2025年11月24日 - 2025年11月30日 ▼
         </div>
      </div>

      <MetricCard title="睡眠质量评分" hasArrow={false} className="mx-4">
         <div className="flex justify-between items-center py-4">
            <div>
              <span className="text-4xl font-bold text-white">{metrics?.sleepScore || '--'}</span>
              <p className="text-xs text-zinc-500 mt-1">周平均</p>
            </div>
            <div className="text-zinc-500 text-sm">--</div>
         </div>
         <div className="h-24 bg-zinc-800/50 rounded-xl flex items-center justify-center text-zinc-600 text-xs">
            无数据
         </div>
      </MetricCard>

      <MetricCard title="夜间睡眠时长" hasArrow={false} className="mx-4">
         <div className="flex justify-between items-center py-2">
            <div>
              <span className="text-2xl font-bold text-white">--</span>
              <p className="text-xs text-zinc-500 mt-1">周平均</p>
            </div>
            <div className="text-zinc-500 text-sm">--</div>
         </div>
         <div className="mt-4">
           {metrics ? <SleepStageChart data={metrics.sleepStages} /> : <div className="h-32 bg-zinc-800/50 rounded-xl" />}
         </div>
         <div className="flex justify-between mt-4 text-xs">
            <div className="flex items-center space-x-1"><div className="w-2 h-2 rounded-full bg-[#0ea5e9]"/><span>深睡</span></div>
            <div className="flex items-center space-x-1"><div className="w-2 h-2 rounded-full bg-[#6366f1]"/><span>浅睡</span></div>
            <div className="flex items-center space-x-1"><div className="w-2 h-2 rounded-full bg-[#eab308]"/><span>眼动睡眠</span></div>
            <div className="flex items-center space-x-1"><div className="w-2 h-2 rounded-full bg-[#f5f5f5]"/><span>清醒</span></div>
         </div>
      </MetricCard>

      <div className="mx-4 grid grid-cols-2 gap-4">
         <div className="bg-[#1c1c1e] p-4 rounded-2xl">
            <div className="text-white font-medium mb-4">睡眠时间分布</div>
            <div className="flex justify-between items-center mb-6">
               <div className="flex flex-col">
                  <Moon className="w-5 h-5 text-indigo-400 mb-1" />
                  <span className="text-white font-bold">--</span>
                  <span className="text-xs text-zinc-500">入睡时间分布</span>
               </div>
               <div className="w-px h-8 bg-zinc-700"></div>
               <div className="flex flex-col text-right">
                  <div className="flex justify-end"><div className="w-5 h-5 flex items-center justify-center"><div className="w-3 h-3 rounded-full bg-yellow-500 border-2 border-yellow-200"></div></div></div>
                  <span className="text-white font-bold mt-1">--</span>
                  <span className="text-xs text-zinc-500">起床时间分布</span>
               </div>
            </div>
            <div className="h-20 bg-zinc-800/50 rounded-xl flex items-center justify-center text-xs text-zinc-600">无数据</div>
         </div>
      </div>
    </div>
  );

  const renderFitnessTab = () => (
    <div className="space-y-4 pb-24">
      {/* Header */}
      <div className="px-4 text-zinc-500 text-xs">暂无记录，请佩戴戒指监测</div>

      {/* Activity Rings Section */}
      <div className="mx-4 flex justify-between items-center py-6">
         <div className="space-y-6">
            <div>
               <div className="flex items-center space-x-2">
                 <div className="w-1 h-3 rounded-full bg-blue-500"></div>
                 <span className="text-zinc-400 text-sm">今日步数 (步)</span>
               </div>
               <div className="text-2xl font-bold text-white pl-3 mt-1">{metrics?.steps || 0} <span className="text-sm text-zinc-500 font-normal">/8000</span></div>
            </div>
            <div>
               <div className="flex items-center space-x-2">
                 <div className="w-1 h-3 rounded-full bg-emerald-500"></div>
                 <span className="text-zinc-400 text-sm">活动距离 (千米)</span>
               </div>
               <div className="text-2xl font-bold text-white pl-3 mt-1">{metrics?.distance || 0} <span className="text-sm text-zinc-500 font-normal">/6.00</span></div>
            </div>
            <div>
               <div className="flex items-center space-x-2">
                 <div className="w-1 h-3 rounded-full bg-orange-500"></div>
                 <span className="text-zinc-400 text-sm">活动消耗 (千卡)</span>
               </div>
               <div className="text-2xl font-bold text-white pl-3 mt-1">{metrics?.calories || 0} <span className="text-sm text-zinc-500 font-normal">/300</span></div>
            </div>
         </div>
         <div className="relative">
            <ConcentricActivityRings 
               steps={metrics?.steps || 0} stepsGoal={8000}
               distance={metrics?.distance || 0} distanceGoal={6}
               calories={metrics?.calories || 0} caloriesGoal={300}
            />
            <div className="absolute top-0 right-0 text-zinc-500 text-xs flex items-center">
               调整目标 <ChevronRight className="w-3 h-3" />
            </div>
         </div>
      </div>

      {/* Start Workout */}
      <div className="mx-4 bg-[#1c1c1e] p-4 rounded-2xl">
         <div className="flex justify-between items-center mb-4">
            <span className="text-white font-medium">开始运动</span>
            <span className="text-zinc-500 text-xs flex items-center">运动锻炼记录 <ChevronRight className="w-3 h-3" /></span>
         </div>
         <div className="grid grid-cols-3 gap-3">
            {[
               { name: '去跑步', color: 'from-blue-600 to-blue-800', icon: '🏃' },
               { name: '去健走', color: 'from-emerald-600 to-emerald-800', icon: '🚶' },
               { name: '去骑行', color: 'from-purple-600 to-purple-800', icon: '🚴' }
            ].map((item) => (
               <div key={item.name} className={`h-24 rounded-xl bg-gradient-to-br ${item.color} p-3 flex flex-col justify-between relative overflow-hidden`}>
                  <span className="text-xs font-medium text-white/90 z-10">{item.name}</span>
                  <div className="text-2xl z-10">{item.icon}</div>
                  <div className="absolute bottom-2 right-2 text-white font-bold text-sm z-10">GO</div>
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-white/10 rounded-full blur-xl"></div>
               </div>
            ))}
         </div>
      </div>

      {/* Score */}
      <div className="mx-4 bg-[#1c1c1e] p-4 rounded-2xl flex items-center space-x-6">
          <div className="relative w-24 h-24">
             {/* Simple visual placeholder for the complex gauge in screenshot */}
             <svg viewBox="0 0 100 100">
               <circle cx="50" cy="50" r="40" stroke="#333" strokeWidth="8" fill="none" />
               <circle cx="50" cy="50" r="40" stroke="#f97316" strokeWidth="8" fill="none" strokeDasharray="251" strokeDashoffset="251" strokeLinecap="round" />
             </svg>
             <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-white font-bold text-xl">--</span>
                <span className="text-[10px] text-zinc-500">得分</span>
             </div>
          </div>
          <div>
             <div className="text-xl font-medium text-white mb-1">无数据</div>
             <div className="text-sm text-zinc-500">请佩戴戒指监测运动</div>
          </div>
      </div>
      
      {/* List items */}
      <div className="mx-4 bg-[#1c1c1e] rounded-2xl divide-y divide-zinc-800">
         {['活动小时数评估', '有益活动评估', '运动锻炼量评估', '运动锻炼频率评估'].map(text => (
            <div key={text} className="p-4 flex justify-between items-center">
               <span className="text-zinc-400 text-sm">{text}</span>
               <span className="text-zinc-600">--</span>
            </div>
         ))}
      </div>
    </div>
  );

  const renderMineTab = () => (
    <div className="space-y-4 pb-24">
      {/* Header */}
      <div className="px-4 py-6 flex items-center space-x-4">
         <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center border-2 border-zinc-700">
            <User className="w-8 h-8 text-zinc-500" />
         </div>
         <div>
            <div className="text-xl font-bold text-white">登录/注册</div>
            <div className="text-sm text-zinc-500 mt-1">Hi, 很开心见到你！</div>
         </div>
      </div>

      {/* Device Card */}
      <div className="bg-[#1c1c1e] rounded-2xl p-4 flex justify-between items-center mx-4">
        <div>
          <div className="text-zinc-400 text-xs mb-1">我的戒指</div>
          <div className="text-white text-lg font-medium">暂未添加</div>
          <div className="text-zinc-500 text-xs">去添加体验更多精彩吧！</div>
        </div>
        <button className="bg-[#3b82f6] text-white px-5 py-2 rounded-full text-sm font-medium">
          去添加
        </button>
      </div>

      {/* Help Banner */}
      <div className="mx-4 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl p-4 flex justify-between items-center shadow-lg shadow-blue-900/20">
         <div>
            <div className="text-white font-bold text-lg">使用帮助</div>
            <div className="text-blue-100 text-xs mt-1">FAQ、产品手册</div>
         </div>
         <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <HelpCircle className="w-6 h-6 text-white" />
         </div>
      </div>

      {/* AI Coach Integration - Added to Mine tab */}
      <div className="mx-4 bg-[#1c1c1e] rounded-2xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Settings className="w-5 h-5 text-indigo-500" />
            <span className="text-white font-medium">AI 健康教练</span>
          </div>
          <AICoach metrics={metrics || generateMockData()} />
      </div>

      {/* Settings List */}
      <div className="mx-4">
         <div className="text-xs text-zinc-500 mb-2 ml-2">App设置</div>
         <div className="bg-[#1c1c1e] rounded-2xl divide-y divide-zinc-800">
            {[
               { icon: Globe, text: 'App语言', val: '跟随系统' },
               { icon: Ruler, text: '单位设置', val: '' },
               { icon: Share2, text: '数据分享到Health Connect', val: '' },
               { icon: Menu, text: '更多', val: '' },
            ].map((item) => (
               <div key={item.text} className="p-4 flex items-center justify-between active:bg-zinc-800/50 transition-colors">
                  <div className="flex items-center space-x-3">
                     <item.icon className="w-5 h-5 text-white" />
                     <span className="text-white text-sm">{item.text}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                     {item.val && <span className="text-zinc-500 text-sm">{item.val}</span>}
                     <ChevronRight className="w-4 h-4 text-zinc-600" />
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-indigo-500/30">
      {/* Top Header */}
      <header className="fixed top-0 w-full z-40 bg-black/90 backdrop-blur-md px-4 pt-4 pb-2 flex justify-between items-center">
         {activeTab === Tab.STATUS ? (
           <>
              <div className="flex-1"></div>
              <div className="flex flex-col items-center">
                  <h1 className="text-xl font-bold tracking-widest">AIZO RING</h1>
                  <span className="text-[10px] text-zinc-400 mt-0.5">暂无设备</span>
              </div>
              <div className="flex-1 flex justify-end">
                  <button className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center">
                     <Plus className="w-5 h-5 text-white" />
                  </button>
              </div>
           </>
         ) : (
           <h1 className="text-xl font-bold tracking-wide">
             {activeTab === Tab.SLEEP && '睡眠管理'}
             {activeTab === Tab.FITNESS && '运动健身'}
           </h1>
         )}
      </header>

      {/* Main Content */}
      <main className="pt-20">
        {activeTab === Tab.STATUS && renderStatusTab()}
        {activeTab === Tab.SLEEP && renderSleepTab()}
        {activeTab === Tab.FITNESS && renderFitnessTab()}
        {activeTab === Tab.MINE && renderMineTab()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-[#161618] border-t border-zinc-800 pb-safe pt-2 px-6 pb-6 z-50">
        <div className="flex justify-between items-center">
           {[
             { id: Tab.STATUS, icon: Home, label: '状态' },
             { id: Tab.SLEEP, icon: Moon, label: '睡眠' },
             { id: Tab.FITNESS, icon: Flame, label: '健身' },
             { id: Tab.MINE, icon: User, label: '我的' },
           ].map((item) => (
             <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center space-y-1 w-16 transition-colors duration-200 ${activeTab === item.id ? 'text-[#3b82f6]' : 'text-zinc-600'}`}
              >
                <item.icon className={`w-6 h-6 ${activeTab === item.id ? 'fill-current' : ''}`} strokeWidth={2} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
           ))}
        </div>
      </nav>

      {/* Device Modal Placeholder */}
      {showDeviceMenu && (
         <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4">
            <div className="bg-[#1c1c1e] w-full max-w-sm rounded-3xl p-6 relative">
               <button onClick={() => setShowDeviceMenu(false)} className="absolute top-4 right-4 text-zinc-400">✕</button>
               <h3 className="text-lg font-bold mb-6 text-center">添加设备</h3>
               <RingVisualizer status="syncing" batteryLevel={0} />
               <p className="text-center text-zinc-500 mt-6 text-sm">正在搜索附近的 AIZO Ring...</p>
            </div>
         </div>
      )}
    </div>
  );
};

export default App;