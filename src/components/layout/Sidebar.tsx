import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Activity, TrendingUp, Calendar, MessageCircle, Globe } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

const navItems = [
  { path: '/', labelKey: 'nav.dashboard', icon: LayoutDashboard },
  { path: '/session', labelKey: 'nav.analysis', icon: Activity },
  { path: '/progress', labelKey: 'nav.progress', icon: TrendingUp },
  { path: '/plan', labelKey: 'nav.plan', icon: Calendar },
  { path: '/coach', labelKey: 'nav.coach', icon: MessageCircle },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, setLang, t } = useLanguage();

  const toggleLang = () => setLang(lang === 'en' ? 'zh' : 'en');

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 bg-navy-900 border-r border-navy-700 flex-col z-50">
        <div className="p-6 border-b border-navy-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-electric-500 flex items-center justify-center text-lg font-bold">
              K
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">KINESIS</h1>
              <p className="text-xs text-gray-500 tracking-widest">SPORTS AI</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-electric-500/15 text-electric-400'
                    : 'text-gray-400 hover:text-white hover:bg-navy-800'
                }`}
              >
                <Icon size={18} />
                {t(item.labelKey)}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-navy-700 space-y-3">
          {/* Language Toggle */}
          <button
            onClick={toggleLang}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-navy-800 transition-all"
          >
            <Globe size={16} />
            <span>{lang === 'en' ? '中文' : 'English'}</span>
          </button>

          {/* Profile */}
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-navy-600 flex items-center justify-center text-sm">
              JW
            </div>
            <div>
              <p className="text-sm font-medium">Jeffrey</p>
              <p className="text-xs text-gray-500">NTRP 3.0</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-14 bg-navy-900 border-b border-navy-700 flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-electric-500 flex items-center justify-center text-sm font-bold">
            K
          </div>
          <span className="text-sm font-bold tracking-tight">KINESIS</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={toggleLang} className="text-gray-400 hover:text-white transition-colors flex items-center gap-1.5">
            <Globe size={14} />
            <span className="text-xs">{lang === 'en' ? '中文' : 'EN'}</span>
          </button>
          <div className="w-7 h-7 rounded-full bg-navy-600 flex items-center justify-center text-xs">
            JW
          </div>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-navy-900 border-t border-navy-700 flex items-center justify-around px-2 z-50 pb-safe">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg transition-all ${
                isActive ? 'text-electric-400' : 'text-gray-500'
              }`}
            >
              <Icon size={20} />
              <span className="text-[10px] font-medium">{t(item.labelKey)}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
