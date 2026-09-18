import React, { useState, useEffect } from 'react';
import { ThemeConfig, ChatMessage, StreamSceneId, ObsWebSocketState } from '../types';
import { 
  Play, Volume2, VolumeX, Radio, Sparkles, MessageSquare, 
  Tv, Maximize2, RefreshCw, Music, Disc, Layers
} from 'lucide-react';

interface LiveOverlayCanvasProps {
  theme: ThemeConfig;
  chatMessages: ChatMessage[];
  activeScene: StreamSceneId;
  onSelectScene: (sceneId: StreamSceneId) => void;
  obsState: ObsWebSocketState;
  onToggleMicMute: () => void;
  stingerActive: boolean;
  onTriggerStinger: () => void;
  filterCutoff: number; // 0 - 127
}

export const LiveOverlayCanvas: React.FC<LiveOverlayCanvasProps> = ({
  theme,
  chatMessages,
  activeScene,
  onSelectScene,
  obsState,
  onToggleMicMute,
  stingerActive,
  onTriggerStinger,
  filterCutoff,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [vuLeft, setVuLeft] = useState(72);
  const [vuRight, setVuRight] = useState(68);

  // Audio meter physics simulator (oscillates with realistic music dynamics)
  useEffect(() => {
    const interval = setInterval(() => {
      const base = 60 + Math.random() * 32;
      setVuLeft(Math.min(98, Math.max(20, base + (Math.random() * 8 - 4))));
      setVuRight(Math.min(98, Math.max(20, base + (Math.random() * 8 - 4))));
    }, 120);
    return () => clearInterval(interval);
  }, []);

  // Filter effect calculation (driven by MIDI CC knob 1)
  const blurPx = Math.max(0, (filterCutoff / 127) * 8);
  const contrastPct = 100 + (filterCutoff / 127) * 30;

  return (
    <div className="flex flex-col gap-3">
      {/* Canvas Top Bar Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 p-3 rounded-xl border border-slate-800">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-red-500/20 border border-red-500/40 text-[11px] font-mono-code font-bold text-red-400">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
            <span>PROGRAM FEED (1080p60)</span>
          </div>
          <span className="text-xs text-slate-400 font-tech hidden sm:inline">
            Active: <strong className="text-slate-200 uppercase">{activeScene.replace('_', ' ')}</strong>
          </span>
        </div>

        {/* Scene switcher buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          <button
            id="scene-btn-daw"
            onClick={() => onSelectScene('daw_arrange')}
            className={`px-3 py-1.5 rounded-lg text-xs font-tech font-semibold transition-all ${
              activeScene === 'daw_arrange'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            1. DAW Arrange
          </button>
          <button
            id="scene-btn-beatcam"
            onClick={() => onSelectScene('beat_cam')}
            className={`px-3 py-1.5 rounded-lg text-xs font-tech font-semibold transition-all ${
              activeScene === 'beat_cam'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            2. Beat Cam Split
          </button>
          <button
            id="scene-btn-talk"
            onClick={() => onSelectScene('studio_talk')}
            className={`px-3 py-1.5 rounded-lg text-xs font-tech font-semibold transition-all ${
              activeScene === 'studio_talk'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            3. Studio Talk
          </button>
          <button
            id="scene-btn-brb"
            onClick={() => onSelectScene('starting_intermission')}
            className={`px-3 py-1.5 rounded-lg text-xs font-tech font-semibold transition-all ${
              activeScene === 'starting_intermission'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            4. BRB / Standby
          </button>
        </div>

        {/* Stinger & Mic Quick Triggers */}
        <div className="flex items-center gap-2">
          <button
            id="quick-stinger-btn"
            onClick={onTriggerStinger}
            disabled={stingerActive}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pink-500/20 hover:bg-pink-500/30 text-pink-300 border border-pink-500/40 text-xs font-tech font-medium transition-all"
            title="Fire WebM Alpha Stinger Wipe (Also triggered via MIDI Pad 6)"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Test Stinger</span>
          </button>

          <button
            id="quick-mic-btn"
            onClick={onToggleMicMute}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-tech font-medium transition-all ${
              obsState.micMuted
                ? 'bg-red-500/30 border-red-500 text-red-200'
                : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
            }`}
            title="Toggle Mic Mute (Also triggered via MIDI Pad 5)"
          >
            {obsState.micMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-red-400" />
                <span className="text-red-300 font-bold">MIC MUTED</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>MIC LIVE</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 16:9 Broadcast Overlay Preview Canvas Container */}
      <div 
        id="broadcast-canvas-container"
        className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-slate-800 select-none group"
        style={{
          fontFamily: theme.fontFamily,
          filter: blurPx > 0 ? `blur(${blurPx}px) contrast(${contrastPct}%)` : undefined,
          transition: 'filter 0.15s ease-out',
        }}
      >
        {/* ================= SCENE BACKGROUND RENDER ================= */}
        {activeScene === 'daw_arrange' && (
          <div className="absolute inset-0 bg-[#14161d] flex flex-col">
            {/* Mock Ableton / DAW Header Bar */}
            <div className="h-8 bg-[#1f232d] border-b border-slate-800/80 px-3 flex items-center justify-between text-[11px] text-slate-400 font-mono-code">
              <div className="flex items-center gap-3">
                <span className="font-bold text-amber-400 flex items-center gap-1">
                  <Disc className="w-3 h-3 animate-spin" /> {theme.nowPlayingDaw}
                </span>
                <span>Project: <strong>{theme.nowPlayingTrack}.als</strong></span>
                <span className="hidden md:inline text-slate-500">|</span>
                <span className="hidden md:inline">BPM: <strong className="text-slate-200">{theme.nowPlayingBpm}</strong></span>
                <span className="hidden md:inline">Key: <strong className="text-slate-200">{theme.nowPlayingKey}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 text-[10px] bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                  ASIO 48kHz / 128 spls (2.6ms)
                </span>
              </div>
            </div>

            {/* Mock DAW Multi-Track Arrangement View */}
            <div className="flex-1 p-3 grid grid-cols-12 gap-2 relative overflow-hidden bg-[#161922]">
              {/* Left Track Headers */}
              <div className="col-span-3 flex flex-col gap-1.5">
                {[
                  { name: '01 808 SUB', color: '#f59e0b', level: 82 },
                  { name: '02 KICK PUNCH', color: '#ea580c', level: 90 },
                  { name: '03 SNARE TAPE', color: '#10b981', level: 75 },
                  { name: '04 MINIMOOG LEAD', color: '#06b6d4', level: 68 },
                  { name: '05 TAPE VOCAL CHOP', color: '#8b5cf6', level: 55 },
                  { name: '06 RETRO CHORD PLUCK', color: '#ec4899', level: 64 },
                ].map((track, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded bg-[#1e222d] border-l-4 text-xs font-mono-code" style={{ borderColor: track.color }}>
                    <div className="truncate font-semibold text-slate-300">{track.name}</div>
                    <div className="w-12 h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-300" style={{ width: `${track.level}%`, backgroundColor: track.color }}></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Waveform & MIDI Clip Grid */}
              <div className="col-span-9 bg-[#11131a] rounded-lg p-2 relative flex flex-col justify-between border border-slate-800/60">
                {/* Visualizer audio bars */}
                <div className="absolute inset-x-2 top-2 bottom-2 opacity-30 flex items-end justify-between gap-1 pointer-events-none">
                  {[45, 62, 80, 54, 92, 70, 85, 95, 60, 48, 77, 88, 65, 50, 72, 84, 90, 68, 55, 78, 93, 82, 60, 42].map((val, idx) => (
                    <div 
                      key={idx}
                      className="flex-1 rounded-t transition-all duration-150"
                      style={{ 
                        height: `${Math.min(100, val * (vuLeft / 70))}%`, 
                        backgroundColor: theme.accentColor 
                      }}
                    />
                  ))}
                </div>

                {/* Simulated DAW Playhead Line */}
                <div 
                  className="absolute top-0 bottom-0 w-[2px] bg-red-500 shadow-md shadow-red-500/50 z-10 animate-pulse pointer-events-none"
                  style={{ left: '46%' }}
                >
                  <div className="w-2 h-2 bg-red-500 -ml-[3px] rotate-45"></div>
                </div>

                <div className="text-[10px] text-slate-500 font-mono-code">ARRANGEMENT TIMELINE [BAR 32.1.1]</div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono-code z-20 bg-slate-900/80 px-2 py-1 rounded">
                  <span>VST: FabFilter Pro-Q 4 • UAD Fairchild 670</span>
                  <span className="text-amber-400">Audio Stream: 24-bit 48kHz Direct</span>
                </div>
              </div>
            </div>

            {/* Cam PiP in bottom right */}
            <div 
              className="absolute bottom-12 right-4 w-56 aspect-video rounded-xl overflow-hidden border-2 shadow-2xl z-20 flex flex-col justify-between p-2 bg-slate-900"
              style={{ 
                borderColor: theme.accentColor,
                boxShadow: `0 0 20px ${theme.glowColor}` 
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono-code font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-black/70 text-slate-300">
                  STUDIO CAM 01
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>
              <div className="text-center text-slate-500 text-xs font-tech">
                [ PRODUCER WEBCAM FEED ]
              </div>
              <div className="text-[9px] font-mono-code text-slate-400 flex items-center justify-between">
                <span>Sony A7IV / 24mm f/1.4</span>
                <span className="text-emerald-400">REC</span>
              </div>
            </div>
          </div>
        )}

        {activeScene === 'beat_cam' && (
          <div className="absolute inset-0 bg-[#0c0e14] grid grid-cols-2 gap-2 p-2">
            {/* Left: Overhead Hardware Cam (MPC / Synth) */}
            <div 
              className="relative bg-slate-900 rounded-xl overflow-hidden border flex flex-col justify-between p-3"
              style={{ borderColor: theme.accentColor }}
            >
              <div className="flex items-center justify-between z-10">
                <span className="text-[10px] font-mono-code font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black/80 text-amber-400 border border-amber-500/30">
                  OVERHEAD MPC / HARDWARE CAM
                </span>
                <span className="flex items-center gap-1 text-[10px] font-mono-code text-emerald-400 bg-black/60 px-2 py-0.5 rounded">
                  <Radio className="w-3 h-3 animate-pulse" /> 60 FPS
                </span>
              </div>
              <div className="text-center my-auto">
                <div className="inline-block p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                  <Layers className="w-10 h-10 text-amber-400 mx-auto mb-2 opacity-80" />
                  <p className="text-xs font-tech text-slate-300 font-semibold">OVERHEAD DESK CAMERA</p>
                  <p className="text-[10px] font-mono-code text-slate-500">AKAI MPC ONE & ANALOG SYNTHS</p>
                </div>
              </div>
              <div className="text-[10px] font-mono-code text-slate-400 flex justify-between z-10">
                <span>MIDI CH 1: ACTIVE</span>
                <span className="text-amber-400">TALLY: PROGRAM</span>
              </div>
            </div>

            {/* Right: Screen Capture of DAW */}
            <div className="relative bg-[#14161f] rounded-xl overflow-hidden border border-slate-800 flex flex-col justify-between p-3">
              <div className="flex items-center justify-between z-10">
                <span className="text-[10px] font-mono-code font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black/80 text-slate-300">
                  DAW WORKFLOW CAPTURE
                </span>
                <span className="text-[10px] font-mono-code text-slate-400">1080p DOWNSCALED</span>
              </div>
              <div className="text-center my-auto">
                <p className="text-xs font-mono-code text-slate-400">PIANO ROLL & DRUM AUTOMATION</p>
                <p className="text-[11px] font-tech text-slate-500">Track: {theme.nowPlayingTrack}</p>
              </div>
              <div className="text-[10px] font-mono-code text-slate-400 flex justify-between z-10">
                <span>TEMPO: {theme.nowPlayingBpm} BPM</span>
                <span className="text-cyan-400">KEY: {theme.nowPlayingKey}</span>
              </div>
            </div>
          </div>
        )}

        {activeScene === 'studio_talk' && (
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0a0c12] via-[#121622] to-[#1a1c28] flex flex-col justify-between p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></span>
                <span className="text-xs font-mono-code font-bold uppercase tracking-widest text-slate-200">
                  STUDIO TALK & MASTERING BREAKDOWN
                </span>
              </div>
              <span className="text-xs font-mono-code text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/30">
                Shure SM7B + Warm Audio WA-73
              </span>
            </div>

            <div className="text-center my-auto">
              <div className="max-w-md mx-auto p-6 rounded-2xl bg-black/60 backdrop-blur-md border border-slate-800/80 shadow-2xl">
                <Music className="w-12 h-12 text-amber-400 mx-auto mb-3" />
                <h3 className="text-lg font-display font-bold text-white mb-1">PRODUCER MASTER CLASS</h3>
                <p className="text-xs text-slate-300 font-tech mb-4">
                  Q&A • Live Track Feedback • Sub Stems Review
                </p>
                <div className="inline-flex items-center gap-2 text-xs font-mono-code text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-lg border border-emerald-800/50">
                  <span>Send tracks via Discord: #stream-submissions</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono-code text-slate-400">
              <span>MIC BUS: PEAK -3.2 dBFS</span>
              <span>LISTENER COUNT: LIVE</span>
            </div>
          </div>
        )}

        {activeScene === 'starting_intermission' && (
          <div className="absolute inset-0 bg-[#08090e] flex flex-col justify-between p-6 relative overflow-hidden">
            {/* Ambient background glow */}
            <div 
              className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
              style={{ backgroundColor: theme.accentColor }}
            />

            <div className="flex items-center justify-between z-10">
              <span className="text-xs font-mono-code font-bold tracking-widest text-amber-400 flex items-center gap-2">
                <Disc className="w-4 h-4 animate-spin" /> PRODUCER STREAM OS
              </span>
              <span className="text-xs font-mono-code text-slate-400">SESSION STARTING IN A MOMENT</span>
            </div>

            <div className="text-center my-auto z-10">
              <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-wider mb-2">
                STUDIO SESSION SOON
              </h2>
              <p className="text-sm font-tech text-slate-300 max-w-md mx-auto mb-6">
                Warming up analog tube compressors, loading drum kits, and dialing in monitor mix.
              </p>
              
              {/* Up Next Card */}
              <div className="inline-block p-4 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl text-left min-w-[280px]">
                <div className="text-[10px] font-mono-code text-amber-400 font-bold uppercase mb-1">TODAY'S PRODUCTION AGENDA:</div>
                <div className="text-xs font-tech text-slate-200">1. Modular Synth Sampling</div>
                <div className="text-xs font-tech text-slate-200">2. Vocal Chopping & Melody Sauce</div>
                <div className="text-xs font-tech text-slate-200">3. Master Bus Saturation & Limiting</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono-code text-slate-500 z-10">
              <span>BPM: {theme.nowPlayingBpm}</span>
              <span>AUDIO: 24-BIT 48kHZ</span>
            </div>
          </div>
        )}

        {/* ================= OVERLAY LAYER 1: UNIFIED CHAT HUD ================= */}
        <div 
          className="absolute bottom-12 left-4 w-72 max-h-56 flex flex-col justify-end gap-1.5 pointer-events-none z-30 transition-all"
        >
          {chatMessages.slice(-4).map((msg) => (
            <div
              key={msg.id}
              className="p-2.5 rounded-lg border backdrop-blur-md shadow-lg transition-all animate-fadeIn"
              style={{
                backgroundColor: `rgba(12, 14, 20, ${theme.chatBgOpacity})`,
                borderColor: msg.pinned ? theme.accentColor : 'rgba(255, 255, 255, 0.08)',
                boxShadow: msg.pinned ? `0 0 12px ${theme.glowColor}` : undefined,
              }}
            >
              {/* Author Row with badges */}
              <div className="flex items-center justify-between gap-1.5 mb-1 text-[11px] font-tech font-bold">
                <div className="flex items-center gap-1.5 truncate">
                  {/* Platform Badge */}
                  {msg.platform === 'twitch' ? (
                    <span className="px-1 py-0.2 rounded bg-[#9146ff] text-white text-[9px] font-mono-code font-bold">
                      TWITCH
                    </span>
                  ) : (
                    <span className="px-1 py-0.2 rounded bg-[#ff0000] text-white text-[9px] font-mono-code font-bold">
                      YOUTUBE
                    </span>
                  )}

                  <span style={{ color: msg.avatarColor || theme.accentColor }} className="truncate">
                    {msg.author}
                  </span>

                  {msg.isSub && (
                    <span className="text-[9px] px-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      ★ SUB
                    </span>
                  )}
                </div>

                {/* Monetization badge */}
                {(msg.superChatAmount || msg.bits) && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono-code font-bold border border-emerald-500/40">
                    {msg.superChatAmount ? msg.superChatAmount : `${msg.bits} BITS`}
                  </span>
                )}
              </div>

              {/* Message text */}
              <p className="text-xs text-slate-200 leading-snug line-clamp-2">
                {msg.text}
              </p>
            </div>
          ))}
        </div>

        {/* ================= OVERLAY LAYER 2: STEREO PEAK METERS & HUD ================= */}
        <div 
          className="absolute top-4 right-4 z-30 flex items-center gap-3 p-2 rounded-xl backdrop-blur-md border shadow-xl pointer-events-none"
          style={{
            backgroundColor: `rgba(12, 14, 20, 0.85)`,
            borderColor: 'rgba(255, 255, 255, 0.1)',
          }}
        >
          {/* Stereo Master Audio Meter */}
          <div className="flex items-center gap-1">
            <span className="text-[9px] font-mono-code font-bold text-slate-400">L</span>
            <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden flex">
              <div 
                className="h-full transition-all duration-75"
                style={{ 
                  width: `${vuLeft}%`,
                  background: vuLeft > 90 ? '#ef4444' : vuLeft > 75 ? '#f59e0b' : theme.accentColor
                }}
              />
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[9px] font-mono-code font-bold text-slate-400">R</span>
            <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden flex">
              <div 
                className="h-full transition-all duration-75"
                style={{ 
                  width: `${vuRight}%`,
                  background: vuRight > 90 ? '#ef4444' : vuRight > 75 ? '#f59e0b' : theme.accentColor
                }}
              />
            </div>
          </div>

          {/* Mic Mute Indicator */}
          {obsState.micMuted && (
            <div className="flex items-center gap-1 text-[10px] font-mono-code font-bold text-red-400 bg-red-950/80 px-2 py-0.5 rounded border border-red-800 animate-pulse">
              <VolumeX className="w-3 h-3" />
              <span>MUTED</span>
            </div>
          )}

          {/* Current DAW & BPM */}
          <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-slate-700/60 text-[11px] font-mono-code">
            <span className="text-slate-400">{theme.nowPlayingKey}</span>
            <span className="font-bold text-amber-400">{theme.nowPlayingBpm} BPM</span>
          </div>
        </div>

        {/* ================= OVERLAY LAYER 3: DYNAMIC MARQUEE TICKER ================= */}
        <div 
          className="absolute bottom-0 inset-x-0 h-9 z-30 flex items-center overflow-hidden border-t backdrop-blur-md pointer-events-none"
          style={{
            backgroundColor: `rgba(10, 12, 18, 0.92)`,
            borderColor: theme.accentColor,
            boxShadow: `0 -2px 10px ${theme.glowColor}`
          }}
        >
          {/* Ticker Lead Badge */}
          <div 
            className="flex items-center gap-1.5 h-full px-3 z-10 font-tech font-bold text-[11px] tracking-wider uppercase text-black"
            style={{ backgroundColor: theme.accentColor }}
          >
            <Music className="w-3.5 h-3.5" />
            <span>NOW PLAYING</span>
          </div>

          {/* Scrolling Marquee Text */}
          <div className="flex-1 overflow-hidden whitespace-nowrap">
            <div 
              className="animate-marquee inline-block text-xs font-tech font-medium text-slate-200"
              style={{ '--marquee-duration': `${theme.tickerSpeed}s` } as React.CSSProperties}
            >
              <span className="mx-6">🎵 {theme.nowPlayingTrack} by {theme.nowPlayingArtist} ({theme.nowPlayingBpm} BPM • {theme.nowPlayingKey})</span>
              <span className="mx-6 text-amber-400">•</span>
              <span className="mx-6">{theme.tickerText}</span>
              <span className="mx-6 text-amber-400">•</span>
              <span className="mx-6">🎵 {theme.nowPlayingTrack} by {theme.nowPlayingArtist} ({theme.nowPlayingBpm} BPM • {theme.nowPlayingKey})</span>
              <span className="mx-6 text-amber-400">•</span>
              <span className="mx-6">{theme.tickerText}</span>
            </div>
          </div>
        </div>

        {/* ================= OVERLAY LAYER 4: STINGER TRANSITION OVERLAY ================= */}
        {stingerActive && (
          <div className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden">
            {/* High-speed WebM Alpha Wipe Graphic Simulation */}
            <div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/80 to-transparent skew-x-12 animate-[stingerWipe_0.75s_cubic-bezier(0.16,1,0.3,1)_forwards]"
              style={{
                boxShadow: `0 0 50px ${theme.glowColor}`
              }}
            />
            <div className="z-10 text-center font-display font-extrabold text-2xl tracking-widest text-white drop-shadow-lg">
              PRODUCER STREAM OS
            </div>
          </div>
        )}
      </div>

      {/* Canvas Meta Notes & Safe Margin Guide */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] font-tech text-slate-400">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-slate-300">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.accentColor }}></span>
            Theme: <strong>{theme.name}</strong>
          </span>
          <span>Font: <strong className="text-slate-300">{theme.fontFamily}</strong></span>
          <span>Filter Sweep CC 16: <strong className="text-cyan-400">{filterCutoff}</strong></span>
        </div>
        <div className="text-slate-500">
          SMPTE Safe Margins Active • OBS Browser Source URL: <code className="font-mono-code text-slate-400">http://localhost:3000/overlay/hud</code>
        </div>
      </div>
    </div>
  );
};
