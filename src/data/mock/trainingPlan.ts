export interface Drill {
  name: string;
  duration: string;
  description: string;
  focus: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface DayPlan {
  day: string;
  type: 'on-court' | 'fitness' | 'rest' | 'match';
  drills: Drill[];
}

export const weeklyPlan: DayPlan[] = [
  {
    day: 'Monday',
    type: 'on-court',
    drills: [
      {
        name: 'Cross-Court Backhand Rally',
        duration: '20 min',
        description: 'Rally cross-court backhands with a partner. Focus on keeping the ball below net height with consistent depth. Aim for the area between the service line and baseline.',
        focus: 'backhand',
        difficulty: 'intermediate',
      },
      {
        name: 'Serve Placement Targets',
        duration: '15 min',
        description: 'Place 3 targets (cones or towels) on the service box: wide, body, and T. Hit 10 serves to each target. Track your accuracy percentage.',
        focus: 'serve',
        difficulty: 'intermediate',
      },
      {
        name: 'Approach Shot to Volley',
        duration: '15 min',
        description: 'Start at the baseline. Hit an approach shot deep to the corner, close to net, and finish with a volley. Practice both forehand and backhand approaches.',
        focus: 'movement',
        difficulty: 'intermediate',
      },
    ],
  },
  {
    day: 'Tuesday',
    type: 'fitness',
    drills: [
      {
        name: 'Court Sprint Intervals',
        duration: '25 min',
        description: 'Sprint baseline to net and back. 10 reps with 30-second rest. Then side-to-side doubles alley sprints, 10 reps. Focus on explosive first step and deceleration.',
        focus: 'stamina',
        difficulty: 'intermediate',
      },
      {
        name: 'Core and Rotation Work',
        duration: '20 min',
        description: 'Medicine ball rotational throws (3x12 each side), planks (3x45sec), Russian twists (3x20). These directly translate to racquet head speed and shot power.',
        focus: 'forehand',
        difficulty: 'beginner',
      },
    ],
  },
  {
    day: 'Wednesday',
    type: 'on-court',
    drills: [
      {
        name: 'Consistency Challenge',
        duration: '20 min',
        description: 'Rally with a partner and count consecutive shots over the net. Goal: reach 50 in a row. If you miss, restart. This builds mental focus and reduces unforced errors.',
        focus: 'consistency',
        difficulty: 'intermediate',
      },
      {
        name: 'Return of Serve Practice',
        duration: '15 min',
        description: 'Stand 2 feet inside the baseline to receive serves. Focus on a compact swing and blocking the return deep. Practice reading the toss to anticipate serve direction.',
        focus: 'backhand',
        difficulty: 'intermediate',
      },
      {
        name: 'Point Construction Patterns',
        duration: '15 min',
        description: 'Practice the "serve wide, hit to open court" pattern. Then practice "deep to backhand, short angle forehand" pattern. Play out points starting from these setups.',
        focus: 'consistency',
        difficulty: 'advanced',
      },
    ],
  },
  {
    day: 'Thursday',
    type: 'rest',
    drills: [
      {
        name: 'Active Recovery',
        duration: '30 min',
        description: 'Light jogging, stretching, and foam rolling. Focus on hip flexors, shoulders, and forearms. Watch match footage to study point construction patterns.',
        focus: 'stamina',
        difficulty: 'beginner',
      },
    ],
  },
  {
    day: 'Friday',
    type: 'on-court',
    drills: [
      {
        name: 'Forehand Power Development',
        duration: '20 min',
        description: 'Feed balls to the forehand side. Focus on full hip rotation, early racquet preparation, and a high follow-through. Aim for depth, not just speed.',
        focus: 'forehand',
        difficulty: 'intermediate',
      },
      {
        name: 'Serve and Volley Patterns',
        duration: '15 min',
        description: 'Serve and follow to net on every first serve. Practice the split-step at the service line and volley deep. Then close for the put-away volley.',
        focus: 'serve',
        difficulty: 'advanced',
      },
      {
        name: 'Movement Shadow Drill',
        duration: '10 min',
        description: 'Without a ball, have a partner point to corners. Sprint to each corner with proper footwork, shadow swing, and recover to center. 6 sets of 1 minute.',
        focus: 'movement',
        difficulty: 'intermediate',
      },
    ],
  },
  {
    day: 'Saturday',
    type: 'match',
    drills: [
      {
        name: 'Practice Match',
        duration: '60-90 min',
        description: 'Play a full practice set or match. Focus on implementing the patterns you practiced this week. Track your first-serve percentage and unforced errors mentally.',
        focus: 'consistency',
        difficulty: 'intermediate',
      },
    ],
  },
  {
    day: 'Sunday',
    type: 'rest',
    drills: [
      {
        name: 'Full Rest Day',
        duration: 'All day',
        description: 'Complete rest. Light stretching if needed. Hydrate well and prepare mentally for next week. Review your Kinesis stats and set goals for the coming week.',
        focus: 'stamina',
        difficulty: 'beginner',
      },
    ],
  },
];
