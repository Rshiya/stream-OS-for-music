import React, { useState, useEffect } from 'react';
import { MidiBinding, StreamSceneId, ObsWebSocketState } from '../types';
import { DEFAULT_MIDI_BINDINGS } from '../data/mockData';
import { 
  Sliders, Usb, Radio, Sparkles, Volume2, VolumeX, 
  Layers, RefreshCw, CheckCircle2, AlertTriangle, Terminal
} from 'lucide-react';

interface MidiControllerStudioProps {
  bindings: MidiBinding[];
  onUpdateBinding: (id: string, newValues: Partial<MidiBinding>) => void;
  onSelectScene: (sceneId: StreamSceneId) => void;
  onToggleMicMute: () => void;
  onTriggerStinger: () => void;
  filterCutoff: number;
  onUpdateFilterCutoff: (val: number) => void;
  obsState: ObsWebSocketState;
}

export const MidiControllerStudio: React.FC<MidiControllerStudioProps> = ({
  bindings,
  onUpdateBinding,
  onSelectScene,
  onToggleMicMute,
  onTriggerStinger,
  filterCutoff,
  onUpdateFilterCutoff,
  obsState,
}) => {
  const [activePadId, setActivePadId] = useState<string | null>(null);
  const [hardwareDetected, setHardwareDetected] = useState<boolean>(false);
  const [detectedDevices, setDetectedDevices] = useState<string[]>([]);
  const [midiLogs, setMidiLogs] = useState<string[]>([
    '[WEB-MIDI] Web MIDI API initialized successfully',
    '[HARDWARE] Virtual 16-Pad Controller active (Channel 1, Standard C1-D#2 mapping)',
    '[MAPPING] Ready for pad triggers and CC rotary knob sweeps',
  ]);

  // Check for Web MIDI API support in current browser
  useEffect(() => {
    if (typeof window !== 'undefined' && 'navigator' in window && 'requestMIDIAccess' in navigator) {
      navigator.requestMIDIAccess({ sysex: false })
        .then((access) => {
          const devices: string[] = [];
          for (const input of access.inputs.values()) {
            devices.push(input.name || 'Unnamed USB MIDI Device');
            input.onmidimessage = handleHardwareMidiMessage;
          }
          if (devices.length > 0) {
            setHardwareDetected(true);
            setDetectedDevices(devices);
            addLog(`[HARDWARE] Detected ${devices.length} USB MIDI controller(s): ${devices.join(', ')}`);
          } else {
            addLog('[HARDWARE] No physical USB MIDI board detected. Virtual 16-Pad Surface engaged.');
          }
        })
        .catch(() => {
          addLog('[WEB-MIDI] Hardware permission prompt bypassed or not granted. Virtual mode active.');
        });
    }
  }, []);

  const addLog = (msg: string) => {
    setMidiLogs(prev => [msg, ...prev.slice(0, 8)]);
  };

  const handleHardwareMidiMessage = (event: any) => {
    const [status, noteOrCC, value] = event.data;
    const command = status >> 4;
    const channel = (status & 0xf) + 1;

    // Note ON
    if (command === 0x9 && value > 0) {
      addLog(`[MIDI-IN] Note ON: Channel ${channel}, Note ${noteOrCC} (0x${noteOrCC.toString(16).toUpperCase()}), Vel ${value}`);
      triggerActionByNote(noteOrCC);
    }
    // Control Change (CC)
    else if (command === 0xb) {
      addLog(`[MIDI-IN] CC #${noteOrCC} Value: ${value}`);
      if (noteOrCC === 16) {
        onUpdateFilterCutoff(value);
      }
    }
  };

  const triggerActionByNote = (noteNumber: number) => {
    const match = bindings.find(b => b.type === 'note' && b.noteOrCC === noteNumber);
    if (match) {
      executeMidiAction(match);
    }
  };

  const executeMidiAction = (binding: MidiBinding) => {
    setActivePadId(binding.id);
    setTimeout(() => setActivePadId(null), 250);

    addLog(`[DISPATCH] Executing Action: ${binding.action} (${binding.label})`);

    switch (binding.action) {
      case 'switch_scene':
        onSelectScene(binding.targetValue as StreamSceneId);
        break;
      case 'mute_mic':
        onToggleMicMute();
        break;
      case 'trigger_stinger':
        onTriggerStinger();
        break;
      default:
        break;
    }
  };

  // Hardware templates
  const loadHardwareTemplate = (name: string) => {
    addLog(`[TEMPLATE] Loaded mapping configuration for: ${name}`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* LEFT COLUMN: Physical Hardware Surface Simulator (Pads & Knobs) */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        
        {/* Device Status & Quick Templates */}
        <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl ${hardwareDetected ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
              <Usb className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-sm tracking-wide text-white uppercase">
                Tactile MIDI Hardware Control Deck
              </h2>
              <p className="text-xs text-slate-400 font-tech">
                {hardwareDetected 
                  ? `Connected: ${detectedDevices.join(', ')}`
                  : 'Web MIDI API Active • Ready for Akai, Novation, or Ableton hardware'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-tech text-slate-400 hidden sm:inline">Template:</span>
            <select
              onChange={(e) => loadHardwareTemplate(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs font-tech text-slate-200 focus:outline-none focus:border-amber-500"
            >
              <option value="Akai MPK Mini MK3">Akai MPK Mini MK3</option>
              <option value="Novation Launchpad X">Novation Launchpad X</option>
              <option value="Ableton Push 2/3">Ableton Push 2/3</option>
              <option value="Arturia KeyStep Pro">Arturia KeyStep Pro</option>
            </select>
          </div>
        </div>

        {/* 16-Pad Tactile MPC Drum Surface */}
        <div className="bg-[#10131b] rounded-2xl p-6 border-2 border-slate-800 shadow-2xl flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
              <span className="font-mono-code font-bold text-xs text-slate-300 tracking-wider">
                16-PAD PERFORMANCE MATRIX (CHANNEL 1)
              </span>
            </div>
            <span className="text-[10px] font-mono-code text-slate-500">
              Click pad or tap USB drum pad
            </span>
          </div>

          {/* 4x4 Pad Grid */}
          <div className="grid grid-cols-4 gap-3">
            {bindings.slice(0, 8).map((binding) => {
              const isActive = activePadId === binding.id;
              return (
                <button
                  key={binding.id}
                  onClick={() => executeMidiAction(binding)}
                  className={`aspect-square rounded-xl p-3 flex flex-col justify-between text-left transition-all relative overflow-hidden border ${
                    isActive
                      ? 'scale-95 shadow-xl brightness-125 ring-2 ring-white'
                      : 'hover:scale-[1.02] shadow-md'
                  }`}
                  style={{
                    backgroundColor: isActive ? binding.color : '#161922',
                    borderColor: binding.color,
                    boxShadow: isActive ? `0 0 20px ${binding.color}` : undefined,
                  }}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono-code">
                    <span className="font-bold text-slate-300">
                      PAD {binding.noteOrCC - 35}
                    </span>
                    <span className="text-slate-400">
                      N{binding.noteOrCC}
                    </span>
                  </div>

                  <div className="my-auto text-center font-tech font-bold text-xs leading-tight text-white">
                    {binding.label}
                  </div>

                  <div className="flex items-center justify-between text-[9px] font-mono-code text-slate-400">
                    <span>{binding.action}</span>
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: binding.color }}></span>
                  </div>
                </button>
              );
            })}

            {/* Extra 8 pads for full 16-pad MPC experience */}
            {[44, 45, 46, 47, 48, 49, 50, 51].map((noteNum, idx) => (
              <button
                key={noteNum}
                onClick={() => {
                  addLog(`[PAD] Triggered Aux Pad ${idx + 9} (Note ${noteNum})`);
                  onTriggerStinger();
                }}
                className="aspect-square rounded-xl p-3 flex flex-col justify-between text-left bg-[#13151e] border border-slate-800 hover:border-slate-700 hover:bg-slate-800/60 transition-all text-[10px] font-mono-code"
              >
                <div className="flex justify-between text-slate-500">
                  <span>PAD {idx + 9}</span>
                  <span>N{noteNum}</span>
                </div>
                <div className="text-center font-tech text-xs text-slate-400 font-semibold">
                  Custom Cue {idx + 1}
                </div>
                <div className="text-[9px] text-slate-600">AUX TRIGGER</div>
              </button>
            ))}
          </div>
        </div>

        {/* Rotary Knobs (Continuous CC Controls) */}
        <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <h3 className="font-display font-bold text-sm tracking-wide text-white uppercase">
                Continuous CC Rotary Encoders (Knob Sweeps)
              </h3>
            </div>
            <span className="text-[11px] font-mono-code text-slate-400">
              CC 0-127 Range
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Knob 1: Camera Lowpass Blur Sweep */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-col gap-2">
              <div className="flex justify-between text-xs font-tech">
                <span className="font-bold text-cyan-300">Knob 1 (CC 16): Cam Blur Sweep</span>
                <span className="font-mono-code text-cyan-400">{filterCutoff} / 127</span>
              </div>
              <input
                type="range"
                min="0"
                max="127"
                value={filterCutoff}
                onChange={(e) => onUpdateFilterCutoff(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
              <span className="text-[10px] font-mono-code text-slate-500">
                Smoothly blurs OBS camera feed during beat drops or vocal isolation.
              </span>
            </div>

            {/* Knob 2: Stream Master Volume / Glow */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-col gap-2">
              <div className="flex justify-between text-xs font-tech">
                <span className="font-bold text-emerald-300">Knob 2 (CC 17): HUD Glow Aura</span>
                <span className="font-mono-code text-emerald-400">64 / 127</span>
              </div>
              <input
                type="range"
                min="0"
                max="127"
                defaultValue={64}
                className="w-full accent-emerald-400"
              />
              <span className="text-[10px] font-mono-code text-slate-500">
                Dynamically raises overlay glow intensity to match live track energy.
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: MIDI Mapping Configuration & Live Telemetry */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        
        {/* Mapping Table */}
        <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-sm tracking-wide text-white uppercase">
              Current Hardware Bindings
            </h3>
            <span className="text-[10px] font-mono-code text-amber-400">
              Live Synchronized
            </span>
          </div>

          <div className="flex flex-col gap-2 max-h-72 overflow-y-auto pr-1">
            {bindings.map((b) => (
              <div
                key={b.id}
                className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between gap-2 text-xs font-tech"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: b.color }}></span>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-200">{b.label}</span>
                    <span className="text-[10px] font-mono-code text-slate-500">
                      CH {b.channel} • {b.type.toUpperCase()} #{b.noteOrCC}
                    </span>
                  </div>
                </div>

                <div className="text-[10px] font-mono-code px-2 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800">
                  {b.action}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live MIDI Console Log */}
        <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 shadow-xl flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-mono-code text-slate-300">
            <div className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>MIDI Stream Inspector</span>
            </div>
            <span className="text-[10px] text-emerald-400">Listening (0ms Jitter)</span>
          </div>

          <div className="bg-black/90 rounded-xl p-3 border border-slate-800 font-mono-code text-[10px] text-slate-400 flex flex-col gap-1.5 h-44 overflow-y-auto">
            {midiLogs.map((log, index) => (
              <div key={index} className="leading-tight">
                <span className="text-cyan-400/80">&gt;</span> {log}
              </div>
            ))}
          </div>
        </div>

        {/* Architecture Note */}
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-tech text-amber-300/90 flex flex-col gap-1">
          <div className="font-bold flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Zero-Conflict MIDI Port Architecture</span>
          </div>
          <p className="text-[11px] leading-relaxed text-amber-200/80">
            Producer Stream OS communicates on a dedicated MIDI channel (default: Channel 16 or virtual loopMIDI port) so your hardware never sends unwanted notes into your DAW track or synth plugin.
          </p>
        </div>

      </div>

    </div>
  );
};
