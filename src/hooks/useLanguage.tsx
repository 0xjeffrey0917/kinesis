import React, { createContext, useContext, useState } from 'react';

export type Lang = 'en' | 'zh';

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Lang, string>> = {
  // Nav
  'nav.dashboard': { en: 'Dashboard', zh: '仪表盘' },
  'nav.analysis': { en: 'Analysis', zh: '分析' },
  'nav.progress': { en: 'Progress', zh: '进步' },
  'nav.plan': { en: 'Plan', zh: '训练计划' },
  'nav.coach': { en: 'Coach', zh: 'AI 教练' },

  // Dashboard
  'dashboard.title': { en: 'Dashboard', zh: '仪表盘' },
  'dashboard.subtitle': { en: 'Your tennis performance overview', zh: '你的网球表现概览' },
  'dashboard.tennisScore': { en: 'Tennis Score', zh: '网球得分' },
  'dashboard.currentLevel': { en: 'Current Level', zh: '当前水平' },
  'dashboard.readyToTrain': { en: 'Ready to Train', zh: '可以训练' },
  'dashboard.moderate': { en: 'Moderate', zh: '一般' },
  'dashboard.recoveryRecommended': { en: 'Recovery Recommended', zh: '建议恢复' },
  'dashboard.totalSessions': { en: 'Total Sessions', zh: '总训练次数' },
  'dashboard.totalHours': { en: 'Total Hours', zh: '总时长' },
  'dashboard.improvement': { en: 'Improvement', zh: '提升幅度' },
  'dashboard.weeklyStreak': { en: 'Weekly Streak', zh: '连续训练' },
  'dashboard.last2Months': { en: 'Last 2 months', zh: '近两个月' },
  'dashboard.onCourt': { en: 'On court', zh: '球场上' },
  'dashboard.sinceFirst': { en: 'Since first session', zh: '自首次训练' },
  'dashboard.keepGoing': { en: 'Keep it going!', zh: '继续保持！' },
  'dashboard.recentSessions': { en: 'Recent Sessions', zh: '最近训练' },
  'dashboard.sessions': { en: 'sessions', zh: '次训练' },

  // Session Analysis
  'session.title': { en: 'Session Analysis', zh: '训练分析' },
  'session.sessionScore': { en: 'Session Score', zh: '训练得分' },
  'session.demoNote': { en: 'Showing demo data for', zh: '展示演示数据 —' },
  'session.samePlatform': { en: '— same platform, different sport metrics', zh: '同一平台，不同运动指标' },
  'session.duration': { en: 'Duration', zh: '时长' },
  'session.swings': { en: 'Swings', zh: '挥拍' },
  'session.avgHR': { en: 'Avg HR', zh: '平均心率' },
  'session.calories': { en: 'Calories', zh: '卡路里' },
  'session.fhBh': { en: 'FH/BH', zh: '正/反' },
  'session.radar': { en: 'Performance Radar', zh: '表现雷达图' },
  'session.dimensions': { en: 'Dimension Scores', zh: '各维度得分' },
  'session.solidDashed': { en: 'Solid = current · Dashed = previous', zh: '实线 = 本次 · 虚线 = 上次' },
  'session.aiAnalysis': { en: 'AI Coach Analysis', zh: 'AI 教练分析' },
  'session.didWell': { en: 'What You Did Well', zh: '做得好的' },
  'session.toImprove': { en: 'Areas for Improvement', zh: '需要改进的' },
  'session.drills': { en: 'Recommended Drills', zh: '推荐练习' },
  'session.back': { en: 'Back', zh: '返回' },

  // Progress
  'progress.title': { en: 'Progress', zh: '进步趋势' },
  'progress.subtitle': { en: 'Track your improvement over time', zh: '追踪你的进步轨迹' },
  'progress.scoreTrend': { en: 'Tennis Score Trend', zh: '网球得分趋势' },
  'progress.dimTrend': { en: 'Dimension Trend', zh: '各维度趋势' },
  'progress.selectDim': { en: 'Select a dimension above to view its trend', zh: '选择上方维度查看趋势' },
  'progress.records': { en: 'Personal Records', zh: '个人记录' },
  'progress.bestScore': { en: 'Best Score', zh: '最高分' },
  'progress.longestSession': { en: 'Longest Session', zh: '最长训练' },
  'progress.mostSwings': { en: 'Most Swings', zh: '最多挥拍' },
  'progress.strongest': { en: 'Strongest', zh: '最强项' },
  'progress.monthly': { en: 'Monthly Summary', zh: '月度总结' },
  'progress.sessionCount': { en: 'Sessions', zh: '训练次数' },
  'progress.avgScore': { en: 'Avg Score', zh: '平均得分' },
  'progress.totalHours': { en: 'Total Hours', zh: '总时长' },
  'progress.vs': { en: 'vs', zh: '对比' },

  // Training Plan
  'plan.title': { en: 'AI Training Plan', zh: 'AI 训练计划' },
  'plan.subtitle': { en: 'Personalized weekly plan', zh: '个性化周计划' },
  'plan.level': { en: 'Level', zh: '水平' },
  'plan.aiRec': { en: 'AI Recommendation:', zh: 'AI 建议：' },
  'plan.aiRecText': {
    en: 'Based on your recent sessions, your backhand and consistency are the biggest areas for improvement. This week\'s plan emphasizes cross-court backhand drills and rally endurance.',
    zh: '根据你最近的训练数据，反手和稳定性是最大的提升空间。本周计划侧重反手斜线练习和回合耐力训练。',
  },
  'plan.onCourt': { en: 'On Court', zh: '场上训练' },
  'plan.fitness': { en: 'Fitness', zh: '体能' },
  'plan.rest': { en: 'Rest', zh: '休息' },
  'plan.matchPlay': { en: 'Match Play', zh: '实战' },
  'plan.activity': { en: 'activity', zh: '项' },
  'plan.activities': { en: 'activities', zh: '项' },

  // Coach Chat
  'coach.title': { en: 'AI Coach', zh: 'AI 教练' },
  'coach.subtitle': { en: 'Personalized advice from your data', zh: '基于你的数据给出个性化建议' },
  'coach.placeholder': { en: 'Ask your AI coach...', zh: '问问 AI 教练...' },
  'coach.analyzing': { en: 'Analyzing your data...', zh: '正在分析你的数据...' },
  'coach.suggestion1': { en: 'How do I improve my backhand?', zh: '怎么提高反手？' },
  'coach.suggestion2': { en: 'What should I focus on?', zh: '我应该重点练什么？' },
  'coach.suggestion3': { en: 'Analyze my serve', zh: '分析我的发球' },

  // Dimensions
  'dim.forehand': { en: 'Forehand', zh: '正手' },
  'dim.backhand': { en: 'Backhand', zh: '反手' },
  'dim.serve': { en: 'Serve', zh: '发球' },
  'dim.movement': { en: 'Movement', zh: '移动' },
  'dim.stamina': { en: 'Stamina', zh: '体能' },
  'dim.consistency': { en: 'Consistency', zh: '稳定性' },

  // Days
  'day.Monday': { en: 'Monday', zh: '周一' },
  'day.Tuesday': { en: 'Tuesday', zh: '周二' },
  'day.Wednesday': { en: 'Wednesday', zh: '周三' },
  'day.Thursday': { en: 'Thursday', zh: '周四' },
  'day.Friday': { en: 'Friday', zh: '周五' },
  'day.Saturday': { en: 'Saturday', zh: '周六' },
  'day.Sunday': { en: 'Sunday', zh: '周日' },

  // Common
  'common.min': { en: 'min', zh: '分钟' },
  'common.bpm': { en: 'bpm', zh: 'bpm' },
  'common.cal': { en: 'cal', zh: '卡' },
  'common.pts': { en: 'pts', zh: '分' },
};

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
