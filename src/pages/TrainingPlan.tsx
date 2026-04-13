import React, { useState } from 'react';
import { weeklyPlan } from '../data/mock/trainingPlan';
import { latestSession } from '../data/mock/tennisSessions';
import { getNtrpRating } from '../utils/scoring';
import { useLanguage } from '../hooks/useLanguage';

const focusColors: Record<string, string> = {
  forehand: 'bg-blue-500/20 text-blue-400',
  backhand: 'bg-purple-500/20 text-purple-400',
  serve: 'bg-cyan-500/20 text-cyan-400',
  movement: 'bg-green-500/20 text-green-400',
  stamina: 'bg-orange-500/20 text-orange-400',
  consistency: 'bg-yellow-500/20 text-yellow-400',
};

export default function TrainingPlan() {
  const [expandedDay, setExpandedDay] = useState<string>('Monday');
  const { t, lang } = useLanguage();
  const ntrp = getNtrpRating(latestSession.compositeScore);

  const typeColors: Record<string, { bg: string; text: string; label: string }> = {
    'on-court': { bg: 'bg-electric-500/15', text: 'text-electric-400', label: t('plan.onCourt') },
    fitness: { bg: 'bg-accent-purple/15', text: 'text-accent-purple', label: t('plan.fitness') },
    rest: { bg: 'bg-accent-green/15', text: 'text-accent-green', label: t('plan.rest') },
    match: { bg: 'bg-accent-yellow/15', text: 'text-accent-yellow', label: t('plan.matchPlay') },
  };

  return (
    <div className="max-w-6xl">
      <div className="flex items-start justify-between mb-6 md:mb-8">
        <div>
          <h2 className="text-xl md:text-2xl font-bold mb-1">{t('plan.title')}</h2>
          <p className="text-gray-400 text-xs md:text-sm">{t('plan.subtitle')}</p>
        </div>
        <div className="bg-navy-900 rounded-xl px-3 md:px-4 py-2 md:py-3 border border-navy-700 text-right">
          <p className="text-[10px] md:text-xs text-gray-500">{t('plan.level')}</p>
          <p className="text-lg md:text-xl font-bold text-electric-400">NTRP {ntrp}</p>
        </div>
      </div>

      <div className="bg-navy-900 rounded-2xl p-4 md:p-5 border border-electric-500/30 mb-4 md:mb-6">
        <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
          <span className="text-electric-400 font-medium">{t('plan.aiRec')} </span>
          {t('plan.aiRecText')}
        </p>
      </div>

      <div className="space-y-2 md:space-y-3">
        {weeklyPlan.map((day) => {
          const isExpanded = expandedDay === day.day;
          const typeStyle = typeColors[day.type];
          const dayLabel = t(`day.${day.day}`);

          return (
            <div key={day.day} className="bg-navy-900 rounded-2xl border border-navy-700 overflow-hidden">
              <button
                onClick={() => setExpandedDay(isExpanded ? '' : day.day)}
                className="w-full flex items-center justify-between p-4 md:p-5 text-left hover:bg-navy-800 transition-colors"
              >
                <div className="flex items-center gap-3 md:gap-4">
                  <span className="text-xs md:text-sm font-bold w-12 md:w-24">{lang === 'zh' ? dayLabel : dayLabel.slice(0, 3)}<span className="hidden md:inline">{lang === 'en' ? dayLabel.slice(3) : ''}</span></span>
                  <span className={`px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-medium ${typeStyle.bg} ${typeStyle.text}`}>
                    {typeStyle.label}
                  </span>
                </div>
                <div className="flex items-center gap-2 md:gap-3">
                  <span className="text-[10px] md:text-xs text-gray-500">{day.drills.length} {day.drills.length === 1 ? t('plan.activity') : t('plan.activities')}</span>
                  <span className="text-gray-500 transition-transform text-xs" style={{ transform: isExpanded ? 'rotate(180deg)' : '' }}>▾</span>
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 md:px-5 pb-4 md:pb-5 space-y-2 md:space-y-3">
                  {day.drills.map((drill, i) => (
                    <div key={i} className="bg-navy-800 rounded-xl p-3 md:p-4">
                      <div className="flex items-start justify-between mb-1.5 md:mb-2 gap-2">
                        <h4 className="text-xs md:text-sm font-medium">{drill.name}</h4>
                        <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
                          <span className={`px-1.5 md:px-2 py-0.5 rounded text-[10px] md:text-xs ${focusColors[drill.focus] || 'bg-navy-700 text-gray-400'}`}>
                            {lang === 'zh' ? t(`dim.${drill.focus}`) : drill.focus}
                          </span>
                          <span className="text-[10px] md:text-xs text-gray-500">{drill.duration}</span>
                        </div>
                      </div>
                      <p className="text-[11px] md:text-sm text-gray-400 leading-relaxed">{drill.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
