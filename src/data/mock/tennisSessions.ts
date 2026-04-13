export interface SessionScore {
  [key: string]: number;
  forehand: number;
  backhand: number;
  serve: number;
  movement: number;
  stamina: number;
  consistency: number;
}

export interface Session {
  id: string;
  date: string;
  duration: number; // minutes
  totalSwings: number;
  forehandCount: number;
  backhandCount: number;
  serveCount: number;
  avgHeartRate: number;
  maxHeartRate: number;
  calories: number;
  scores: SessionScore;
  compositeScore: number;
  aiSummary: {
    strengths: string;
    improvements: string;
    drills: string;
  };
}

function generateSession(index: number, total: number): Session {
  const baseDate = new Date('2026-02-10');
  const dayOffset = Math.floor((index / total) * 62); // spread over ~2 months
  const date = new Date(baseDate);
  date.setDate(date.getDate() + dayOffset);

  // Gradual improvement trend with noise
  const progress = index / total;
  const noise = () => (Math.random() - 0.5) * 8;

  const scores: SessionScore = {
    forehand: Math.round(Math.min(100, Math.max(0, 55 + progress * 18 + noise()))),
    backhand: Math.round(Math.min(100, Math.max(0, 40 + progress * 16 + noise()))),
    serve: Math.round(Math.min(100, Math.max(0, 45 + progress * 15 + noise()))),
    movement: Math.round(Math.min(100, Math.max(0, 50 + progress * 14 + noise()))),
    stamina: Math.round(Math.min(100, Math.max(0, 60 + progress * 12 + noise()))),
    consistency: Math.round(Math.min(100, Math.max(0, 35 + progress * 17 + noise()))),
  };

  const compositeScore = Math.round(
    Object.values(scores).reduce((a, b) => a + b, 0) / 6
  );

  const duration = Math.round(45 + Math.random() * 45);
  const totalSwings = Math.round(200 + Math.random() * 300);
  const forehandPct = 0.35 + Math.random() * 0.1;
  const backhandPct = 0.25 + Math.random() * 0.1;

  const aiSummaries = [
    {
      strengths: "Your forehand cross-court shots showed excellent depth today, consistently landing within 3 feet of the baseline. Topspin generation on the forehand side has improved noticeably, with an average RPM increase of about 15% compared to last month.",
      improvements: "Backhand slice tends to float when under pressure, especially on the ad side. Your second serve lacks variety — 90% were kick serves to the same spot. Try mixing in a slice serve wide to keep opponents guessing.",
      drills: "Recommended drills: (1) Cross-court backhand rally drill — 20 min, focus on keeping the ball below net height. (2) Serve placement drill — practice hitting 3 targets: wide, body, and T, alternating each serve. (3) Split-step timing drill — have a partner feed random shots while you focus on split-stepping before each stroke.",
    },
    {
      strengths: "Movement to the ball has improved significantly. Your split-step timing is becoming more consistent, and you're recovering to the center of the court faster after wide balls. Stamina held up well through the full session with no noticeable drop in shot quality in the final 15 minutes.",
      improvements: "Forehand approach shots are landing too short, giving opponents easy passing shots. Your net game needs work — volleys are being hit with too much wrist, causing inconsistency. Consider a more continental grip on volleys.",
      drills: "Recommended drills: (1) Approach shot drill — hit forehands from mid-court aiming deep to corners, then close to net. (2) Volley-volley-overhead sequence — 15 min with a partner feeding at the net. (3) Figure-8 footwork drill — improves lateral movement and recovery speed.",
    },
    {
      strengths: "Serve speed has increased to a consistent 95+ mph on first serves with good placement variety. Your ability to construct points from the baseline has improved — rallies are lasting longer, and you're choosing the right moment to go for winners rather than forcing early.",
      improvements: "Return of serve on the backhand side is a weakness. You're standing too far back, giving up court position. Consistency drops significantly when pushed to the backhand corner during long rallies — error rate doubles after the 8th ball in a rally.",
      drills: "Recommended drills: (1) Return of serve practice — stand 2 feet inside the baseline and block returns back deep. Focus on compact swing. (2) Backhand endurance drill — 50-ball rally drill, backhand only, with target zones. (3) Serve-and-volley pattern practice — serve wide, follow to net, put away the volley.",
    },
    {
      strengths: "Consistency score jumped this session — unforced errors were down 30% compared to your average. Your shot selection has matured; you're hitting to the open court more often and attempting low-percentage shots less frequently. The mental game is clicking.",
      improvements: "Stamina dipped in the second half — heart rate stayed elevated above 155 bpm for the last 20 minutes, and shot depth decreased by about 4 feet on average. Your forehand follow-through shortens when tired, reducing both spin and control.",
      drills: "Recommended drills: (1) High-intensity interval rally — 3-minute rallies with 1-minute rest, 8 sets. (2) Shadow swing drill when fatigued — practice full follow-through after sprints. (3) Deep ball target practice — aim for the area between the service line and baseline to build depth consistency.",
    },
  ];

  const summaryIndex = index % aiSummaries.length;

  return {
    id: `session-${String(index + 1).padStart(3, '0')}`,
    date: date.toISOString().split('T')[0],
    duration,
    totalSwings,
    forehandCount: Math.round(totalSwings * forehandPct),
    backhandCount: Math.round(totalSwings * backhandPct),
    serveCount: Math.round(totalSwings * (1 - forehandPct - backhandPct)),
    avgHeartRate: Math.round(125 + Math.random() * 25),
    maxHeartRate: Math.round(155 + Math.random() * 15),
    calories: Math.round(duration * (6 + Math.random() * 3)),
    scores,
    compositeScore,
    aiSummary: aiSummaries[summaryIndex],
  };
}

export const tennisSessions: Session[] = Array.from({ length: 18 }, (_, i) =>
  generateSession(i, 18)
);

export const latestSession = tennisSessions[tennisSessions.length - 1];
export const previousSession = tennisSessions[tennisSessions.length - 2];
