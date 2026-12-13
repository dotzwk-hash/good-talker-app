import {
  BarChart3,
  BookOpen,
  CheckSquare,
  Home,
  PenLine,
} from 'lucide-react';
import type { AppScreen } from '../types/app';

interface TopNavProps {
  currentScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
}

const NAV_ITEMS: {
  id: AppScreen;
  label: string;
  matchScreens: AppScreen[];
  icon: typeof Home;
}[] = [
  { id: 'HOME', label: 'ホーム', matchScreens: ['HOME'], icon: Home },
  { id: 'SLIDES', label: 'スライド', matchScreens: ['SLIDES'], icon: BookOpen },
  { id: 'DRILL', label: '100問演習', matchScreens: ['DRILL', 'PUZZLE'], icon: CheckSquare },
  { id: 'PRACTICE', label: 'お題実践', matchScreens: ['PRACTICE', 'RESULT'], icon: PenLine },
  { id: 'DASHBOARD', label: 'ダッシュボード', matchScreens: ['DASHBOARD'], icon: BarChart3 },
];

export function TopNav({ currentScreen, onNavigate }: TopNavProps) {
  return (
    <nav className="no-print sticky top-0 z-30 border-b border-indigo-100 bg-white/95 backdrop-blur-xs">
      {/* Rich 3-Jewel Accent Bar: 群青 -> ペリドット -> ピンク */}
      <div className="h-1.5 w-full bg-gradient-to-r from-indigo-900 via-lime-500 to-pink-600" />

      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('HOME')}
          className="flex items-center gap-2 text-left"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-900 font-mono text-xs font-bold text-lime-300">
            伝
          </span>
          <span className="text-sm font-bold tracking-tight text-indigo-950">
            伝え方・構成スタジオ
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = item.matchScreens.includes(currentScreen);
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition sm:px-3 ${
                  active
                    ? 'bg-indigo-900 text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-900'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${active ? 'text-lime-300' : ''}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
