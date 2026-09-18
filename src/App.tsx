import React, { useState } from 'react';
import { 
  ActiveTab, CockpitSubTab, ThemeConfig, ChatMessage, 
  StreamSceneId, ObsWebSocketState, MidiBinding, PlatformType 
} from './types';
import { THEME_PRESETS, INITIAL_CHAT_MESSAGES, DEFAULT_MIDI_BINDINGS } from './data/mockData';
import { Header } from './components/Header';
import { LiveOverlayCanvas } from './components/LiveOverlayCanvas';
import { AdminDashboard } from './components/AdminDashboard';
import { UnifiedChatPanel } from './components/UnifiedChatPanel';
import { MidiControllerStudio } from './components/MidiControllerStudio';
import { AssetPersonalizationPanel } from './components/AssetPersonalizationPanel';
import { TechSpecManualView } from './components/TechSpecManualView';
import { 
  Monitor, Palette, MessageSquare, Sliders, FolderPlus, 
  Sparkles, CheckCircle2, VolumeX, Volume2
} from 'lucide-react';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<ActiveTab>('cockpit');
  const [cockpitSubTab, setCockpitSubTab] = useState<CockpitSubTab>('canvas_preview');

  // Theme & Visual State
  const [theme, setTheme] = useState<ThemeConfig>(THEME_PRESETS[0]); // Default: Moog Analog Amber

  // Broadcast & OBS State
  const [activeScene, setActiveScene] = useState<StreamSceneId>('daw_arrange');
  const [stingerActive, setStingerActive] = useState<boolean>(false);
  const [filterCutoff, setFilterCutoff] = useState<number>(18);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [obsState, setObsState] = useState<ObsWebSocketState>({
    connected: true,
    host: 'localhost',
    port: 4455,
    passwordProtected: false,
    currentScene: '01 - DAW Fullscreen + Cam PiP',
    micMuted: false,
    streamActive: true,
    recordingActive: false,
    cpuUsage: 1.8,
    memoryUsageMb: 182,
    droppedFrames: 0,
    fps: 60,
  });

  // Chat State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);

  // MIDI Bindings State
  const [midiBindings, setMidiBindings] = useState<MidiBinding[]>(DEFAULT_MIDI_BINDINGS);
  const [midiConnected, setMidiConnected] = useState<boolean>(true);

  // Helper for notification toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Actions
  const handleSelectPreset = (preset: ThemeConfig) => {
    setTheme(preset);
    showToast(`Applied archetype: ${preset.name}`);
  };

  const handleUpdateTheme = (partial: Partial<ThemeConfig>) => {
    setTheme(prev => ({ ...prev, ...partial }));
  };

  const handleSelectScene = (sceneId: StreamSceneId) => {
    setActiveScene(sceneId);
    setObsState(prev => ({ ...prev, currentScene: sceneId }));
    showToast(`Switched OBS Scene to: ${sceneId.toUpperCase()}`);
  };

  const handleToggleMicMute = () => {
    setObsState(prev => {
      const nextMute = !prev.micMuted;
      showToast(nextMute ? 'Talkback Mic MUTED' : 'Talkback Mic LIVE');
      return { ...prev, micMuted: nextMute };
    });
  };

  const handleTriggerStinger = () => {
    if (stingerActive) return;
    setStingerActive(true);
    showToast('Fired WebM Alpha Stinger Wipe');
    setTimeout(() => {
      setStingerActive(false);
    }, 750);
  };

  const handleToggleObsConnect = () => {
    setObsState(prev => ({ ...prev, connected: !prev.connected }));
    showToast(obsState.connected ? 'Disconnected from OBS' : 'Connected to OBS WebSocket 5.x');
  };

  const handleSendObsRpc = (method: string, params?: any) => {
    showToast(`OBS RPC Dispatched: ${method}`);
  };

  // Chat Actions
  const handleSendMessage = (text: string, platform: PlatformType) => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      platform,
      author: 'MasterBus_Producer (You)',
      badges: ['Broadcaster', 'Host'],
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      avatarColor: theme.accentColor,
    };
    setChatMessages(prev => [...prev, newMsg]);
    showToast(`Posted message to ${platform.toUpperCase()}`);
  };

  const handleTogglePin = (id: string) => {
    setChatMessages(prev => prev.map(m => {
      if (m.id === id) {
        const nextPinned = !m.pinned;
        showToast(nextPinned ? 'Pinned message to stream HUD' : 'Unpinned message');
        return { ...m, pinned: nextPinned };
      }
      return m;
    }));
  };

  const handleSimulateIncomingChat = () => {
    const samples = [
      {
        platform: 'twitch' as PlatformType,
        author: 'LoFi_Chords',
        badges: ['Sub 6mo'],
        text: 'What pitch bend range are you using in Serum right now?',
        isSub: true,
        avatarColor: '#10b981',
      },
      {
        platform: 'youtube' as PlatformType,
        author: 'BeatMasterTokyo',
        badges: ['Member'],
        text: 'That 808 glide sounds crazy clean on studio monitors! Big love from Japan 🇯🇵',
        superChatAmount: '$10.00',
        avatarColor: '#f59e0b',
      },
      {
        platform: 'twitch' as PlatformType,
        author: 'AnalogJunkie',
        badges: ['VIP'],
        text: 'Are those the stock Ableton compressors or the Glue compressor on your drum bus?',
        bits: 500,
        avatarColor: '#06b6d4',
      },
      {
        platform: 'youtube' as PlatformType,
        author: 'SoundDesign101',
        badges: [],
        text: 'Can you demonstrate that sidechain ducking trick once more?',
        avatarColor: '#ec4899',
      },
    ];

    const pick = samples[Math.floor(Math.random() * samples.length)];
    const simulated: ChatMessage = {
      ...pick,
      id: `sim-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages(prev => [...prev, simulated]);
    showToast(`New message from ${simulated.author} (${simulated.platform})`);
  };

  // MIDI Binding Update
  const handleUpdateBinding = (id: string, newValues: Partial<MidiBinding>) => {
    setMidiBindings(prev => prev.map(b => b.id === id ? { ...b, ...newValues } : b));
    showToast('Updated MIDI hardware mapping');
  };

  // Configuration Export
  const handleExportConfig = () => {
    const bundle = {
      package: "Producer Stream OS",
      version: "1.0.0",
      exportDate: new Date().toISOString(),
      theme,
      midiBindings,
      obsConnection: {
        host: obsState.host,
        port: obsState.port,
      },
      scenes: [
        { id: 'daw_arrange', name: '01 - DAW Fullscreen + Cam PiP' },
        { id: 'beat_cam', name: '02 - Beatmaking Split' },
        { id: 'studio_talk', name: '03 - Studio Talkback' },
        { id: 'starting_intermission', name: '04 - BRB / Standby' },
      ],
      chatSettings: {
        maxDomNodes: 60,
        opacity: theme.chatBgOpacity,
        font: theme.fontFamily,
      }
    };

    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'producer-stream-os-config.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported producer-stream-os-config.json');
  };

  return (
    <div className="min-h-screen bg-[#090b10] text-slate-100 flex flex-col selection:bg-amber-500 selection:text-black">
      
      {/* Primary Studio Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        obsState={obsState}
        midiConnected={midiConnected}
        activePresetName={theme.name}
        onExportConfig={handleExportConfig}
      />

      {/* Floating Status Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/95 border border-amber-500/60 text-amber-300 text-xs font-tech font-bold shadow-2xl backdrop-blur-md animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 flex flex-col gap-6">
        
        {activeTab === 'cockpit' ? (
          <div className="flex flex-col gap-6">
            
            {/* Cockpit Sub-Navigation Bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-800/80">
              <button
                id="subtab-canvas"
                onClick={() => setCockpitSubTab('canvas_preview')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-tech font-bold transition-all shrink-0 ${
                  cockpitSubTab === 'canvas_preview'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Monitor className="w-3.5 h-3.5 text-amber-400" />
                <span>1080p Broadcast Preview</span>
              </button>

              <button
                id="subtab-theme"
                onClick={() => setCockpitSubTab('admin_theme')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-tech font-bold transition-all shrink-0 ${
                  cockpitSubTab === 'admin_theme'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Palette className="w-3.5 h-3.5 text-amber-400" />
                <span>Admin & Theme Studio (Sec 2.0)</span>
              </button>

              <button
                id="subtab-chat"
                onClick={() => setCockpitSubTab('unified_chat')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-tech font-bold transition-all shrink-0 ${
                  cockpitSubTab === 'unified_chat'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                <span>Unified Chat Hub (Sec 1.0)</span>
              </button>

              <button
                id="subtab-midi"
                onClick={() => setCockpitSubTab('midi_studio')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-tech font-bold transition-all shrink-0 ${
                  cockpitSubTab === 'midi_studio'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                <span>Web MIDI Hardware Studio (Sec 4.0)</span>
              </button>

              <button
                id="subtab-assets"
                onClick={() => setCockpitSubTab('assets_slots')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-tech font-bold transition-all shrink-0 ${
                  cockpitSubTab === 'assets_slots'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <FolderPlus className="w-3.5 h-3.5 text-pink-400" />
                <span>Modular Drop-In Assets (Sec 5.0)</span>
              </button>
            </div>

            {/* Sub-view switcher */}
            {cockpitSubTab === 'canvas_preview' && (
              <div className="flex flex-col gap-6">
                <LiveOverlayCanvas
                  theme={theme}
                  chatMessages={chatMessages}
                  activeScene={activeScene}
                  onSelectScene={handleSelectScene}
                  obsState={obsState}
                  onToggleMicMute={handleToggleMicMute}
                  stingerActive={stingerActive}
                  onTriggerStinger={handleTriggerStinger}
                  filterCutoff={filterCutoff}
                />

                {/* Quick Access Cockpit Controls */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-tech font-bold text-slate-200">Active DAW Track</div>
                      <div className="text-[11px] font-mono-code text-amber-400">{theme.nowPlayingTrack}</div>
                    </div>
                    <button
                      onClick={() => setCockpitSubTab('admin_theme')}
                      className="text-xs font-tech text-slate-400 hover:text-slate-200 underline"
                    >
                      Edit DAW Info
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-tech font-bold text-slate-200">Unified Chat Feed</div>
                      <div className="text-[11px] font-mono-code text-slate-400">{chatMessages.length} Messages in Buffer</div>
                    </div>
                    <button
                      onClick={() => setCockpitSubTab('unified_chat')}
                      className="text-xs font-tech text-slate-400 hover:text-slate-200 underline"
                    >
                      Open Chat Deck
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-tech font-bold text-slate-200">MIDI Pad Controller</div>
                      <div className="text-[11px] font-mono-code text-cyan-400">16 Pads • 2 Knobs Active</div>
                    </div>
                    <button
                      onClick={() => setCockpitSubTab('midi_studio')}
                      className="text-xs font-tech text-cyan-400 hover:text-cyan-300 underline"
                    >
                      Map Hardware
                    </button>
                  </div>
                </div>
              </div>
            )}

            {cockpitSubTab === 'admin_theme' && (
              <AdminDashboard
                theme={theme}
                onUpdateTheme={handleUpdateTheme}
                onSelectPreset={handleSelectPreset}
                obsState={obsState}
                onToggleObsConnect={handleToggleObsConnect}
                onSendObsRpc={handleSendObsRpc}
                onSelectScene={handleSelectScene}
                onToggleMicMute={handleToggleMicMute}
                onTriggerStinger={handleTriggerStinger}
              />
            )}

            {cockpitSubTab === 'unified_chat' && (
              <UnifiedChatPanel
                messages={chatMessages}
                onSendMessage={handleSendMessage}
                onTogglePin={handleTogglePin}
                onSimulateIncoming={handleSimulateIncomingChat}
                accentColor={theme.accentColor}
              />
            )}

            {cockpitSubTab === 'midi_studio' && (
              <MidiControllerStudio
                bindings={midiBindings}
                onUpdateBinding={handleUpdateBinding}
                onSelectScene={handleSelectScene}
                onToggleMicMute={handleToggleMicMute}
                onTriggerStinger={handleTriggerStinger}
                filterCutoff={filterCutoff}
                onUpdateFilterCutoff={setFilterCutoff}
                obsState={obsState}
              />
            )}

            {cockpitSubTab === 'assets_slots' && (
              <AssetPersonalizationPanel
                onExportManifest={handleExportConfig}
              />
            )}

          </div>
        ) : (
          <TechSpecManualView
            onExportConfig={handleExportConfig}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-4 px-6 bg-[#080a0f] text-center text-xs font-tech text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-slate-400">PRODUCER STREAM OS</span>
          <span>•</span>
          <span>$80 Turnkey Broadcast System for Music Creators</span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono-code">
          <span>DPC Latency: &lt; 0.8ms (ASIO Safe)</span>
          <span>OBS WebSocket: v5.x JSON-RPC</span>
          <span>WebM VP9 Alpha 60fps</span>
        </div>
      </footer>

    </div>
  );
}
