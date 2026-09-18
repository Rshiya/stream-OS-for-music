export interface SpecSection {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  readingTime: string;
  summary: string;
  contentHtml: string[];
  keyHighlights: { title: string; desc: string; iconName: string }[];
  technicalSpecs?: { label: string; value: string }[];
  codeBlock?: { language: string; filename: string; code: string };
}

export const SPEC_SECTIONS: Record<string, SpecSection> = {
  section1: {
    id: 'section1',
    badge: 'Section 1.0',
    title: 'Communication Architecture',
    subtitle: 'Unified YouTube & Twitch Real-Time Aggregator with Admin Command Center',
    readingTime: '4 min read',
    summary: 'A resilient, zero-tab-switching chat aggregation pipeline that unifies IRC (Twitch) and Live Chat API v3 (YouTube) into a consolidated, low-latency WebSocket feed displayed in an OBS Browser Source and local admin station.',
    keyHighlights: [
      {
        title: 'Zero Tab-Switching',
        desc: 'Producers stay 100% focused inside their DAW without opening multiple browser tabs that burn CPU and RAM.',
        iconName: 'Layout'
      },
      {
        title: 'Platform-Agnostic Schema',
        desc: 'Normalizes Twitch tags and YouTube JSON payloads into an identical unified event structure with badges, subs, and tips.',
        iconName: 'GitMerge'
      },
      {
        title: 'Local WebSocket Relay',
        desc: 'Runs on a tiny Node/Vite local daemon on localhost:3000 consuming less than 18MB RAM and <0.2% CPU.',
        iconName: 'Server'
      },
      {
        title: 'OBS Hardware Acceleration',
        desc: 'Browser source is GPU-composited with virtualized DOM node limits to prevent memory accumulation during 8-hour streams.',
        iconName: 'Cpu'
      }
    ],
    technicalSpecs: [
      { label: 'Ingress Protocols', value: 'Twitch IRC over WSS (RFC 6455) + YouTube Data API v3 Polling / PubSub' },
      { label: 'Egress Protocol', value: 'Local WebSocket (ws://localhost:3000/ws/chat)' },
      { label: 'Message Latency', value: '< 120ms (Twitch), ~1.2s (YouTube Live Chat polling quota limit)' },
      { label: 'DOM Retention Limit', value: 'Max 60 rendered DOM nodes (older messages culled via ring buffer)' },
      { label: 'Memory Footprint', value: 'Under 22MB heap allocation on OBS CEF process' }
    ],
    codeBlock: {
      language: 'typescript',
      filename: 'src/server/chat-relay.ts (Unified Normalizer)',
      code: `// Normalized Cross-Platform Chat Event Schema
interface UnifiedStreamMessage {
  id: string;
  platform: 'twitch' | 'youtube';
  author: {
    displayName: string;
    badges: ('moderator' | 'subscriber' | 'vip' | 'verified')[];
    color: string;
    avatarUrl?: string;
  };
  content: {
    rawText: string;
    emotes: { id: string; name: string; url: string; positions: [number, number][] }[];
  };
  monetization?: {
    type: 'superchat' | 'bits' | 'sub_gift';
    amount: string;
    tier?: string;
  };
  timestamp: number;
}

// Low-latency local broadcast to OBS Browser Source and Admin HUD
export function broadcastToOverlays(msg: UnifiedStreamMessage) {
  const payload = JSON.stringify({ event: 'CHAT_MSG', data: msg });
  connectedBrowserSources.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(payload);
    }
  });
}`
    },
    contentHtml: [
      `### 1.1 The Dual-Platform Streaming Problem for Music Producers`,
      `Music producers face a severe bottleneck when multi-streaming to YouTube and Twitch. Running two external chat windows alongside a resource-intensive Digital Audio Workstation (such as Ableton Live, FL Studio, or Logic Pro) introduces severe multitasking friction. Every stray browser tab consumes graphics memory, triggers background JavaScript garbage collection, and creates the risk of audio driver dropouts.`,
      `### 1.2 Ingress Pipeline & Normalization`,
      `Producer Stream OS resolves this through a lightweight local background daemon. The service connects directly to Twitch's IRC Gateway via secure WebSocket and YouTube's LiveChatMessages endpoint. Incoming messages are processed through an event pipeline that normalizes emotes, usernames, badges, and monetization events into a single unified JSON contract.`,
      `### 1.3 Producer Command Deck & Moderation Interface`,
      `Inside the local Producer Stream OS Dashboard, the producer has access to an integrated VIP Chat Deck. From this single screen, the producer can:`,
      `• Pin insightful feedback or track collaboration questions to the broadcast overlay with a single click or MIDI pad trigger.`,
      `• Filter views between 'All Messages', 'Subscribers / Members Only', or 'Superchats & Bits'.`,
      `• Set up audio cues for new subscribers so that audio feedback plays quietly through the monitoring headphone bus without entering the master mix.`
    ]
  },
  section2: {
    id: 'section2',
    badge: 'Section 2.0',
    title: 'Dynamic Admin Dashboard & OBS WebSocket 5.x',
    subtitle: 'Local Control Surface with Real-Time Reactive Styling and Telemetry',
    readingTime: '5 min read',
    summary: 'A browser-based management console that binds directly to OBS Studio 30+ via OBS WebSocket 5.x protocol, delivering zero-latency palette shifting, font morphing, and live ticker track syncing without reloading browser sources.',
    keyHighlights: [
      {
        title: 'Native WebSocket 5.x',
        desc: 'Uses modern RFC 6455 JSON-RPC 2.0 with SHA256 challenge authentication built into OBS Studio 28+ / 30+.',
        iconName: 'Radio'
      },
      {
        title: 'CSS Custom Properties Injection',
        desc: 'Overlays update colors, glows, and borders instantly via postMessage and WebSocket broadcast without browser source reloads.',
        iconName: 'Palette'
      },
      {
        title: 'Live Producer Ticker',
        desc: 'Broadcast your current DAW project, BPM, key signature, and custom announcements across the stream footer in real time.',
        iconName: 'Activity'
      },
      {
        title: 'Hardware Telemetry',
        desc: 'Monitors dropped frames, stream bitrate, and audio clipping warnings in the producer top bar.',
        iconName: 'ShieldAlert'
      }
    ],
    technicalSpecs: [
      { label: 'OBS Protocol Version', value: 'OBS WebSocket v5.x (Subprotocol: obswebsocket.json)' },
      { label: 'Default Connection Port', value: 'localhost:4455 (Configurable in Dashboard)' },
      { label: 'Auth Handshake', value: 'PBKDF2 SHA256 salt & challenge response' },
      { label: 'State Sync Latency', value: '< 16ms (matches 60fps monitor refresh)' },
      { label: 'Dynamic Variable Scope', value: '42 reactive CSS custom tokens (--accent, --glow, --border-radius, etc.)' }
    ],
    codeBlock: {
      language: 'json',
      filename: 'obs-websocket-v5-request.json (Scene Switch Payload)',
      code: `{
  "op": 6,
  "d": {
    "requestType": "SetCurrentProgramScene",
    "requestId": "producer-os-switch-scene-01",
    "requestData": {
      "sceneName": "02 - Beatmaking Split (MPC / Synth)"
    }
  }
}`
    },
    contentHtml: [
      `### 2.1 The OBS WebSocket 5.x Architecture`,
      `OBS Studio 28 and newer integrated the rewritten OBS WebSocket 5.0 protocol directly into the core application, eliminating the need for third-party binary plugins. Producer Stream OS communicates natively with OBS via this high-performance JSON-RPC socket running locally on port 4455.`,
      `### 2.2 Seamless Style Re-Skinning Without Source Reloads`,
      `In traditional stream packages, changing a color or font requires opening OBS, modifying a Browser Source URL parameter, and triggering a hard page reload which flashes white or tears video frames on stream.`,
      `Producer Stream OS eliminates this completely: the Admin Dashboard maintains an open WebSocket channel to all active Browser Sources (` + '`hud.html`' + `, ` + '`chat.html`' + `, ` + '`ticker.html`' + `). When the producer selects a new palette or drags a color slider, a lightweight CSS custom property event is dispatched. The overlays update instantly via CSS transitions with 0ms downtime.`,
      `### 2.3 Live Metadata Ticker Management`,
      `Music stream viewers frequently ask: "What BPM is this?", "What key is the beat in?", "What sample pack is that?". The Admin Dashboard features a dedicated DAW Telemetry card where the producer can update track title, tempo, musical key, and rotating promo announcements in 3 keystrokes.`
    ]
  },
  section3: {
    id: 'section3',
    badge: 'Section 3.0',
    title: 'Performance Optimized Visuals & DAW Latency',
    subtitle: 'Zero-DPC-Latency Motion Design for High-Purity Audio Production',
    readingTime: '5 min read',
    summary: 'A rigorous visual engine engineered specifically to eliminate audio buffer underruns and ASIO driver latency spikes. All transitions and overlays are built exclusively with CSS GPU composites or WebM VP9 with 8-bit alpha.',
    keyHighlights: [
      {
        title: 'ASIO Buffer Protection',
        desc: 'Engineered specifically for 64-sample and 128-sample ASIO buffer sizes at 44.1kHz and 48kHz without audio pops.',
        iconName: 'Zap'
      },
      {
        title: 'WebM VP9 Alpha Stingers',
        desc: 'Transitions are 85% lighter than legacy ProRes 4444 QuickTime files, eliminating 100% CPU thread starvation.',
        iconName: 'Film'
      },
      {
        title: 'CSS Hardware Acceleration',
        desc: 'Overlays strictly rely on transform: translate3d and opacity, avoiding browser CPU reflow and repaint cycles.',
        iconName: 'Layers'
      },
      {
        title: 'Frame Throttling on Inactive Scenes',
        desc: 'Hidden browser sources sleep automatically when inactive, conserving GPU cycles for DSP plugins and softsynths.',
        iconName: 'BatteryCharging'
      }
    ],
    technicalSpecs: [
      { label: 'Stinger Codec', value: 'WebM VP9 (profile 0, YUVA420p 8-bit Alpha)' },
      { label: 'Stinger Bitrate & Size', value: '2,400 kbps average, ~1.8 MB per 1080p60 stinger file' },
      { label: 'ProRes vs WebM Efficiency', value: 'ProRes 4444: 42MB (High I/O) vs WebM VP9: 1.8MB (95% size reduction)' },
      { label: 'DPC Latency Target', value: '< 250 microseconds on Intel Core i7/i9 or AMD Ryzen 9' },
      { label: 'Render Compositor', value: 'DirectX 11 / OpenGL Hardware Composite via CEF' }
    ],
    codeBlock: {
      language: 'bash',
      filename: 'render-webm-alpha.sh (FFmpeg Production Script)',
      code: `# Producer Stream OS - Certified Low-Impact Stinger Render Pipeline
ffmpeg -i stinger_master.mov \\
  -c:v libvpx-vp9 \\
  -pix_fmt yuva420p \\
  -b:v 2500k \\
  -minrate 1500k \\
  -maxrate 3500k \\
  -quality good \\
  -speed 2 \\
  -auto-alt-ref 0 \\
  -an \\
  assets/stingers/producer_os_stinger_alpha.webm`
    },
    contentHtml: [
      `### 3.1 The Hidden Conflict: High-End Audio vs Stream Graphics`,
      `Most graphic designers build stream overlays without understanding real-time audio engineering. In a music production workstation, low-latency audio drivers (ASIO on Windows, CoreAudio on macOS) require constant, uninterrupted CPU access. If the operating system experiences a Deferred Procedure Call (DPC) latency spike above 1000µs, the audio buffer starves—resulting in catastrophic audio clicks, pops, and distortion in the producer's monitors and stream.`,
      `Heavy overlays using video MP4 loops or large ProRes 4444 QuickTime files trigger intense disk I/O and GPU context switching that cause immediate ASIO buffer dropouts.`,
      `### 3.2 The WebM VP9 Alpha Solution`,
      `Producer Stream OS replaces all legacy video stingers with custom-encoded WebM VP9 containers containing an 8-bit alpha channel (` + '`yuva420p`' + `). At 1920x1080 resolution running at 60 FPS:`,
      `• Legacy ProRes 4444 stinger: 38MB to 65MB per file, CPU spike up to 14%.`,
      `• Producer Stream OS WebM VP9: 1.6MB to 2.2MB per file, CPU spike < 0.8%.`,
      `### 3.3 CSS Compositing Rules`,
      `All interface elements, bounding boxes, chat cards, and audio meters utilize hardware-accelerated CSS properties (` + '`transform: translate3d()`' + `, ` + '`opacity`' + `, ` + '`will-change`' + `). DOM layouts never trigger layout recalculations during animations, ensuring 100% of the CPU's primary cores remain dedicated to your DAW's master channel and synth voices.`
    ]
  },
  section4: {
    id: 'section4',
    badge: 'Section 4.0',
    title: 'MIDI Hardware Integration Strategy',
    subtitle: 'Zero-Latency Control of OBS via Physical Music Controllers',
    readingTime: '6 min read',
    summary: 'Turn your Akai MPC, Novation Launchpad, Ableton Push, or keyboard controller into a broadcast production switcher. Maps MIDI Note and Control Change (CC) messages to OBS scenes, mic mutes, and real-time visual sweeps.',
    keyHighlights: [
      {
        title: 'Hardware You Already Own',
        desc: 'Eliminates the need to purchase an auxiliary $150 Elgato Stream Deck. Use your studio beat pads directly.',
        iconName: 'Sliders'
      },
      {
        title: 'Native Web MIDI API & Virtual Bridge',
        desc: 'Browser dashboard detects connected USB MIDI hardware instantly with zero driver installation required.',
        iconName: 'Usb'
      },
      {
        title: 'Expressive Rotary Knob Sweeps',
        desc: 'Continuous CC knobs map to live visual filters—sweep a low-pass camera blur or adjust overlay glow in real time.',
        iconName: 'Disc'
      },
      {
        title: 'Bi-Directional LED Tally Lights',
        desc: 'Sends MIDI Out note messages back to Launchpads and MPCs to illuminate active scenes with matching LED colors.',
        iconName: 'Sun'
      }
    ],
    technicalSpecs: [
      { label: 'Supported Protocols', value: 'MIDI 1.0 / 2.0 (USB Class Compliant)' },
      { label: 'Input Channels', value: 'Channels 1 through 16 (Default: Channel 1 or Channel 16 for dedicated broadcast)' },
      { label: 'Trigger Types', value: 'Note On (Velocity > 0), Note Off, Control Change (CC 0-127)' },
      { label: 'Action Mappings', value: 'Scene Switch, Source Mute, Stinger Wipe, Camera Toggle, Filter Cutoff' },
      { label: 'Input Response Time', value: '< 4 milliseconds over USB high-speed' }
    ],
    codeBlock: {
      language: 'typescript',
      filename: 'src/services/midi-bridge.ts (Web MIDI Dispatcher)',
      code: `// Initialize Web MIDI API and listen for hardware controller triggers
export async function initMidiHardware(onAction: (action: string, param: any) => void) {
  if (!navigator.requestMIDIAccess) {
    console.warn('Web MIDI API not supported in this browser.');
    return;
  }

  const midiAccess = await navigator.requestMIDIAccess();
  for (const input of midiAccess.inputs.values()) {
    input.onmidimessage = (event: WebMidi.MIDIMessageEvent) => {
      const [status, noteOrCC, value] = event.data;
      const command = status >> 4;
      const channel = (status & 0xf) + 1;

      // Note On Message (Pad Hit)
      if (command === 0x9 && value > 0) {
        handlePadTrigger(noteOrCC, value, channel, onAction);
      }
      // Control Change Message (Knob Twist)
      else if (command === 0xb) {
        handleKnobSweep(noteOrCC, value, channel, onAction);
      }
    };
  }
}`
    },
    contentHtml: [
      `### 4.1 Re-purposing Music Hardware for Broadcast Switching`,
      `Every music producer's desk is already outfitted with world-class tactile input devices: 16-pad drum controllers, assignable rotary potentiometers, and keybeds. Buying a generic plastic macro keypad (like an Elgato Stream Deck) clutters precious studio desk space.`,
      `Producer Stream OS includes an integrated MIDI mapping architecture that bridges USB MIDI controllers directly into OBS WebSocket commands.`,
      `### 4.2 Pad Mapping (Note On Commands)`,
      `Drum pads provide instantaneous, tactile confirmation when switching cameras or muting talkback mics during a jam session:`,
      `• Pad 1 (Note 36 / C1): Switch to Scene 1 (DAW Screen + PiP Webcam)`,
      `• Pad 2 (Note 37 / C#1): Switch to Scene 2 (Overhead Synth & MPC Beat Cam Split)`,
      `• Pad 3 (Note 38 / D1): Switch to Scene 3 (Full Studio Artist Camera)`,
      `• Pad 4 (Note 39 / D#1): Switch to Scene 4 (BRB / Starting Soon Intermission)`,
      `• Pad 5 (Note 40 / E1): Toggle Talkback Microphone Mute (Red LED indicator)`,
      `• Pad 6 (Note 41 / F1): Trigger Instant Stinger Transition`,
      `### 4.3 Rotary Knob Sweeps (CC Continuous Controllers)`,
      `Unlike push buttons, rotary encoders allow expressive continuous modulation. Map Knob 1 (CC 16) to an OBS blur/vignette shader filter to create an analog tape 'drop-in' visual sweep whenever you start playing an unreleased track!`
    ]
  },
  section5: {
    id: 'section5',
    badge: 'Section 5.0',
    title: 'Modular User Personalization Engine',
    subtitle: 'Zero-Code Drop-In Architecture and Tokenized Theme Manifests',
    readingTime: '4 min read',
    summary: 'A clean, decoupling architecture that allows creators to swap logos, frames, audio stingers, and backgrounds by simply dropping files into designated asset folders—with zero code edits or recompilation required.',
    keyHighlights: [
      {
        title: 'Zero Code Edits Required',
        desc: 'Artists simply drag and drop files into the /assets folder; browser overlays automatically load new artwork.',
        iconName: 'FolderPlus'
      },
      {
        title: 'JSON Manifest Configuration',
        desc: 'All stream settings, colors, and layout positions are persisted in an exportable, shareable producer-stream-os.json file.',
        iconName: 'FileCode'
      },
      {
        title: 'Modular 9-Slice Bezels',
        desc: 'Camera frames automatically resize to match any aspect ratio (16:9, 4:3, vertical 9:16) without graphic distortion.',
        iconName: 'Maximize2'
      },
      {
        title: 'Sound FX Trigger Slots',
        desc: 'Drop in your signature producer tag or transition sound effect (.wav or .mp3) for instant broadcast cueing.',
        iconName: 'Volume2'
      }
    ],
    technicalSpecs: [
      { label: 'Manifest Schema', value: 'producer-stream-os.manifest.json (v1.2 RFC Validated)' },
      { label: 'Asset Storage Path', value: 'public/assets/{branding, stingers, frames, audio, backgrounds}/' },
      { label: 'Graphic Format Support', value: 'SVG (preferred), PNG-24 with alpha, WebP, WebM' },
      { label: 'Audio Format Support', value: 'Broadcast WAV (24-bit 48kHz recommended), MP3, OGG' },
      { label: 'Config Hot-Reload', value: 'Automatic polling or instant Admin Dashboard upload button' }
    ],
    codeBlock: {
      language: 'json',
      filename: 'producer-stream-os.manifest.json (Slot Definition)',
      code: `{
  "$schema": "https://producerstreamos.com/schemas/manifest-v1.json",
  "packageVersion": "1.0.0",
  "artistProfile": {
    "alias": "Master Bus Audio",
    "themePreset": "moog-analog",
    "daw": "Ableton Live 12"
  },
  "assetSlots": {
    "logo": {
      "path": "assets/branding/producer_logo.svg",
      "position": "top-left",
      "scale": 1.0,
      "glowEnabled": true
    },
    "stinger": {
      "path": "assets/stingers/producer_os_stinger_alpha.webm",
      "transitionPointMs": 750,
      "totalDurationMs": 1200
    },
    "cameraFrame": {
      "path": "assets/frames/cam_bezel_modular.svg",
      "style": "analog-bezel"
    }
  }
}`
    },
    contentHtml: [
      `### 5.1 Decoupling Code from Assets`,
      `Most stream overlays require opening HTML/CSS files, locating line numbers, and modifying hardcoded image paths—a huge point of failure for musicians who are not web developers.`,
      `Producer Stream OS solves this through a dedicated Slot-Based File Architecture. The core HTML browser sources reference relative token paths that point to a clean folder directory:`,
      `• ` + '`/assets/branding/logo.png`' + ` -> Channel Logo`,
      `• ` + '`/assets/stingers/stinger.webm`' + ` -> Scene Wipe Stinger`,
      `• ` + '`/assets/frames/cam_frame.png`' + ` -> Camera Bezel`,
      `• ` + '`/assets/audio/stinger_sfx.wav`' + ` -> Audio Stinger SFX`,
      `### 5.2 The Manifest File & Cloud Backup`,
      `Whenever changes are made inside the Admin Dashboard (such as adjusting color values, font selections, or MIDI trigger assignments), the settings are instantly written to ` + '`producer-stream-os.json`' + `. This single file can be backed up to Google Drive, shared with co-producers, or migrated between studio desktop and tour laptop in seconds.`
    ]
  },
  taskA: {
    id: 'taskA',
    badge: 'Task A',
    title: 'Product Inventory Manifest ($80 Package)',
    subtitle: 'Comprehensive Breakdown of Every File, Collection, and Asset Included in the Download',
    readingTime: '6 min read',
    summary: 'An itemized directory of the full $80 Producer Stream OS release package (1.42 GB uncompressed), comprising OBS 30+ scene collections, local server runtimes, WebM alpha transitions, studio audio cues, and MIDI templates.',
    keyHighlights: [
      {
        title: 'Turnkey OBS Scene Collections',
        desc: 'Fully configured 1080p60 and 1440p60 JSON scene collections with pre-linked browser sources and audio filters.',
        iconName: 'PackageCheck'
      },
      {
        title: 'Zero-Install Local Server Engine',
        desc: 'Single-click launcher (.bat for Windows / .command for macOS) requiring no terminal commands or coding.',
        iconName: 'Terminal'
      },
      {
        title: 'Commercial Sound Design Suite',
        desc: '100% royalty-free 24-bit 48kHz transition stingers, analog clicks, and vinyl drops crafted by mastering engineers.',
        iconName: 'Headphones'
      },
      {
        title: 'Hardware Controller Mappings',
        desc: 'Ready-made template files for Akai MPK/MPC, Novation Launchpad, Ableton Push, and Arturia controllers.',
        iconName: 'Sliders'
      }
    ],
    technicalSpecs: [
      { label: 'Archive Package Name', value: 'Producer_Stream_OS_v1.0_Master_Release.zip' },
      { label: 'Download File Size', value: '482 MB (Compressed) / 1.42 GB (Extracted)' },
      { label: 'Compatibility', value: 'Windows 10/11 (64-bit), macOS 12+ (Apple Silicon & Intel)' },
      { label: 'Supported Software', value: 'OBS Studio 29.1+ / 30.0+ / 31.0+ (WebSocket v5 Native)' },
      { label: 'License Terms', value: 'Unlimited personal and commercial broadcast license for 1 creator' }
    ],
    contentHtml: [
      `### Complete Master Directory Structure`,
      `Below is the complete file tree included in the official $80 Producer Stream OS delivery package:`,
      `\`\`\`text
Producer_Stream_OS_v1.0/
├── 00_START_HERE.html (Interactive 20-Minute Quickstart Guide)
├── 01_OBS_Scene_Collections/
│   ├── Producer_Stream_OS_1080p60_Master.json (Full Studio Rig)
│   ├── Producer_Stream_OS_1440p60_Master.json (High-DPI Setup)
│   ├── Producer_Stream_OS_Vertical_1080x1920.json (TikTok/Shorts Rig)
│   └── audio_filter_presets/
│       ├── Broadcaster_Voice_Chain.json (ReaFIR + ReaComp + Limiter)
│       └── DAW_Monitor_Direct_Pass.json (Direct Bit-Perfect Bus)
├── 02_Local_Server_Dashboard/
│   ├── Start_Producer_Stream_OS.bat (Windows 1-Click Launcher)
│   ├── Start_Producer_Stream_OS.command (macOS 1-Click Launcher)
│   ├── bin/ (Embedded lightweight Node runtime - zero install)
│   ├── server.js (WebSocket relay & configuration host)
│   ├── package.json
│   └── producer-stream-os-config.json
├── 03_Browser_Overlays/
│   ├── hud_master.html (Main 1080p broadcast layout)
│   ├── unified_chat.html (Twitch + YouTube transparent overlay)
│   ├── ticker_marquee.html (Producer track & DAW status bar)
│   ├── beat_cam_split.html (Dual MPC/Screen layout)
│   └── audio_visualizer.html (GPU-accelerated CSS peak meter)
├── 04_Visual_Assets/
│   ├── stingers/
│   │   ├── stinger_analog_glitch_alpha.webm (750ms cut, 1.8MB)
│   │   ├── stinger_tape_rewind_alpha.webm (850ms cut, 2.1MB)
│   │   └── stinger_minimal_wipe_alpha.webm (600ms cut, 1.4MB)
│   ├── camera_bezels/
│   │   ├── bezel_16x9_analog_wood.svg
│   │   ├── bezel_16x9_cyber_neon.svg
│   │   ├── bezel_16x9_studio_slate.svg
│   │   └── bezel_4x3_vintage_crt.svg
│   ├── backgrounds/
│   │   ├── bg_reel_to_reel_loop_1080p.webm (H.264/VP9 muted)
│   │   └── bg_modular_patchbay_ambient.webm
│   └── icons_and_badges/
│       ├── twitch_badge_set.svg
│       └── youtube_member_badge_set.svg
├── 05_Audio_SFX/ (24-bit / 48kHz Broadcast WAV)
│   ├── sfx_stinger_glitch_whoosh.wav
│   ├── sfx_tape_stop.wav
│   ├── sfx_vinyl_needle_drop.wav
│   ├── sfx_analog_relay_click.wav
│   └── sfx_sub_bass_drop.wav
├── 06_MIDI_Hardware_Templates/
│   ├── Akai_MPK_Mini_MK3_ProducerOS.json
│   ├── Akai_MPC_One_Live_X_ProducerOS.json
│   ├── Novation_Launchpad_X_ProducerOS.json
│   ├── Ableton_Push_2_3_ProducerOS.json
│   └── Generic_MIDI_CC_Mapping_Reference.pdf
└── 07_Documentation_PDF/
    ├── Producer_Stream_OS_Full_Field_Manual.pdf (36 Pages)
    └── ASIO_DPC_Latency_Optimization_Guide.pdf (12 Pages)
\`\`\``
    ]
  },
  taskB: {
    id: 'taskB',
    badge: 'Task B',
    title: 'User Installation Manual (< 20 Minutes)',
    subtitle: 'Zero-Friction Step-by-Step Deployment Guide for Non-Technical Music Producers',
    readingTime: '7 min read',
    summary: 'A time-tested, foolproof installation procedure allowing any music producer to unbox, link OBS, map their MIDI board, and go live in under 20 minutes without touching a terminal or writing a line of code.',
    keyHighlights: [
      {
        title: '1-Click Local Launcher',
        desc: 'Double click Start_Producer_Stream_OS.bat on Windows or .command on Mac. No Node.js installation required.',
        iconName: 'PlayCircle'
      },
      {
        title: 'Native OBS Scene Import',
        desc: 'Click Scene Collection -> Import -> Choose Producer_Stream_OS_1080p60.json. All layers load pre-arranged.',
        iconName: 'Download'
      },
      {
        title: 'Instant WebSocket Binding',
        desc: 'Check "Enable WebSocket Server" in OBS Tools menu and enter port 4455 in the dashboard. Green light turns on.',
        iconName: 'Link2'
      },
      {
        title: 'Auto-Learn MIDI Controller',
        desc: 'Tap your physical drum pad or twist a knob. The dashboard detects the hardware ID and binds it automatically.',
        iconName: 'Radio'
      }
    ],
    technicalSpecs: [
      { label: 'Total Estimated Time', value: '18 minutes, 30 seconds' },
      { label: 'Technical Skill Level', value: 'Beginner (Standard music producer software user)' },
      { label: 'Prerequisites', value: 'OBS Studio 29.1+ and any USB MIDI controller or keyboard' },
      { label: 'Internet Requirement', value: 'Offline-first! Only requires internet for live streaming and chat tokens' }
    ],
    contentHtml: [
      `### Step 1: Unpack and Launch the Dashboard (Elapsed: 02:00)`,
      `1. Extract the downloaded ` + '`Producer_Stream_OS_v1.0.zip`' + ` to a permanent location on your PC (e.g., ` + '`C:\\ProducerStreamOS`' + ` or ` + '`/Users/Shared/ProducerStreamOS`' + `). Do not run from inside a temporary ZIP viewer.`,
      `2. Double-click ` + '`Start_Producer_Stream_OS.bat`' + ` (Windows) or ` + '`Start_Producer_Stream_OS.command`' + ` (macOS).`,
      `3. Your default web browser will automatically open to ` + '`http://localhost:3000`' + ` showing the Producer Stream OS Master Control Center.`,
      `### Step 2: Import the OBS Scene Collection (Elapsed: 06:00)`,
      `1. Open **OBS Studio**.`,
      `2. In the top application menu bar, click **Scene Collection** -> **Import**.`,
      `3. Navigate into the ` + '`01_OBS_Scene_Collections`' + ` folder and choose ` + '`Producer_Stream_OS_1080p60_Master.json`' + `.`,
      `4. Select **Producer Stream OS** from the Scene Collection dropdown. Four curated production scenes will instantly populate in OBS:`,
      `   • Scene 1: DAW Screen + Camera PiP`,
      `   • Scene 2: Beatmaking Dual Split (Overhead MPC + Screen)`,
      `   • Scene 3: Studio Vocal & Talkback Focus`,
      `   • Scene 4: Intermission / Starting Soon`,
      `### Step 3: Connect the OBS WebSocket 5.x Server (Elapsed: 09:00)`,
      `1. Inside OBS Studio, navigate to **Tools** -> **WebSocket Server Settings**.`,
      `2. Ensure **Enable WebSocket Server** is checked (Server Port: ` + '`4455`' + `).`,
      `3. (Optional) If you enable authentication, copy your Server Password.`,
      `4. Return to the Producer Stream OS browser dashboard -> Click **OBS WebSocket Settings** card -> Click **Connect**. The status indicator will turn vibrant green (**CONNECTED TO OBS 30.x**).`,
      `### Step 4: Link Twitch & YouTube Chat Tokens (Elapsed: 13:00)`,
      `1. In the Dashboard navigation, click **Unified Chat** tab.`,
      `2. Enter your Twitch channel name and your YouTube Video ID (or Stream Key URL).`,
      `3. Click **Connect Chat Streams**. Both incoming feeds now funnel into a single unified timeline.`,
      `4. In OBS Studio, the ` + '`Chat_Browser_Source`' + ` layer will automatically display incoming messages with zero tab switching needed.`,
      `### Step 5: Plug In & Auto-Detect Your MIDI Controller (Elapsed: 16:30)`,
      `1. Ensure your MIDI controller (Akai MPK, Launchpad, Push, KeyStep) is plugged in via USB.`,
      `2. In the Dashboard, open the **MIDI Controller Studio** tab.`,
      `3. When prompted by your browser, click **Allow** for MIDI device permissions. Your controller name will appear in the hardware list.`,
      `4. Tap Pad 1 on your hardware. Click **Bind to Scene 1**. Repeat for Pads 2, 3, and 4. You can now switch live broadcast scenes from your drum pads while playing live drums!`,
      `### Step 6: Audio & DPC Latency Verification (Elapsed: 18:30)`,
      `1. Open your DAW (Ableton / FL Studio) alongside OBS.`,
      `2. Play a heavy synthesizer or audio project with buffer size set to 128 samples.`,
      `3. Trigger scene transitions and chat messages. Verify that the audio remains 100% pristine with zero pops or buffer underruns. You are ready to broadcast like a professional!`
    ]
  },
  taskC: {
    id: 'taskC',
    badge: 'Task C',
    title: 'Aesthetic & Brand Customization Guide',
    subtitle: 'Matching Producer Stream OS to Your Sonic Identity and Studio Environment',
    readingTime: '5 min read',
    summary: 'A curated masterclass on tailoring stream typography, color palettes, camera frames, and layout safe zones to match your musical genre—from gritty underground hip-hop to pristine orchestral scoring.',
    keyHighlights: [
      {
        title: 'Curated Producer Palettes',
        desc: 'One-click visual archetype presets: Moog Analog Amber, Ableton Mint, Roland 808 Sunset, and Modular Cyan.',
        iconName: 'Palette'
      },
      {
        title: 'DAW-Safe Visual Zones',
        desc: 'Overlay layouts engineered to avoid obscuring vital DAW elements like master VU meters, timeline bars, and faders.',
        iconName: 'Grid'
      },
      {
        title: 'Typography Pairing Principles',
        desc: 'Studio-grade typographic pairings (Syne + Space Grotesk + JetBrains Mono) engineered for maximum legibility on phones.',
        iconName: 'Type'
      },
      {
        title: 'Glow & Ambient Lighting Match',
        desc: 'Match overlay border glows directly to your real-world studio Nanoleaf, Philips Hue, or synth LED backlights.',
        iconName: 'Sparkles'
      }
    ],
    technicalSpecs: [
      { label: 'Color Space', value: 'sRGB / Rec. 709 for accurate stream transcoding' },
      { label: 'Safe Margin Rule', value: '5% Title Safe, 10% Action Safe per SMPTE ST 2046-1 standards' },
      { label: 'Contrast Ratio', value: 'Exceeds WCAG 2.1 AA standard (minimum 4.8:1 text contrast)' },
      { label: 'DAW Safe Clearances', value: 'Bottom 90px reserved for transport; right 120px for master fader' }
    ],
    contentHtml: [
      `### 1. The Psychology of Producer Stream Aesthetics`,
      `A music production stream is distinct from a gaming stream. Stream viewers are paying intense attention to small details: plugin dials, equalizer curve nodes, automation lanes, and drum velocity graphs. Overlays that are too busy, brightly saturated, or poorly positioned destroy the viewer experience and clutter the screen.`,
      `Producer Stream OS adheres to the **"Subtle Studio Rack"** design philosophy: high contrast, refined dark slate canvases, analog amber and mint accents, and generous negative space.`,
      `### 2. Genre-Specific Theme Profiles`,
      `Inside the **Dynamic Admin Dashboard**, you can toggle between four engineered design profiles or craft your own custom palette:`,
      `• **Moog Analog Amber**: Best for Synthwave, 70s Soul, Analog Gear Jams, and Modular Eurorack. Uses warm tungsten tones (#f59e0b) and soft beveled borders reminiscent of vintage Minimoog wood paneling.`,
      `• **Ableton Studio Mint**: Best for Electronic, Techno, Minimal House, and Tech-House sound design. Paired with JetBrains Mono for a clean, precision VST aesthetic.`,
      `• **Roland 808 Sunset**: Best for Hip-Hop, Boom Bap, Trap, and Lo-Fi Beatmaking. Vibrant neon orange accents that pop against dark MPC pads.`,
      `• **Modular Cyber Cyan**: Best for Ambient, Film Scoring, Game Audio, and Experimental DSP sessions. Futuristic teal glow with razor-sharp geometric borders.`,
      `### 3. Protecting the DAW Workspace (Safe Margin Guidelines)`,
      `When positioning your camera frame and chat dock in OBS, adhere to the Producer Stream OS Safe Zones:`,
      `1. **Master Bus Clear Zone (Right Margin)**: Never place chat or camera over the rightmost 150 pixels of your screen. This is where Ableton's Master VU meter, FL Studio's Master Fader, or Logic's Stereo Out sits. Viewers need to see your gain staging!`,
      `2. **Transport Clear Zone (Top/Bottom Margin)**: Keep the top 60px (FL Studio menu bar) or bottom 70px (Ableton transport, playhead, tempo) free of heavy opaque graphics. Use our semi-transparent Ticker Bar with 80% backdrop blur.`
    ]
  }
};
