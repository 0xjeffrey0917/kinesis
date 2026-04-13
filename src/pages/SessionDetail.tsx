import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Zap, Heart, Flame, ArrowUp, ArrowDown } from 'lucide-react';
import RadarChart from '../components/common/RadarChart';
import SportTabs from '../components/common/SportTabs';
import { tennisConfig, SportConfig } from '../data/config/sports';
import { tennisSessions } from '../data/mock/tennisSessions';
import { runningSessions } from '../data/mock/runningsessions';
import { skiingSessions } from '../data/mock/skiingSessions';
import { getScoreChange } from '../utils/scoring';
import { useLanguage } from '../hooks/useLanguage';

const demoScores: Record<string, Record<string, number>> = {
  running: runningSessions[runningSessions.length - 1].scores,
  skiing: skiingSessions[skiingSessions.length - 1].scores,
};

export default function SessionDetail() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  const [activeSport, setActiveSport] = useState<SportConfig>(tennisConfig);

  const sessionIndex = tennisSessions.findIndex((s) => s.id === sessionId);
  const session = sessionIndex >= 0 ? tennisSessions[sessionIndex] : tennisSessions[tennisSessions.length - 1];
  const prevSession = sessionIndex > 0 ? tennisSessions[sessionIndex - 1] : undefined;

  const currentScores = activeSport.id === 'tennis' ? session.scores : demoScores[activeSport.id];
  const showTennisDetails = activeSport.id === 'tennis';

  const forehandRatio = Math.round((session.forehandCount / session.totalSwings) * 100);
  const backhandRatio = Math.round((session.backhandCount / session.totalSwings) * 100);

  return (
    <div className="max-w-6xl">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-4 md:mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        {t('session.back')}
      </button>

      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div>
          <h2 className="text-xl md:text-2xl font-bold mb-1">{t('session.title')}</h2>
          <p className="text-gray-400 text-xs md:text-sm">
            {new Date(session.date).toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </p>
        </div>
        <div className="text-right">
          <p className="text-3xl md:text-4xl font-bold">{session.compositeScore}</p>
          <p className="text-[10px] md:text-xs text-gray-500">{t('session.sessionScore')}</p>
        </div>
      </div>

      <div className="mb-4 md:mb-6 overflow-x-auto">
        <SportTabs activeSport={activeSport} onChange={setActiveSport} />
        {activeSport.id !== 'tennis' && (
          <p className="text-xs text-electric-400 mt-2">
            {t('session.demoNote')} {activeSport.name} {t('session.samePlatform')}
          </p>
        )}
      </div>

      <div className="grid grid-cols-3 md:grid-cols-5 gap-2 md:gap-4 mb-4 md:mb-6">
        {[
          { icon: Clock, label: t('session.duration'), value: `${session.duration}` },
          { icon: Zap, label: t('session.swings'), value: session.totalSwings },
          { icon: Heart, label: t('session.avgHR'), value: `${session.avgHeartRate}` },
          { icon: Flame, label: t('session.calories'), value: session.calories },
          { icon: Zap, label: t('session.fhBh'), value: `${forehandRatio}/${backhandRatio}%` },
        ].map((stat) => (
          <div key={stat.label} className="bg-navy-900 rounded-xl p-3 md:p-4 border border-navy-700">
            <div className="flex items-center gap-1.5 md:gap-2 mb-1 md:mb-2">
              <stat.icon size={12} className="text-gray-500" />
              <span className="text-[10px] md:text-xs text-gray-400">{stat.label}</span>
            </div>
            <p className="text-sm md:text-lg font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
        <div className="bg-navy-900 rounded-2xl p-4 md:p-6 border border-navy-700">
          <h3 className="text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3 md:mb-4">
            {t('session.radar')}
          </h3>
          <RadarChart
            dimensions={activeSport.dimensions}
            scores={currentScores}
            previousScores={showTennisDetails ? prevSession?.scores : undefined}
          />
          {showTennisDetails && prevSession && (
            <p className="text-[10px] md:text-xs text-gray-500 text-center mt-2">
              {t('session.solidDashed')}
            </p>
          )}
        </div>

        <div className="bg-navy-900 rounded-2xl p-4 md:p-6 border border-navy-700">
          <h3 className="text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3 md:mb-4">
            {t('session.dimensions')}
          </h3>
          <div className="space-y-4">
            {activeSport.dimensions.map((dim) => {
              const score = currentScores[dim.key] || 0;
              const prevScore = showTennisDetails && prevSession ? prevSession.scores[dim.key] : undefined;
              const change = prevScore ? getScoreChange(score, prevScore) : undefined;

              return (
                <div key={dim.key}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs md:text-sm">
                      {lang === 'zh' ? dim.labelZh : dim.label}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs md:text-sm font-bold">{score}</span>
                      {change && change.direction !== 'same' && (
                        <span className={`flex items-center gap-0.5 text-[10px] md:text-xs ${change.direction === 'up' ? 'text-accent-green' : 'text-accent-red'}`}>
                          {change.direction === 'up' ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
                          {change.value}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="w-full bg-navy-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-500"
                      style={{
                        width: `${score}%`,
                        backgroundColor: score >= 70 ? '#22c55e' : score >= 50 ? '#3b82f6' : '#eab308',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-navy-900 rounded-2xl p-4 md:p-6 border border-navy-700">
        <h3 className="text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3 md:mb-4">
          {t('session.aiAnalysis')}
        </h3>
        <div className="space-y-4 md:space-y-5">
          <div>
            <h4 className="text-accent-green text-xs md:text-sm font-medium mb-1.5 md:mb-2">{t('session.didWell')}</h4>
            <p className="text-gray-300 text-xs md:text-sm leading-relaxed">{session.aiSummary.strengths}</p>
          </div>
          <div>
            <h4 className="text-accent-yellow text-xs md:text-sm font-medium mb-1.5 md:mb-2">{t('session.toImprove')}</h4>
            <p className="text-gray-300 text-xs md:text-sm leading-relaxed">{session.aiSummary.improvements}</p>
          </div>
          <div>
            <h4 className="text-electric-400 text-xs md:text-sm font-medium mb-1.5 md:mb-2">{t('session.drills')}</h4>
            <p className="text-gray-300 text-xs md:text-sm leading-relaxed">{session.aiSummary.drills}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
