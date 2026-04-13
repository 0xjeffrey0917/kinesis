export function getReadiness(score: number): { label: string; color: string; emoji: string } {
  if (score >= 70) return { label: 'Ready to Train', color: 'text-accent-green', emoji: '🟢' };
  if (score >= 50) return { label: 'Moderate', color: 'text-accent-yellow', emoji: '🟡' };
  return { label: 'Recovery Recommended', color: 'text-accent-red', emoji: '🔴' };
}

export function getScoreChange(current: number, previous: number): { value: number; direction: 'up' | 'down' | 'same' } {
  const diff = current - previous;
  if (diff > 0) return { value: diff, direction: 'up' };
  if (diff < 0) return { value: Math.abs(diff), direction: 'down' };
  return { value: 0, direction: 'same' };
}

export function getAiInterpretation(scores: { [key: string]: number }): string {
  const entries = Object.entries(scores);
  const sorted = entries.sort((a, b) => a[1] - b[1]);
  const weakest = sorted[0];
  const strongest = sorted[sorted.length - 1];

  const weakLabels: Record<string, string> = {
    forehand: 'forehand technique',
    backhand: 'backhand consistency',
    serve: 'serve placement',
    movement: 'court movement',
    stamina: 'stamina and endurance',
    consistency: 'shot consistency',
  };

  const drills: Record<string, string> = {
    forehand: 'cross-court forehand rallies',
    backhand: 'backhand slice and topspin drills',
    serve: 'serve placement target practice',
    movement: 'split-step and recovery footwork',
    stamina: 'high-intensity interval training on court',
    consistency: 'rally endurance drills with target zones',
  };

  return `Your ${weakLabels[strongest[0]] || strongest[0]} is your biggest strength at ${strongest[1]}/100. Focus on ${weakLabels[weakest[0]] || weakest[0]} (${weakest[1]}/100) this week — try ${drills[weakest[0]] || 'targeted practice'} to close the gap.`;
}

export function getNtrpRating(score: number): string {
  if (score >= 80) return '4.0';
  if (score >= 65) return '3.5';
  if (score >= 50) return '3.0';
  if (score >= 35) return '2.5';
  return '2.0';
}
