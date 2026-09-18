import React from 'react';
import { ActiveTab, ObsWebSocketState } from '../types';
import { Radio, Sliders, Cpu, Download, BookOpen, MonitorPlay, Sparkles } from 'lucide-react';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  obsState: ObsWebSocketState;
  midiConnected: boolean;
  activePresetName: string;
  onExportConfig: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  obsState,
  midiConnected,
  activePresetName,
  onExportConfig,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#0c0e14]/95 backdrop-blur-md border-b border-slate-800/80 px-4 lg:px-8 py-3.5 shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand & Suite Identity */}
        <div className="flex items-center gap-3.5 self-start md:self-auto">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-orange-600 to-rose-600 p-[1px] shadow-lg shadow-amber-500/20">
            <div className="w-full h-full bg-[#0c0e14] rounded-[11px] flex items-center justify-center">
              <span className="font-display font-black text-lg tracking-wider text-amber-400">OS</span>
            </div>
            <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-extrabold text-base md:text-lg tracking-wide text-slate-100 flex items-center gap-2">
                PRODUCER STREAM OS
                <span className="hidden sm:inline-block text-[10px] uppercase font-mono-code font-bold tracking-widest px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400">
                  v1.0 Pro Suite
                </span>
              </h1>
            </div>
            <p className="text-xs text-slate-400 font-tech flex items-center gap-2">
              <span>Broadcast Cockpit for Music Producers & MIDI Hardware</span>
              <span className="text-slate-600">•</span>
              <span className="text-amber-400/90 font-medium">Theme: {activePresetName}</span>
            </p>
          </div>
        </div>

        {/* Primary View Switcher: Cockpit vs Tech Spec/Manual */}
        <div className="flex items-center p-1 bg-slate-900/90 rounded-xl border border-slate-800 shadow-inner">
          <button
            id="nav-cockpit-tab"
            onClick={() => setActiveTab('cockpit')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-tech font-semibold transition-all duration-200 ${
              activeTab === 'cockpit'
                ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <MonitorPlay className="w-3.5 h-3.5 text-amber-400" />
            <span>LIVE COCKPIT & OVERLAYS</span>
          </button>

          <button
            id="nav-spec-manual-tab"
            onClick={() => setActiveTab('spec_manual')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-tech font-semibold transition-all duration-200 ${
              activeTab === 'spec_manual'
                ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            <span>PRODUCT SPEC & MANUAL ($80)</span>
          </button>
        </div>

        {/* Hardware & Protocol Status Badges */}
        <div className="flex items-center gap-2.5 flex-wrap justify-end">
          {/* OBS WebSocket 5.x Status */}
          <div 
            title="OBS WebSocket 5.x link to localhost:4455"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] font-mono-code"
          >
            <Radio className={`w-3 h-3 ${obsState.connected ? 'text-emerald-400 animate-pulse' : 'text-amber-400'}`} />
            <span className="text-slate-400">OBS v5:</span>
            <span className={`font-bold ${obsState.connected ? 'text-emerald-400' : 'text-amber-400'}`}>
              {obsState.connected ? '4455 SYNC' : 'STANDBY'}
            </span>
          </div>

          {/* MIDI Controller Status */}
          <div 
            title="Web MIDI API physical controller interface"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] font-mono-code"
          >
            <Sliders className="w-3 h-3 text-cyan-400" />
            <span className="text-slate-400">MIDI:</span>
            <span className="font-bold text-cyan-400">
              {midiConnected ? 'HARDWARE ON' : 'VIRTUAL PADS'}
            </span>
          </div>

          {/* ASIO / DPC Audio Safety Metric */}
          <div 
            title="DAW Audio Engine Buffer Safety. Target < 1.0ms DPC Latency"
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-800/50 text-[11px] font-mono-code text-emerald-300"
          >
            <Cpu className="w-3 h-3 text-emerald-400" />
            <span>ASIO DPC: 0.74ms</span>
          </div>

          {/* Export JSON Button */}
          <button
            id="export-config-btn"
            onClick={onExportConfig}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600 text-xs font-tech font-medium transition-all"
            title="Export full Producer Stream OS JSON profile & OBS bindings"
          >
            <Download className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Export Config</span>
          </button>
        </div>

      </div>
    </header>
  );
};
