/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Activity } from 'lucide-react';

export default function App() {
  return (
    <div className="h-screen w-full bg-zinc-950 text-zinc-100 flex overflow-hidden font-sans selection:bg-cyan-500/30">
      {/* Sidebar: Music Player */}
      <MusicPlayer />

      {/* Main Content: Snake Game */}
      <main className="flex-1 flex flex-col items-center justify-center p-8 relative">
        <SnakeGame />
      </main>

      {/* Right Status Bar */}
      <div className="hidden lg:flex w-16 border-l border-zinc-800 bg-zinc-900/30 flex-col items-center py-8 gap-10">
        <div className="rotate-90 origin-center whitespace-nowrap text-[10px] font-bold text-zinc-600 tracking-[0.4em] uppercase mt-20">System Diagnostics</div>
        <div className="flex flex-col gap-4 items-center mt-auto">
          <div className="w-1 h-20 bg-zinc-800 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-1/2 w-full"></div>
          </div>
          <span className="text-[8px] font-mono text-zinc-400">60FPS</span>
        </div>
        <div className="flex flex-col gap-4 items-center">
          <div className="w-1 h-20 bg-zinc-800 rounded-full overflow-hidden">
            <div className="bg-cyan-500 h-3/4 w-full"></div>
          </div>
          <span className="text-[8px] font-mono text-zinc-400">48Khz</span>
        </div>
        <div className="mt-auto mb-4">
            <Activity className="w-5 h-5 text-zinc-700" />
        </div>
      </div>
    </div>
  );
}

