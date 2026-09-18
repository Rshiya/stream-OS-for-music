import React, { useState } from 'react';
import { DropInAssetSlot } from '../types';
import { DROP_IN_SLOTS } from '../data/mockData';
import { 
  FolderPlus, FileCode, Check, Download, UploadCloud, 
  Image as ImageIcon, Film, Music, ShieldCheck, RefreshCw
} from 'lucide-react';

interface AssetPersonalizationPanelProps {
  onExportManifest: () => void;
}

export const AssetPersonalizationPanel: React.FC<AssetPersonalizationPanelProps> = ({
  onExportManifest,
}) => {
  const [slots, setSlots] = useState<DropInAssetSlot[]>(DROP_IN_SLOTS);
  const [uploadFeedback, setUploadFeedback] = useState<string | null>(null);

  const handleSimulateUpload = (slotId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSlots(prev => prev.map(s => {
      if (s.id === slotId) {
        return {
          ...s,
          currentFilename: `assets/custom_${file.name}`,
        };
      }
      return s;
    }));

    setUploadFeedback(`Updated slot "${slotId}" with file: ${file.name}`);
    setTimeout(() => setUploadFeedback(null), 3000);
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Overview Banner */}
      <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FolderPlus className="w-5 h-5 text-amber-400" />
            <h2 className="font-display font-bold text-base tracking-wide text-white uppercase">
              Zero-Code Drop-In Asset Engine (Section 5.0)
            </h2>
          </div>
          <p className="text-xs text-slate-300 font-tech max-w-2xl leading-relaxed">
            Personalize your broadcast package without touching a single line of HTML, CSS, or JavaScript. Replace files in the <code>/assets</code> directory or configure slot tokens below to instantly adapt overlays to your artist identity.
          </p>
        </div>

        <button
          onClick={onExportManifest}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-tech font-bold text-xs shadow-lg shadow-amber-500/20 transition-all shrink-0"
        >
          <FileCode className="w-4 h-4" />
          <span>Export manifest.json</span>
        </button>
      </div>

      {uploadFeedback && (
        <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono-code flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{uploadFeedback}</span>
        </div>
      )}

      {/* Asset Slots Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {slots.map((slot) => {
          const isStinger = slot.category === 'stinger';
          const isAudio = slot.category === 'sfx';

          return (
            <div
              key={slot.id}
              className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between gap-4 hover:border-slate-700 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {isStinger ? (
                      <Film className="w-4 h-4 text-pink-400" />
                    ) : isAudio ? (
                      <Music className="w-4 h-4 text-amber-400" />
                    ) : (
                      <ImageIcon className="w-4 h-4 text-cyan-400" />
                    )}
                    <span className="font-tech font-bold text-xs uppercase tracking-wider text-slate-200">
                      {slot.category} Slot
                    </span>
                  </div>
                  <span className="text-[9px] font-mono-code px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                    {slot.recommendedFormat.split(' ')[0]}
                  </span>
                </div>

                <h3 className="font-tech font-bold text-sm text-white mb-1.5">
                  {slot.label}
                </h3>
                <p className="text-xs text-slate-400 font-tech mb-3 leading-relaxed">
                  {slot.description}
                </p>

                {/* Technical Requirement Box */}
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 flex flex-col gap-1 text-[10px] font-mono-code text-slate-400 mb-3">
                  <div className="flex justify-between">
                    <span>Format:</span>
                    <strong className="text-slate-200">{slot.recommendedFormat}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Resolution:</span>
                    <strong className="text-amber-400">{slot.recommendedResolution}</strong>
                  </div>
                  <div className="flex justify-between truncate pt-1 border-t border-slate-800">
                    <span>Active File:</span>
                    <strong className="text-cyan-400 truncate max-w-[150px]">{slot.currentFilename}</strong>
                  </div>
                </div>
              </div>

              {/* Upload Drop Zone / Button */}
              <label className="cursor-pointer w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-tech font-semibold flex items-center justify-center gap-2 transition-all">
                <UploadCloud className="w-4 h-4 text-amber-400" />
                <span>Choose Custom File</span>
                <input
                  type="file"
                  onChange={(e) => handleSimulateUpload(slot.id, e)}
                  className="hidden"
                />
              </label>
            </div>
          );
        })}
      </div>

      {/* Directory Architecture & Decoupling Documentation */}
      <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col gap-4">
        <h3 className="font-display font-bold text-sm tracking-wide text-white uppercase flex items-center gap-2">
          <FileCode className="w-4 h-4 text-cyan-400" />
          The Modular Drop-In Architecture Explained
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-tech text-slate-300 leading-relaxed">
          <div className="flex flex-col gap-2">
            <h4 className="font-bold text-slate-100 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              File Replacement Rule
            </h4>
            <p>
              The package includes pre-linked placeholder paths in the OBS scene collection. When you receive your package, simply open the folder <code>/04_Visual_Assets/</code> and overwrite <code>logo.png</code> or <code>stinger_alpha.webm</code> with your own exported graphics using the exact same file name.
            </p>
            <p className="text-slate-400">
              OBS will immediately reflect the new files upon restarting or by refreshing the browser source.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="font-bold text-slate-100 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              Dynamic Manifest JSON Binding
            </h4>
            <p>
              For advanced setups, <code>producer-stream-os.manifest.json</code> maps arbitrary filenames, transition timing offsets (cut point in milliseconds), and scale transforms.
            </p>
            <p className="text-slate-400">
              This decoupling ensures that even if you re-render your stinger in After Effects at 750ms cut time instead of 600ms, you only change one number in the manifest without touching code.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
