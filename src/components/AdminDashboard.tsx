import React, { useState } from 'react';
import { ThemeConfig, ObsWebSocketState, StreamSceneId } from '../types';
import { THEME_PRESETS } from '../data/mockData';
import { 
  Palette, Radio, Sliders, Type, Music, RefreshCw, 
  Check, Play, VolumeX, Volume2, ShieldCheck, Terminal, AlertCircle
} from 'lucide-react';

interface AdminDashboardProps {
  theme: ThemeConfig;
  onUpdateTheme: (newTheme: Partial<ThemeConfig>) => void;
  onSelectPreset: (preset: ThemeConfig) => void;
  obsState: ObsWebSocketState;
  onToggleObsConnect: () => void;
  onSendObsRpc: (method: string, params?: any) => void;
  onSelectScene: (sceneId: StreamSceneId) => void;
  onToggleMicMute: () => void;
  onTriggerStinger: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  theme,
  onUpdateTheme,
  onSelectPreset,
  obsState,
  onToggleObsConnect,
  onSendObsRpc,
  onSelectScene,
  onToggleMicMute,
  onTriggerStinger,
}) => {
  const [obsHost, setObsHost] = useState(obsState.host);
  const [obsPort, setObsPort] = useState(obsState.port);
  const [obsPassword, setObsPassword] = useState('••••••••');
  const [recentLogs, setRecentLogs] = useState<string[]>([
    '[OBS-v5] Connected to ws://localhost:4455 via subprotocol obswebsocket.json',
    '[OBS-v5] Identified successfully (RPC Version: 1, EventSubscriptions: 1023)',
    '[THEME-SYNC] Injected CSS custom variables into 4 active browser source clients',
    '[TELEMETRY] 0 dropped frames detected in last 120 minutes',
  ]);

  const addLog = (msg: string) => {
    setRecentLogs(prev => [msg, ...prev.slice(0, 7)]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* LEFT COLUMN: Aesthetic & Brand Visual Studio (Section 2) */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        
        {/* Theme Preset Selector */}
        <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-amber-400" />
              <h2 className="font-display font-bold text-sm tracking-wide text-white uppercase">
                Aesthetic Archetype Presets
              </h2>
            </div>
            <span className="text-[11px] font-mono-code text-slate-400">
              Instant 0ms Dynamic Re-Skin
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {THEME_PRESETS.map((preset) => {
              const isSelected = theme.id === preset.id;
              return (
                <button
                  key={preset.id}
                  onClick={() => {
                    onSelectPreset(preset);
                    addLog(`[THEME] Loaded archetype: ${preset.name}`);
                  }}
                  className={`flex flex-col p-3 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-slate-800/90 border-amber-500 shadow-md shadow-amber-500/10 ring-1 ring-amber-500'
                      : 'bg-slate-950/60 border-slate-800/80 hover:bg-slate-850 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-tech font-bold text-xs text-slate-200">
                      {preset.name}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-amber-400" />}
                  </div>

                  <div className="flex items-center gap-1.5 mt-auto">
                    <div className="w-4 h-4 rounded-full border border-black/40" style={{ backgroundColor: preset.accentColor }} />
                    <div className="w-4 h-4 rounded-full border border-black/40" style={{ backgroundColor: preset.secondaryColor }} />
                    <span className="text-[10px] font-mono-code text-slate-400 ml-1 truncate">
                      {preset.fontFamily}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Color, Typography & Border Fine-Tuning */}
        <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <h2 className="font-display font-bold text-sm tracking-wide text-white uppercase">
                Real-Time CSS Token Fine-Tuning
              </h2>
            </div>
            <span className="text-[11px] font-mono-code text-emerald-400">
              Broadcast Safe (WCAG AA)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Primary Accent Hex */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-tech font-semibold text-slate-300">
                Primary Accent Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={theme.accentColor}
                  onChange={(e) => onUpdateTheme({ 
                    accentColor: e.target.value,
                    glowColor: `${e.target.value}55`
                  })}
                  className="w-9 h-9 rounded-lg cursor-pointer bg-transparent border border-slate-700 p-0.5"
                />
                <input
                  type="text"
                  value={theme.accentColor}
                  onChange={(e) => onUpdateTheme({ accentColor: e.target.value })}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono-code text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* Typography Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-tech font-semibold text-slate-300 flex items-center gap-1">
                <Type className="w-3.5 h-3.5 text-amber-400" /> Font Family
              </label>
              <select
                value={theme.fontFamily}
                onChange={(e) => onUpdateTheme({ fontFamily: e.target.value as any })}
                className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-tech text-slate-200 focus:outline-none focus:border-amber-500"
              >
                <option value="Space Grotesk">Space Grotesk (Modern Tech/EDM)</option>
                <option value="Syne">Syne (Punchy Display/Trap)</option>
                <option value="JetBrains Mono">JetBrains Mono (Technical/VST)</option>
                <option value="Plus Jakarta Sans">Plus Jakarta Sans (Minimal/Slate)</option>
              </select>
            </div>

            {/* Border Radius Slider */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-xs font-tech">
                <span className="text-slate-300 font-semibold">Bezel Border Radius</span>
                <span className="text-slate-400 font-mono-code">{theme.borderRadius}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="24"
                value={theme.borderRadius}
                onChange={(e) => onUpdateTheme({ borderRadius: Number(e.target.value) })}
                className="w-full accent-amber-400"
              />
            </div>

            {/* Chat Overlay Opacity */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-xs font-tech">
                <span className="text-slate-300 font-semibold">Chat Glass Opacity</span>
                <span className="text-slate-400 font-mono-code">{Math.round(theme.chatBgOpacity * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.3"
                max="1.0"
                step="0.05"
                value={theme.chatBgOpacity}
                onChange={(e) => onUpdateTheme({ chatBgOpacity: Number(e.target.value) })}
                className="w-full accent-amber-400"
              />
            </div>
          </div>
        </div>

        {/* Live Producer Track & Ticker Metadata Editor */}
        <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Music className="w-4 h-4 text-emerald-400" />
              <h2 className="font-display font-bold text-sm tracking-wide text-white uppercase">
                DAW Telemetry & Marquee Ticker
              </h2>
            </div>
            <span className="text-[10px] font-mono-code text-slate-400">
              Synced to Ticker Bar in OBS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-tech text-slate-400">Current Track / Beat</label>
              <input
                type="text"
                value={theme.nowPlayingTrack}
                onChange={(e) => onUpdateTheme({ nowPlayingTrack: e.target.value })}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-tech text-slate-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-tech text-slate-400">BPM</label>
              <input
                type="number"
                value={theme.nowPlayingBpm}
                onChange={(e) => onUpdateTheme({ nowPlayingBpm: Number(e.target.value) })}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono-code text-slate-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-tech text-slate-400">Musical Key</label>
              <input
                type="text"
                value={theme.nowPlayingKey}
                onChange={(e) => onUpdateTheme({ nowPlayingKey: e.target.value })}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono-code text-slate-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-tech text-slate-400">DAW Environment</label>
              <select
                value={theme.nowPlayingDaw}
                onChange={(e) => onUpdateTheme({ nowPlayingDaw: e.target.value as any })}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-xs font-tech text-slate-200 focus:outline-none focus:border-amber-500"
              >
                <option value="Ableton Live 12">Ableton Live 12</option>
                <option value="FL Studio 24">FL Studio 24</option>
                <option value="Logic Pro 11">Logic Pro 11</option>
                <option value="Bitwig Studio 5">Bitwig Studio 5</option>
                <option value="Cubase Pro 13">Cubase Pro 13</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1 mt-1">
            <label className="text-[11px] font-tech text-slate-400">
              Custom Scrolling Announcement (Marquee Ticker Text)
            </label>
            <input
              type="text"
              value={theme.tickerText}
              onChange={(e) => onUpdateTheme({ tickerText: e.target.value })}
              placeholder="e.g. Free sample pack link in description • Twitch & YouTube unified stream"
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-tech text-slate-200 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: OBS WebSocket 5.x Server & Remote Surface (Section 2) */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        
        {/* OBS WebSocket 5.x Connection Panel */}
        <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Radio className={`w-4 h-4 ${obsState.connected ? 'text-emerald-400 animate-pulse' : 'text-amber-400'}`} />
              <h2 className="font-display font-bold text-sm tracking-wide text-white uppercase">
                OBS WebSocket 5.x Surface
              </h2>
            </div>
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono-code bg-slate-800 border border-slate-700">
              <span>Port: {obsPort}</span>
            </div>
          </div>

          {/* Connection inputs */}
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-1 flex flex-col gap-1">
              <label className="text-[10px] font-tech text-slate-400">Server Host</label>
              <input
                type="text"
                value={obsHost}
                onChange={(e) => setObsHost(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs font-mono-code text-slate-200"
              />
            </div>
            <div className="col-span-1 flex flex-col gap-1">
              <label className="text-[10px] font-tech text-slate-400">Port</label>
              <input
                type="number"
                value={obsPort}
                onChange={(e) => setObsPort(Number(e.target.value))}
                className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs font-mono-code text-slate-200"
              />
            </div>
            <div className="col-span-1 flex flex-col gap-1">
              <label className="text-[10px] font-tech text-slate-400">Password</label>
              <input
                type="password"
                value={obsPassword}
                onChange={(e) => setObsPassword(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs font-mono-code text-slate-200"
              />
            </div>
          </div>

          {/* Connect / Disconnect button */}
          <button
            onClick={() => {
              onToggleObsConnect();
              addLog(obsState.connected ? '[OBS-v5] Disconnected' : `[OBS-v5] Connected to ws://${obsHost}:${obsPort}`);
            }}
            className={`w-full py-2 rounded-xl text-xs font-tech font-bold transition-all flex items-center justify-center gap-2 ${
              obsState.connected
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 hover:bg-emerald-500/30'
                : 'bg-amber-500 hover:bg-amber-400 text-black font-extrabold shadow-lg shadow-amber-500/20'
            }`}
          >
            {obsState.connected ? (
              <>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>OBS WEBSOCKET 5.x CONNECTED (OK)</span>
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4" />
                <span>CONNECT TO OBS STUDIO 30+</span>
              </>
            )}
          </button>

          {/* Quick Hardware Triggers */}
          <div className="border-t border-slate-800/80 pt-4 flex flex-col gap-2">
            <span className="text-[11px] font-tech font-semibold text-slate-300">
              Direct OBS Remote Commands
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  onSelectScene('daw_arrange');
                  onSendObsRpc('SetCurrentProgramScene', { sceneName: '01 - DAW Fullscreen' });
                  addLog('[OBS-RPC] SetCurrentProgramScene: 01 - DAW Fullscreen');
                }}
                className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[11px] font-tech text-slate-200 text-left transition-all"
              >
                Scene: DAW Fullscreen
              </button>
              <button
                onClick={() => {
                  onSelectScene('beat_cam');
                  onSendObsRpc('SetCurrentProgramScene', { sceneName: '02 - Beatmaking Split' });
                  addLog('[OBS-RPC] SetCurrentProgramScene: 02 - Beatmaking Split');
                }}
                className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[11px] font-tech text-slate-200 text-left transition-all"
              >
                Scene: Beat Cam Split
              </button>
              <button
                onClick={() => {
                  onToggleMicMute();
                  onSendObsRpc('SetInputMute', { inputName: 'Mic/Aux', inputMuted: !obsState.micMuted });
                  addLog(`[OBS-RPC] SetInputMute: ${!obsState.micMuted}`);
                }}
                className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[11px] font-tech text-slate-200 text-left flex items-center justify-between"
              >
                <span>Talkback Mic Mute</span>
                {obsState.micMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
              </button>
              <button
                onClick={() => {
                  onTriggerStinger();
                  onSendObsRpc('TriggerHotkeyByName', { hotkeyName: 'OBS_KEY_STINGER' });
                  addLog('[OBS-RPC] TriggerHotkeyByName: OBS_KEY_STINGER');
                }}
                className="p-2 rounded-lg bg-pink-950/40 hover:bg-pink-900/40 border border-pink-800/40 text-[11px] font-tech text-pink-300 text-left"
              >
                Fire Alpha Stinger
              </button>
            </div>
          </div>
        </div>

        {/* Live WebSocket Event Console */}
        <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 shadow-xl flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-mono-code text-slate-300">
              <Terminal className="w-3.5 h-3.5 text-amber-400" />
              <span>OBS WebSocket 5.x Event Stream</span>
            </div>
            <span className="text-[10px] font-mono-code text-emerald-400">Active</span>
          </div>

          <div className="bg-black/80 rounded-xl p-3 border border-slate-800/80 font-mono-code text-[10px] text-slate-400 flex flex-col gap-1.5 h-36 overflow-y-auto">
            {recentLogs.map((log, index) => (
              <div key={index} className="leading-tight">
                <span className="text-amber-400/80">&gt;</span> {log}
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
