import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, Heart } from 'lucide-react';
import ScoreCard from '../components/common/ScoreCard';
import { tennisSessions, latestSession, previousSession } from '../data/mock/tennisSessions';
import { getReadiness, getScoreChange, getAiInterpretation } from '../utils/scoring';
import { useLanguage } from '../hooks/useLanguage';

export default function Dashboard() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const score = latestSession.compositeScore;
  const readiness = getReadiness(score);
  const change = getScoreChange(score, previousSession.compositeScore);
  const aiText = getAiInterpretation(latestSession.scores);

  const totalSessions = tennisSessions.length;
  const totalHours = Math.round(tennisSessions.reduce((sum, s) => sum + s.duration, 0) / 60);
  const firstScore = tennisSessions[0].compositeScore;
  const improvementPct = Math.round(((score - firstScore) / firstScore) * 100);

  let streak = 1;
  for (let i = tennisSessions.length - 1; i > 0; i--) {
    const curr = new Date(tennisSessions[i].date).getTime();
    const prev = new Date(tennisSessions[i - 1].date).getTime();
    if ((curr - prev) / (1000 * 60 * 60 * 24) <= 4) {
      streak++;
    } else {
      break;
    }
  }

  const recentSessions = tennisSessions.slice(-5).reverse();

  return (
    <div className="max-w-6xl">
      <div className="mb-6 md:mb-8">
        <h2 className="text-xl md:text-2xl font-bold mb-1">{t('dashboard.title')}</h2>
        <p className="text-gray-400 text-xs md:text-sm">{t('dashboard.subtitle')}</p>
      </div>

      <div className="bg-navy-900 rounded-2xl p-5 md:p-8 border border-navy-700 mb-4 md:mb-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2 md:mb-3">{t('dashboard.tennisScore')}</p>
            <div className="flex items-end gap-2 md:gap-3 mb-2 md:mb-3">
              <span className="text-5xl md:text-6xl font-bold">{score}</span>
              <span className="text-gray-500 text-base md:text-lg mb-1 md:mb-2">/ 100</span>
              {change.direction !== 'same' && (
                <span className={`text-sm md:text-lg font-medium mb-1 md:mb-2 ${change.direction === 'up' ? 'text-accent-green' : 'text-accent-red'}`}>
                  {change.direction === 'up' ? '↑' : '↓'} {change.value} {t('common.pts')}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mb-3 md:mb-4">
              <span className="text-lg">{readiness.emoji}</span>
              <span className={`text-sm font-medium ${readiness.color}`}>{readiness.label}</span>
              <span className="text-xs text-gray-500 ml-2 md:hidden">NTRP 3.0</span>
            </div>
            <p className="text-xs md:text-sm text-gray-300 max-w-xl leading-relaxed">{aiText}</p>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-xs text-gray-500 mb-1">{t('dashboard.currentLevel')}</p>
            <p className="text-2xl font-bold text-electric-400">NTRP 3.0</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
        <ScoreCard label={t('dashboard.totalSessions')} value={totalSessions} subtitle={t('dashboard.last2Months')} />
        <ScoreCard label={t('dashboard.totalHours')} value={`${totalHours}h`} subtitle={t('dashboard.onCourt')} />
        <ScoreCard label={t('dashboard.improvement')} value={`+${improvementPct}%`} subtitle={t('dashboard.sinceFirst')} />
        <ScoreCard label={t('dashboard.weeklyStreak')} value={`${streak} ${t('dashboard.sessions')}`} subtitle={t('dashboard.keepGoing')} />
      </div>

      <div className="bg-navy-900 rounded-2xl border border-navy-700 p-4 md:p-6">
        <h3 className="text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3 md:mb-4">{t('dashboard.recentSessions')}</h3>
        <div className="space-y-2 md:space-y-3">
          {recentSessions.map((session) => {
            const sessionReadiness = getReadiness(session.compositeScore);
            return (
              <button
                key={session.id}
                onClick={() => navigate(`/session/${session.id}`)}
                className="w-full flex items-center justify-between p-3 md:p-4 rounded-xl bg-navy-800 hover:bg-navy-700 transition-colors text-left"
              >
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="text-base md:text-lg">{sessionReadiness.emoji}</div>
                  <div>
                    <p className="text-xs md:text-sm font-medium">{new Date(session.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                    <p className="text-[10px] md:text-xs text-gray-500">{session.duration} {t('common.min')} · {session.totalSwings} swings</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 md:gap-6 text-xs md:text-sm">
                  <div className="hidden sm:flex items-center gap-1.5 text-gray-400">
                    <Heart size={14} />
                    <span>{session.avgHeartRate} {t('common.bpm')}</span>
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5 text-gray-400">
                    <Flame size={14} />
                    <span>{session.calories} {t('common.cal')}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-base md:text-lg font-bold">{session.compositeScore}</span>
                    <span className="text-gray-500 text-[10px] md:text-xs ml-1">/ 100</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
