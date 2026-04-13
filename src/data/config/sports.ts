export interface DimensionConfig {
  key: string;
  label: string;
  labelZh: string;
  description: string;
}

export interface SportConfig {
  id: string;
  name: string;
  icon: string;
  dimensions: DimensionConfig[];
  unit: string;
  scoreLabel: string;
}

export const tennisConfig: SportConfig = {
  id: 'tennis',
  name: 'Tennis',
  icon: '🎾',
  dimensions: [
    { key: 'forehand', label: 'Forehand', labelZh: '正手', description: 'Power, consistency, and depth of forehand shots' },
    { key: 'backhand', label: 'Backhand', labelZh: '反手', description: 'Power, consistency, and depth of backhand shots' },
    { key: 'serve', label: 'Serve', labelZh: '发球', description: 'Speed, accuracy, and placement of serves' },
    { key: 'movement', label: 'Movement', labelZh: '移动', description: 'Court coverage, reaction time, and recovery position' },
    { key: 'stamina', label: 'Stamina', labelZh: '体能', description: 'Heart rate zones, fatigue curve, and recovery' },
    { key: 'consistency', label: 'Consistency', labelZh: '稳定性', description: 'Shot variance, error rate, and rally length' },
  ],
  unit: 'NTRP',
  scoreLabel: 'Tennis Score',
};

export const runningConfig: SportConfig = {
  id: 'running',
  name: 'Running',
  icon: '🏃',
  dimensions: [
    { key: 'pace', label: 'Pace', labelZh: '配速', description: 'Average and split pace consistency' },
    { key: 'cadence', label: 'Cadence', labelZh: '步频', description: 'Steps per minute and rhythm' },
    { key: 'stride', label: 'Stride', labelZh: '步幅', description: 'Stride length and efficiency' },
    { key: 'endurance', label: 'Endurance', labelZh: '耐力', description: 'Ability to maintain pace over distance' },
    { key: 'form', label: 'Form', labelZh: '姿态', description: 'Body lean, arm swing, and ground contact' },
    { key: 'consistency', label: 'Consistency', labelZh: '稳定性', description: 'Pace variance and negative split ability' },
  ],
  unit: 'Level',
  scoreLabel: 'Run Score',
};

export const skiingConfig: SportConfig = {
  id: 'skiing',
  name: 'Skiing',
  icon: '⛷️',
  dimensions: [
    { key: 'turning', label: 'Turning', labelZh: '转弯', description: 'Turn initiation, edge angle, and completion' },
    { key: 'speedControl', label: 'Speed Control', labelZh: '速度控制', description: 'Speed management through terrain' },
    { key: 'balance', label: 'Balance', labelZh: '平衡', description: 'Fore-aft and lateral balance' },
    { key: 'carving', label: 'Carving', labelZh: '刻滑', description: 'Edge precision and arc consistency' },
    { key: 'jumping', label: 'Jumping', labelZh: '跳跃', description: 'Air time, landing stability' },
    { key: 'moguls', label: 'Moguls', labelZh: '蘑菇道', description: 'Bump absorption and line choice' },
  ],
  unit: 'Level',
  scoreLabel: 'Ski Score',
};

export const allSports: SportConfig[] = [tennisConfig, runningConfig, skiingConfig];
