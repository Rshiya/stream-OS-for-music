import React, { useState } from 'react';
import { SpecSubTab } from '../types';
import { SPEC_SECTIONS } from '../data/specContent';
import { 
  BookOpen, CheckSquare, Square, Package, Download, Terminal, 
  ChevronRight, Layers, Radio, Sliders, Palette, Zap, CheckCircle2,
  FolderTree, FileText, Cpu, Clock, Award, ShieldCheck, Copy
} from 'lucide-react';

interface TechSpecManualViewProps {
  onExportConfig: () => void;
}

export const TechSpecManualView: React.FC<TechSpecManualViewProps> = ({
  onExportConfig,
}) => {
  const [activeSectionKey, setActiveSectionKey] = useState<string>('taskB');
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: false,
    4: false,
    5: false,
    6: false,
  });
  const [copiedScript, setCopiedScript] = useState<boolean>(false);

  const toggleStep = (stepNumber: number) => {
    setCompletedSteps(prev => ({
      ...prev,
      [stepNumber]: !prev[stepNumber],
    }));
  };

  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPct = Math.round((completedCount / 6) * 100);

  const activeSection = SPEC_SECTIONS[activeSectionKey] || SPEC_SECTIONS['taskB'];

  const downloadSceneCollectionJson = () => {
    const sceneJson = {
      name: "Producer Stream OS (1080p60 Master)",
      version: "30.1.2",
      scenes: [
        {
          name: "01 - DAW Fullscreen + Cam PiP",
          sources: [
            { name: "DAW_Display_Capture", type: "monitor_capture" },
            { name: "Producer_Webcam_Bezel", type: "browser_source", url: "http://localhost:3000/overlay/frame" },
            { name: "Chat_HUD_Layer", type: "browser_source", url: "http://localhost:3000/overlay/chat" },
            { name: "Ticker_Marquee_Footer", type: "browser_source", url: "http://localhost:3000/overlay/ticker" }
          ]
        },
        {
          name: "02 - Beatmaking Split (MPC / Synth)",
          sources: [
            { name: "Overhead_MPC_Cam", type: "dshow_input" },
            { name: "DAW_Window_Crop", type: "window_capture" },
            { name: "Chat_HUD_Layer", type: "browser_source", url: "http://localhost:3000/overlay/chat" },
            { name: "Stereo_Peak_Meter", type: "browser_source", url: "http://localhost:3000/overlay/hud" }
          ]
        },
        {
          name: "03 - Studio Talkback & Q&A",
          sources: [
            { name: "Full_Studio_Cam", type: "dshow_input" },
            { name: "Large_Chat_Deck", type: "browser_source", url: "http://localhost:3000/overlay/chat?scale=1.2" }
          ]
        },
        {
          name: "04 - Intermission / Standby",
          sources: [
            { name: "Tape_Reel_Loop", type: "ffmpeg_source", local_file: "assets/backgrounds/ambient_tape_machine_loop.webm" },
            { name: "Starting_Soon_HUD", type: "browser_source", url: "http://localhost:3000/overlay/standby" }
          ]
        }
      ],
      transitions: [
        {
          name: "Producer_OS_Alpha_Wipe",
          type: "stinger_transition",
          path: "assets/stingers/producer_os_stinger_alpha.webm",
          transition_point: 750
        }
      ]
    };

    const blob = new Blob([JSON.stringify(sceneJson, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Producer_Stream_OS_Scene_Collection.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Top Hero Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-950 p-6 rounded-2xl border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Award className="w-5 h-5 text-amber-400" />
            <h2 className="font-display font-extrabold text-base tracking-wide text-white uppercase">
              Producer Stream OS — Product Specification & User Guide ($80)
            </h2>
          </div>
          <p className="text-xs text-slate-300 font-tech max-w-3xl leading-relaxed">
            Engineered exclusively for music producers streaming on YouTube and Twitch. This master specification details the low-latency communication architecture, OBS WebSocket 5.x remote surface, Web MIDI hardware mapping, and 20-minute turnkey deployment.
          </p>
        </div>

        {/* Action Downloads */}
        <div className="flex items-center gap-2.5 flex-wrap shrink-0">
          <button
            onClick={downloadSceneCollectionJson}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-tech font-bold transition-all"
            title="Download ready-to-import OBS 30+ Scene Collection JSON"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>Download OBS Scenes JSON</span>
          </button>

          <button
            onClick={onExportConfig}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-tech font-bold shadow-lg shadow-amber-500/20 transition-all"
            title="Download user configuration manifest"
          >
            <Download className="w-4 h-4" />
            <span>Download Config JSON</span>
          </button>
        </div>
      </div>

      {/* Main Documentation Layout: Nav Tabs on Left, Interactive Reader on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Navigation Bar */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 shadow-xl flex flex-col gap-2">
            <span className="text-[10px] font-mono-code font-bold uppercase tracking-wider text-slate-400 px-2">
              Execution Tasks & Guides
            </span>

            {[
              { id: 'taskB', label: 'Task B: 20-Min Install Manual', badge: 'Turnkey', icon: Clock },
              { id: 'taskA', label: 'Task A: $80 Product Inventory', badge: '1.42 GB', icon: Package },
              { id: 'taskC', label: 'Task C: Brand & Aesthetic Guide', badge: 'Styling', icon: Palette },
            ].map((item) => {
              const Icon = item.icon;
              const isSelected = activeSectionKey === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSectionKey(item.id)}
                  className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-amber-500/15 border-amber-500/50 text-amber-300 shadow-sm'
                      : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-amber-400' : 'text-slate-400'}`} />
                    <span className="font-tech font-bold text-xs">{item.label}</span>
                  </div>
                  <span className="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                    {item.badge}
                  </span>
                </button>
              );
            })}

            <div className="my-2 border-t border-slate-800/80"></div>

            <span className="text-[10px] font-mono-code font-bold uppercase tracking-wider text-slate-400 px-2">
              Technical Architecture Specs
            </span>

            {[
              { id: 'section1', label: '1.0 Communication Architecture', badge: 'Chat Relay', icon: Layers },
              { id: 'section2', label: '2.0 Dynamic Admin & OBS v5', badge: 'WebSocket', icon: Radio },
              { id: 'section3', label: '3.0 Performance Visuals & DPC', badge: '0.8ms Latency', icon: Zap },
              { id: 'section4', label: '4.0 MIDI Integration Strategy', badge: 'Hardware', icon: Sliders },
              { id: 'section5', label: '5.0 Modular Personalization', badge: 'Zero-Code', icon: FolderTree },
            ].map((item) => {
              const Icon = item.icon;
              const isSelected = activeSectionKey === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSectionKey(item.id)}
                  className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-300 shadow-sm'
                      : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <span className="font-tech font-semibold text-xs">{item.label}</span>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 ${isSelected ? 'text-cyan-400' : 'text-slate-600'}`} />
                </button>
              );
            })}
          </div>

          {/* Quick Stats Widget */}
          <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 shadow-xl text-xs font-tech text-slate-400 flex flex-col gap-2">
            <div className="flex items-center justify-between text-slate-300 font-bold">
              <span>Installation Progress</span>
              <span className="text-amber-400 font-mono-code">{progressPct}%</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300" style={{ width: `${progressPct}%` }}></div>
            </div>
            <span className="text-[11px] text-slate-500">
              {completedCount} of 6 onboarding setup milestones checked.
            </span>
          </div>
        </div>

        {/* Right Reader Area */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Active Section Header */}
          <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono-code font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {activeSection.badge}
              </span>
              <span className="text-xs font-mono-code text-slate-400">
                {activeSection.readingTime}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-wide">
              {activeSection.title}
            </h1>
            <p className="text-sm font-tech text-slate-300 leading-relaxed">
              {activeSection.subtitle}
            </p>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 text-xs font-tech text-slate-400 leading-relaxed italic">
              "{activeSection.summary}"
            </div>
          </div>

          {/* Section Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activeSection.keyHighlights.map((h, i) => (
              <div
                key={i}
                className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 shadow-md flex flex-col gap-1.5"
              >
                <div className="flex items-center gap-2 font-tech font-bold text-xs text-white">
                  <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                  <span>{h.title}</span>
                </div>
                <p className="text-xs text-slate-400 font-tech leading-relaxed">
                  {h.desc}
                </p>
              </div>
            ))}
          </div>

          {/* If Task B is active: Interactive 20-Minute Installation Checklist */}
          {activeSectionKey === 'taskB' && (
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-display font-bold text-sm tracking-wide text-white uppercase">
                    Interactive 20-Minute Turnkey Setup Checklist
                  </h3>
                </div>
                <span className="text-xs font-mono-code text-emerald-400">
                  {completedCount} / 6 Complete
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {[
                  {
                    step: 1,
                    title: 'Step 1: Extract Zip & Run Launcher',
                    time: '02:00',
                    desc: 'Unzip Producer_Stream_OS_v1.0.zip and double-click Start_Producer_Stream_OS.bat (Windows) or .command (macOS). The local dashboard opens on localhost:3000.'
                  },
                  {
                    step: 2,
                    title: 'Step 2: Import OBS Scene Collection',
                    time: '06:00',
                    desc: 'In OBS 30+, go to Scene Collection -> Import -> Choose Producer_Stream_OS_1080p60_Master.json. All 4 studio scenes and browser source layers load automatically.'
                  },
                  {
                    step: 3,
                    title: 'Step 3: Enable OBS WebSocket 5.x',
                    time: '09:00',
                    desc: 'In OBS Tools -> WebSocket Server Settings, check "Enable WebSocket Server" on Port 4455. Return to dashboard and click Connect to establish RPC sync.'
                  },
                  {
                    step: 4,
                    title: 'Step 4: Connect Twitch & YouTube Chat',
                    time: '13:00',
                    desc: 'In the Unified Chat tab, enter channel usernames. Incoming messages flow into a single unified feed without opening browser tabs.'
                  },
                  {
                    step: 5,
                    title: 'Step 5: Map USB MIDI Drum Pads & Knobs',
                    time: '16:30',
                    desc: 'Plug in Akai MPC / Novation Launchpad. In the MIDI Studio tab, grant Web MIDI permission. Tap pads to verify instant scene switching.'
                  },
                  {
                    step: 6,
                    title: 'Step 6: DAW Audio Buffer & DPC Latency Check',
                    time: '18:30',
                    desc: 'Run a project in Ableton/FL Studio at 128 samples ASIO buffer. Trigger stinger transitions to confirm 100% pop-free playback.'
                  },
                ].map((item) => {
                  const isDone = !!completedSteps[item.step];
                  return (
                    <div
                      key={item.step}
                      onClick={() => toggleStep(item.step)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                        isDone 
                          ? 'bg-emerald-950/20 border-emerald-500/40 text-slate-200' 
                          : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="mt-0.5">
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-500" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={`font-tech font-bold text-xs ${isDone ? 'text-emerald-300' : 'text-slate-100'}`}>
                            {item.title}
                          </h4>
                          <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                            {item.time}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 font-tech leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Technical Specifications Table */}
          {activeSection.technicalSpecs && (
            <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col gap-3">
              <h3 className="font-display font-bold text-xs tracking-wider text-slate-300 uppercase">
                Technical Blueprint & Protocol Specifications
              </h3>
              <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800">
                {activeSection.technicalSpecs.map((spec, idx) => (
                  <div 
                    key={idx} 
                    className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 text-xs font-tech gap-1 border-b border-slate-800/80 last:border-b-0 ${
                      idx % 2 === 0 ? 'bg-slate-950' : 'bg-slate-900/40'
                    }`}
                  >
                    <span className="font-semibold text-slate-400">{spec.label}</span>
                    <span className="font-mono-code text-slate-200">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Code Block Inspector */}
          {activeSection.codeBlock && (
            <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs font-mono-code text-slate-300">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-amber-400" />
                  <span>{activeSection.codeBlock.filename}</span>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(activeSection.codeBlock!.code);
                    setCopiedScript(true);
                    setTimeout(() => setCopiedScript(false), 2000);
                  }}
                  className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200"
                >
                  {copiedScript ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedScript ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <pre className="bg-black/95 p-4 rounded-xl border border-slate-800 overflow-x-auto text-[11px] font-mono-code text-emerald-400 leading-relaxed">
                <code>{activeSection.codeBlock.code}</code>
              </pre>
            </div>
          )}

          {/* Detailed Narrative Documentation */}
          <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col gap-4 text-xs font-tech text-slate-300 leading-relaxed">
            {activeSection.contentHtml.map((paragraph, index) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="font-display font-bold text-sm text-white pt-2 border-t border-slate-800/60 first:border-0 first:pt-0">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('```')) {
                return (
                  <pre key={index} className="bg-black p-4 rounded-xl border border-slate-800 font-mono-code text-[10px] text-slate-300 overflow-x-auto">
                    {paragraph.replace(/```(text)?/g, '')}
                  </pre>
                );
              }
              return (
                <p key={index} className="text-slate-300">
                  {paragraph}
                </p>
              );
            })}
          </div>

        </div>

      </div>

    </div>
  );
};
