import React, { useState } from 'react';
import { ChatMessage, PlatformType } from '../types';
import { 
  MessageSquare, Pin, Send, Filter, Sparkles, Copy, 
  Check, ShieldAlert, Heart, Radio, PlusCircle, CheckCircle2
} from 'lucide-react';

interface UnifiedChatPanelProps {
  messages: ChatMessage[];
  onSendMessage: (text: string, platform: PlatformType) => void;
  onTogglePin: (id: string) => void;
  onSimulateIncoming: () => void;
  accentColor: string;
}

export const UnifiedChatPanel: React.FC<UnifiedChatPanelProps> = ({
  messages,
  onSendMessage,
  onTogglePin,
  onSimulateIncoming,
  accentColor,
}) => {
  const [filter, setFilter] = useState<'all' | 'twitch' | 'youtube' | 'subs' | 'monetized'>('all');
  const [inputText, setInputText] = useState('');
  const [targetPlatform, setTargetPlatform] = useState<PlatformType>('twitch');
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Filter messages
  const filteredMessages = messages.filter((msg) => {
    if (filter === 'twitch') return msg.platform === 'twitch';
    if (filter === 'youtube') return msg.platform === 'youtube';
    if (filter === 'subs') return msg.isSub;
    if (filter === 'monetized') return msg.superChatAmount || (msg.bits && msg.bits > 0);
    return true;
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim(), targetPlatform);
    setInputText('');
  };

  const copyBrowserSourceUrl = () => {
    navigator.clipboard.writeText('http://localhost:3000/overlay/chat?virtualized=true&maxNodes=60');
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* LEFT COLUMN: Administrative Combined Chat Ingress (Section 1.0) */}
      <div className="lg:col-span-8 flex flex-col gap-4">
        
        {/* Chat Stream Header & Filters */}
        <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 shadow-xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-amber-400" />
            <h2 className="font-display font-bold text-sm tracking-wide text-white uppercase">
              Unified Live Chat Stream
            </h2>
            <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              {filteredMessages.length} Messages
            </span>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => setFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-tech font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              All Feeds
            </button>
            <button
              onClick={() => setFilter('twitch')}
              className={`px-2.5 py-1 rounded-lg text-xs font-tech font-semibold flex items-center gap-1 transition-all ${
                filter === 'twitch'
                  ? 'bg-[#9146ff]/30 text-white border border-[#9146ff]'
                  : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#9146ff]"></span>
              Twitch
            </button>
            <button
              onClick={() => setFilter('youtube')}
              className={`px-2.5 py-1 rounded-lg text-xs font-tech font-semibold flex items-center gap-1 transition-all ${
                filter === 'youtube'
                  ? 'bg-red-500/30 text-white border border-red-500'
                  : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
              YouTube
            </button>
            <button
              onClick={() => setFilter('subs')}
              className={`px-2.5 py-1 rounded-lg text-xs font-tech font-semibold transition-all ${
                filter === 'subs'
                  ? 'bg-amber-500/30 text-amber-200 border border-amber-500'
                  : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              ★ Subs Only
            </button>
            <button
              onClick={() => setFilter('monetized')}
              className={`px-2.5 py-1 rounded-lg text-xs font-tech font-semibold transition-all ${
                filter === 'monetized'
                  ? 'bg-emerald-500/30 text-emerald-200 border border-emerald-500'
                  : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              $$ Superchats & Bits
            </button>
          </div>
        </div>

        {/* Unified Chat Feed Scroll Container */}
        <div className="bg-slate-950/80 rounded-2xl p-4 border border-slate-800/80 shadow-inner flex flex-col gap-2.5 h-[460px] overflow-y-auto">
          {filteredMessages.length === 0 ? (
            <div className="my-auto text-center text-slate-500 text-xs font-tech">
              No chat messages matching this filter.
            </div>
          ) : (
            filteredMessages.map((msg) => (
              <div
                key={msg.id}
                className={`p-3 rounded-xl border transition-all flex flex-col gap-1.5 ${
                  msg.pinned
                    ? 'bg-slate-900 border-amber-500/80 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Header line: badges, author, timestamp, pin button */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {msg.platform === 'twitch' ? (
                      <span className="px-1.5 py-0.5 rounded bg-[#9146ff] text-white text-[9px] font-mono-code font-bold">
                        TWITCH
                      </span>
                    ) : (
                      <span className="px-1.5 py-0.5 rounded bg-[#ff0000] text-white text-[9px] font-mono-code font-bold">
                        YOUTUBE
                      </span>
                    )}

                    <span className="font-tech font-bold text-xs text-slate-200">
                      {msg.author}
                    </span>

                    {msg.badges.map((b, idx) => (
                      <span key={idx} className="text-[9px] font-mono-code px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700">
                        {b}
                      </span>
                    ))}

                    {msg.superChatAmount && (
                      <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/50">
                        SUPERCHAT {msg.superChatAmount}
                      </span>
                    )}

                    {msg.bits && (
                      <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/50">
                        {msg.bits} BITS
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono-code text-slate-500">
                      {msg.timestamp}
                    </span>

                    <button
                      onClick={() => onTogglePin(msg.id)}
                      className={`p-1 rounded text-xs transition-all ${
                        msg.pinned
                          ? 'text-amber-400 bg-amber-500/20 border border-amber-500/40'
                          : 'text-slate-500 hover:text-slate-300'
                      }`}
                      title={msg.pinned ? 'Unpin from stream overlay' : 'Pin message to live stream overlay'}
                    >
                      <Pin className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Message Body */}
                <p className="text-xs text-slate-300 leading-relaxed pl-1">
                  {msg.text}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Producer Broadcast Reply Bar */}
        <form onSubmit={handleSend} className="bg-slate-900/90 rounded-2xl p-3 border border-slate-800 shadow-xl flex items-center gap-3">
          <select
            value={targetPlatform}
            onChange={(e) => setTargetPlatform(e.target.value as PlatformType)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs font-mono-code text-slate-300 focus:outline-none focus:border-amber-500"
          >
            <option value="twitch">Post to Twitch</option>
            <option value="youtube">Post to YouTube</option>
          </select>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type message to chat from DAW console..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-tech text-slate-200 focus:outline-none focus:border-amber-500"
          />

          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-tech font-bold text-xs flex items-center gap-1.5 transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send</span>
          </button>
        </form>

      </div>

      {/* RIGHT COLUMN: OBS Browser Source Setup & Simulation Tools */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        
        {/* OBS Browser Source URL Card */}
        <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-400" />
            <h3 className="font-display font-bold text-sm tracking-wide text-white uppercase">
              OBS Browser Source URL
            </h3>
          </div>
          <p className="text-xs text-slate-400 font-tech">
            Add this URL as a Browser Source inside OBS Studio. It automatically transparentizes background and adapts to current theme.
          </p>

          <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
            <code className="flex-1 text-[11px] font-mono-code text-slate-300 truncate">
              http://localhost:3000/overlay/chat
            </code>
            <button
              onClick={copyBrowserSourceUrl}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-all flex items-center gap-1"
              title="Copy OBS Browser Source URL"
            >
              {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="text-[11px] font-mono-code text-slate-400 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80 flex flex-col gap-1">
            <div className="flex justify-between">
              <span>Width: <strong>480px</strong></span>
              <span>Height: <strong>600px</strong></span>
            </div>
            <div className="flex justify-between text-emerald-400">
              <span>Hardware Acceleration:</span>
              <strong>Enabled</strong>
            </div>
          </div>
        </div>

        {/* Simulation & Testing Deck */}
        <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h3 className="font-display font-bold text-sm tracking-wide text-white uppercase">
                Producer Chat Simulator
              </h3>
            </div>
          </div>
          <p className="text-xs text-slate-400 font-tech">
            Inject mock viewer messages asking about sample packs, plugins, superchats, and BPM to test the on-screen overlay.
          </p>

          <button
            onClick={onSimulateIncoming}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-tech font-bold text-xs flex items-center justify-center gap-2 transition-all"
          >
            <PlusCircle className="w-4 h-4 text-amber-400" />
            <span>Simulate Incoming Fan Query</span>
          </button>
        </div>

        {/* Architecture Specs Highlight */}
        <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs font-mono-code text-slate-300">
            <ShieldAlert className="w-4 h-4 text-cyan-400" />
            <span>Zero-Garbage Collection Safe</span>
          </div>
          <ul className="text-xs font-tech text-slate-400 flex flex-col gap-2">
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">•</span>
              <span><strong>Max 60 DOM Nodes:</strong> Prevents browser memory leaks during extended 8-hour beat marathons.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">•</span>
              <span><strong>Hardware GPU Compositing:</strong> Strict CSS transform: translate3d rules keep ASIO audio free of jitter.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">•</span>
              <span><strong>Pinned Spotlight:</strong> Pinned messages display high-contrast highlights for audio critique questions.</span>
            </li>
          </ul>
        </div>

      </div>

    </div>
  );
};
