import React, { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { latestSession } from '../data/mock/tennisSessions';
import { useLanguage } from '../hooks/useLanguage';

interface Message {
  id: number;
  role: 'user' | 'coach';
  text: string;
}

const presetResponses: Record<string, string> = {
  'backhand': `Based on your data, your backhand scores average around ${latestSession.scores.backhand}/100, which is your weakest dimension.

1. **Slice floats under pressure** — When rallies go past 6 shots, your backhand error rate doubles.
2. **Topspin inconsistency** — Your backhand topspin RPM varies by 40% between sessions.

**What to do this week:**
- Cross-court backhand rally drill, 20 min daily.
- Wall drill for 10 min: continuous backhand topspin shots.
- During match play, hit backhand deep and center.`,

  'serve': `Your serve score is ${latestSession.scores.serve}/100.

1. **First serve placement is predictable** — 70% go to the same spot.
2. **Second serve needs variety** — 90% kick serves.

**Action items:**
- Toss consistency drill: 50 serves focusing on toss placement.
- Practice slice serve wide from deuce side.
- Mix in flat second serves at 80% power.`,

  'improve': `You've improved from ${latestSession.compositeScore - 15} to ${latestSession.compositeScore} over 2 months. Priority ranking:

1. **Consistency (${latestSession.scores.consistency}/100)** — Fewer errors = more wins at 3.0.
2. **Backhand (${latestSession.scores.backhand}/100)** — Remove the liability.
3. **Movement (${latestSession.scores.movement}/100)** — Better positioning helps everything.`,

  'default': `Based on your data (score: ${latestSession.compositeScore}/100):

Strengths: forehand (${latestSession.scores.forehand}) and stamina (${latestSession.scores.stamina}). Growth areas: consistency (${latestSession.scores.consistency}) and backhand (${latestSession.scores.backhand}).

For NTRP 3.0, focus on reducing unforced errors over adding power. Want me to go deeper on any specific aspect?`,
};

function getCoachResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('backhand') || lower.includes('反手')) return presetResponses['backhand'];
  if (lower.includes('serve') || lower.includes('发球')) return presetResponses['serve'];
  if (lower.includes('improve') || lower.includes('better') || lower.includes('提高') || lower.includes('重点')) return presetResponses['improve'];
  return presetResponses['default'];
}

export default function CoachChat() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'coach',
      text: `Hi! I'm your Kinesis AI Coach. I've analyzed your 18 sessions.\n\nYour Tennis Score is **${latestSession.compositeScore}/100** (NTRP 3.0). Ask me about any aspect of your game.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now(), role: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'coach', text: getCoachResponse(input) }]);
      setIsTyping(false);
    }, 1200);
  };

  const suggestions = [t('coach.suggestion1'), t('coach.suggestion2'), t('coach.suggestion3')];

  return (
    <div className="max-w-3xl h-[calc(100vh-8rem)] md:h-[calc(100vh-4rem)] flex flex-col">
      <div className="mb-3 md:mb-4">
        <h2 className="text-xl md:text-2xl font-bold mb-1">{t('coach.title')}</h2>
        <p className="text-gray-400 text-xs md:text-sm">{t('coach.subtitle')}</p>
      </div>

      <div className="flex-1 bg-navy-900 rounded-2xl border border-navy-700 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-3 md:space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[90%] md:max-w-[85%] rounded-2xl px-4 md:px-5 py-2.5 md:py-3 text-xs md:text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user' ? 'bg-electric-500 text-white' : 'bg-navy-800 text-gray-200'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-navy-800 rounded-2xl px-4 py-2.5 text-xs md:text-sm text-gray-400">{t('coach.analyzing')}</div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {messages.length <= 1 && (
          <div className="px-4 md:px-6 pb-2 flex gap-2 flex-wrap">
            {suggestions.map((s) => (
              <button key={s} onClick={() => setInput(s)}
                className="px-2.5 md:px-3 py-1 md:py-1.5 rounded-lg text-[10px] md:text-xs bg-navy-800 text-gray-400 hover:text-white hover:bg-navy-700 transition-colors"
              >{s}</button>
            ))}
          </div>
        )}

        <div className="p-3 md:p-4 border-t border-navy-700">
          <div className="flex gap-2 md:gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t('coach.placeholder')}
              className="flex-1 bg-navy-800 border border-navy-600 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-electric-500 transition-colors"
            />
            <button onClick={handleSend} className="bg-electric-500 hover:bg-electric-400 rounded-xl px-3 md:px-4 py-2.5 md:py-3 transition-colors">
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
