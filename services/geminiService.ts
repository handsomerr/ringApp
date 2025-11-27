import { GoogleGenAI } from "@google/genai";
import { HealthMetrics } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateHealthInsight = async (metrics: HealthMetrics, prompt: string): Promise<string> => {
  try {
    const context = `
      你通过 AIZO 智能戒指的数据来担任用户的健康教练。
      当前用户健康数据：
      - 身体恢复分 (Readiness): ${metrics.readinessScore}/100
      - 睡眠评分 (Sleep): ${metrics.sleepScore}/100
      - HRV: ${metrics.hrv} ms
      - 静息心率: ${metrics.heartRate} bpm
      - 血氧: ${metrics.spo2}%
      - 步数: ${metrics.steps}
      - 消耗: ${metrics.calories} kcal
      - 体温偏差: ${metrics.bodyTempDeviation}°C
    `;

    const fullPrompt = `${context}\n\n用户问题: ${prompt}\n\n请用中文回答，简短、科学且语气友好，100字以内。`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
    });

    return response.text || "暂时无法生成建议，请稍后再试。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "网络连接异常，无法获取智能建议。";
  }
};

export const analyzeDailySummary = async (metrics: HealthMetrics): Promise<string> => {
   try {
    const context = `
      分析 AIZO Ring 的今日健康数据。
      - 恢复分: ${metrics.readinessScore}
      - 睡眠分: ${metrics.sleepScore}
      - HRV: ${metrics.hrv}
      - 步数: ${metrics.steps}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${context}\n\n请用中文给出一句简短的健康状态总结和一条建议（总共不超过30个字）。`,
    });

    return response.text || "数据分析中...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "无法获取分析数据";
  }
}