export type ActiveTab = 'cockpit' | 'spec_manual';
export type CockpitSubTab = 'canvas_preview' | 'admin_theme' | 'unified_chat' | 'midi_studio' | 'assets_slots';
export type SpecSubTab = 'overview' | 'section1' | 'section2' | 'section3' | 'section4' | 'section5' | 'taskA' | 'taskB' | 'taskC';

export interface ThemeConfig {
  id: string;
  name: string;
  accentColor: string;
  secondaryColor: string;
  glowColor: string;
  backgroundColor: string;
  fontFamily: 'Space Grotesk' | 'Syne' | 'JetBrains Mono' | 'Plus Jakarta Sans';
  borderStyle: 'neon-glow' | 'cyber-line' | 'analog-wood' | 'minimal-flat';
  borderRadius: number; // in px
  chatBgOpacity: number;
  hudStyle: 'compact-vst' | 'studio-rack' | 'minimal-tape';
  tickerSpeed: number; // seconds per cycle
  tickerText: string;
  nowPlayingTrack: string;
  nowPlayingArtist: string;
  nowPlayingBpm: number;
  nowPlayingKey: string;
  nowPlayingDaw: 'Ableton Live 12' | 'FL Studio 24' | 'Logic Pro 11' | 'Bitwig Studio 5' | 'Cubase Pro 13';
}

export type PlatformType = 'twitch' | 'youtube' | 'system';

export interface ChatMessage {
  id: string;
  platform: PlatformType;
  author: string;
  badges: string[];
  text: string;
  timestamp: string;
  isSub?: boolean;
  bits?: number;
  superChatAmount?: string;
  pinned?: boolean;
  avatarColor?: string;
}

export type MidiActionType = 
  | 'switch_scene' 
  | 'mute_mic' 
  | 'toggle_cam' 
  | 'trigger_stinger' 
  | 'filter_cutoff' 
  | 'trigger_sfx' 
  | 'toggle_chat_overlay';

export interface MidiBinding {
  id: string;
  label: string;
  type: 'note' | 'cc';
  channel: number;
  noteOrCC: number;
  action: MidiActionType;
  targetValue: string;
  color: string;
  currentValue?: number;
}

export type StreamSceneId = 'daw_arrange' | 'beat_cam' | 'studio_talk' | 'starting_intermission';

export interface StreamScene {
  id: StreamSceneId;
  name: string;
  description: string;
  hotkey: string;
  cameraLayout: 'fullscreen_daw_cam_pip' | 'overhead_mpc_split' | 'cinematic_talk' | 'beveled_standby';
}

export interface ObsWebSocketState {
  connected: boolean;
  host: string;
  port: number;
  passwordProtected: boolean;
  currentScene: string;
  micMuted: boolean;
  streamActive: boolean;
  recordingActive: boolean;
  cpuUsage: number;
  memoryUsageMb: number;
  droppedFrames: number;
  fps: number;
}

export interface DropInAssetSlot {
  id: string;
  label: string;
  category: 'logo' | 'stinger' | 'frame' | 'sfx' | 'background';
  recommendedFormat: string;
  recommendedResolution: string;
  currentFilename: string;
  customUrl?: string;
  description: string;
}
