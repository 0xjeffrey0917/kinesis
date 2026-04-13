import React, { useState } from 'react';
import TrendChart from '../components/common/TrendChart';
import { tennisSessions } from '../data/mock/tennisSessions';
import { tennisConfig } from '../data/config/sports';
import { useLanguage } from '../hooks/useLanguage';

export default function Progress() {
  const [selectedDimension, setSelectedDimension] = useState<string | null>(null);
  const { t, lang } = useLanguage();

  const compositeTrend = tennisSessions.map((s) => ({ date: s.date, value: s.compositeScore }));

  const dimensionTrend = selectedDimension
    ? tennisSessions.map((s) => ({ date: s.date, value: s.scores[selectedDimension as keyof typeof s.scores] }))
    : null;

  const bestScore = Math.max(...tennisSessions.map((s) => s.compositeScore));
  const longestSession = Math.max(...tennisSessions.map((s) => s.duration));
  const mostSwings = Math.max(...tennisSessions.map((s) => s.totalSwings));
  const bestDimension = tennisConfig.dimensions.reduce((best, dim) => {
    const latest = tennisSessions[tennisSessions.length - 1].scores[dim.key as keyof typeof tennisSessions[0]['scores']];
    return latest > best.score ? { dim, score: latest } : best;
  }, { dim: tennisConfig.dimensions[0], score: 0 });

  const thisMonth = tennisSessions.filter((s) => new Date(s.date).getMonth() === 2);
  const lastMonth = tennisSessions.filter((s) => new Date(s.date).getMonth() === 1);

  return (
    <div className="max-w-6xl">
      <div className="mb-6 md:mb-8">
        <h2 className="text-xl md:text-2xl font-bold mb-1">{t('progress.title')}</h2>
        <p className="text-gray-400 text-xs md:text-sm">{t('progress.subtitle')}</p>
      </div>

      <div className="bg-navy-900 rounded-2xl p-4 md:p-6 border border-navy-700 mb-4 md:mb-6">
        <h3 className="text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3 md:mb-4">{t('progress.scoreTrend')}</h3>
        <TrendChart data={compositeTrend} label={t('dashboard.tennisScore')} height={220} />
      </div>

      <div className="bg-navy-900 rounded-2xl p-4 md:p-6 border border-navy-700 mb-4 md:mb-6">
        <h3 className="text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3 md:mb-4">{t('progress.dimTrend')}</h3>
        <div className="flex gap-2 mb-3 md:mb-4 flex-wrap">
          {tennisConfig.dimensions.map((dim) => (
            <button
              key={dim.key}
              onClick={() => setSelectedDimension(selectedDimension === dim.key ? null : dim.key)}
              className={`px-2.5 md:px-3 py-1 md:py-1.5 rounded-lg text-[10px] md:text-xs font-medium transition-all ${
                selectedDimension === dim.key ? 'bg-electric-500 text-white' : 'bg-navy-800 text-gray-400 hover:text-white'
              }`}
            >
              {lang === 'zh' ? dim.labelZh : dim.label}
            </button>
          ))}
        </div>
        {dimensionTrend ? (
          <TrendChart
            data={dimensionTrend}
            label={tennisConfig.dimensions.find((d) => d.key === selectedDimension)?.[lang === 'zh' ? 'labelZh' : 'label'] || ''}
            color="#a855f7"
            height={200}
          />
        ) : (
          <div className="h-48 md:h-60 flex items-center justify-center text-gray-500 text-xs md:text-sm">{t('progress.selectDim')}</div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div className="bg-navy-900 rounded-2xl p-4 md:p-6 border border-navy-700">
          <h3 className="text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3 md:mb-4">{t('progress.records')}</h3>
          <div className="space-y-3">
            {[
              { label: t('progress.bestScore'), value: bestScore, unit: '/ 100' },
              { label: t('progress.longestSession'), value: longestSession, unit: t('common.min') },
              { label: t('progress.mostSwings'), value: mostSwings, unit: '' },
              { label: t('progress.strongest'), value: `${lang === 'zh' ? bestDimension.dim.labelZh : bestDimension.dim.label} (${bestDimension.score})`, unit: '' },
            ].map((record) => (
              <div key={record.label} className="flex items-center justify-between py-1.5 border-b border-navy-700 last:border-0">
                <span className="text-xs md:text-sm text-gray-400">{record.label}</span>
                <span className="text-xs md:text-sm font-bold">{record.value} <span className="text-gray-500 font-normal">{record.unit}</span></span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-navy-900 rounded-2xl p-4 md:p-6 border border-navy-700">
          <h3 className="text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3 md:mb-4">{t('progress.monthly')}</h3>
          <div className="space-y-3">
            {[
              { label: t('progress.sessionCount'), value: thisMonth.length, prev: lastMonth.length },
              {
                label: t('progress.avgScore'),
                value: thisMonth.length ? Math.round(thisMonth.reduce((s, x) => s + x.compositeScore, 0) / thisMonth.length) : '-',
                prev: lastMonth.length ? Math.round(lastMonth.reduce((s, x) => s + x.compositeScore, 0) / lastMonth.length) : '-',
              },
              {
                label: t('progress.totalHours'),
                value: thisMonth.length ? Math.round(thisMonth.reduce((s, x) => s + x.duration, 0) / 60) : 0,
                prev: lastMonth.length ? Math.round(lastMonth.reduce((s, x) => s + x.duration, 0) / 60) : 0,
              },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between py-1.5 border-b border-navy-700 last:border-0">
                <span className="text-xs md:text-sm text-gray-400">{item.label}</span>
                <div className="text-right">
                  <span className="text-xs md:text-sm font-bold">{item.value}</span>
                  <span className="text-[10px] md:text-xs text-gray-500 ml-1.5">{t('progress.vs')} {item.prev}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
