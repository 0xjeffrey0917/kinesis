import React from 'react';
import { allSports, SportConfig } from '../../data/config/sports';

interface SportTabsProps {
  activeSport: SportConfig;
  onChange: (sport: SportConfig) => void;
}

export default function SportTabs({ activeSport, onChange }: SportTabsProps) {
  return (
    <div className="flex gap-1 bg-navy-900 rounded-xl p-1">
      {allSports.map((sport) => {
        const isActive = sport.id === activeSport.id;
        return (
          <button
            key={sport.id}
            onClick={() => onChange(sport)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              isActive
                ? 'bg-electric-500 text-white shadow-lg shadow-electric-500/25'
                : 'text-gray-400 hover:text-white hover:bg-navy-800'
            }`}
          >
            <span>{sport.icon}</span>
            {sport.name}
          </button>
        );
      })}
    </div>
  );
}
