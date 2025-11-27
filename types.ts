export interface HeartRatePoint {
  time: string;
  value: number;
}

export interface SleepStage {
  name: string;
  value: number; // hours
  color: string;
}

export interface HealthMetrics {
  heartRate: number;
  hrv: number; // Heart Rate Variability
  spo2: number; // Blood Oxygen
  stressScore: number; // 0-100
  steps: number;
  calories: number;
  distance: number; // km
  sleepScore: number; // 0-100
  readinessScore: number; // 0-100
  bodyTempDeviation: number;
  hrHistory: HeartRatePoint[];
  spo2History: HeartRatePoint[];
  sleepStages: SleepStage[];
}

export enum Tab {
  STATUS = 'STATUS',
  SLEEP = 'SLEEP',
  FITNESS = 'FITNESS',
  MINE = 'MINE'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}