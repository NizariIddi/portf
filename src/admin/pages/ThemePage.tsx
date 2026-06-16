import { useState, useEffect } from 'react';
import { ThemeData } from '../../store/portfolioStore';
import { Save, RotateCcw, Palette, Monitor, Sparkles, Eye, RefreshCw } from 'lucide-react';
import { applyTheme } from '../../utils/applyTheme';

interface Props {
  data: ThemeData;
  onSave: (data: ThemeData) => void;
}

interface Preset {
  name: string;
  label: string;
  emoji: string;
  primaryHue: number;
  accentHue: number;
  neonHue: number;
  textGradientFrom: string;
  textGradientVia: string;
  textGradientTo: string;
  scrollbarFrom: string;
  scrollbarTo: string;
  bgDark: string;
  bgSurface: string;
}

const presets: Preset[] = [
  {
    name: 'indigo', label: 'Indigo Ocean', emoji: '🌊',
    primaryHue: 239, accentHue: 199, neonHue: 187,
    textGradientFrom: '#6366f1', textGradientVia: '#0ea5e9', textGradientTo: '#22d3ee',
    scrollbarFrom: '#6366f1', scrollbarTo: '#0ea5e9',
    bgDark: '#030712', bgSurface: '#0a0f1e',
  },
  {
    name: 'emerald', label: 'Emerald Matrix', emoji: '💚',
    primaryHue: 155, accentHue: 170, neonHue: 160,
    textGradientFrom: '#10b981', textGradientVia: '#06b6d4', textGradientTo: '#34d399',
    scrollbarFrom: '#10b981', scrollbarTo: '#06b6d4',
    bgDark: '#021a0e', bgSurface: '#041f14',
  },
  {
    name: 'rose', label: 'Rose Gold', emoji: '🌹',
    primaryHue: 340, accentHue: 310, neonHue: 325,
    textGradientFrom: '#f43f5e', textGradientVia: '#ec4899', textGradientTo: '#f472b6',
    scrollbarFrom: '#f43f5e', scrollbarTo: '#ec4899',
    bgDark: '#0c0208', bgSurface: '#12040c',
  },
  {
    name: 'amber', label: 'Golden Blaze', emoji: '🔥',
    primaryHue: 35, accentHue: 25, neonHue: 45,
    textGradientFrom: '#f59e0b', textGradientVia: '#ef4444', textGradientTo: '#fbbf24',
    scrollbarFrom: '#f59e0b', scrollbarTo: '#ef4444',
    bgDark: '#0c0700', bgSurface: '#120b02',
  },
  {
    name: 'violet', label: 'Cosmic Purple', emoji: '🔮',
    primaryHue: 270, accentHue: 290, neonHue: 280,
    textGradientFrom: '#8b5cf6', textGradientVia: '#d946ef', textGradientTo: '#a78bfa',
    scrollbarFrom: '#8b5cf6', scrollbarTo: '#d946ef',
    bgDark: '#05010c', bgSurface: '#0a0314',
  },
  {
    name: 'cyan', label: 'Arctic Frost', emoji: '❄️',
    primaryHue: 190, accentHue: 210, neonHue: 195,
    textGradientFrom: '#06b6d4', textGradientVia: '#3b82f6', textGradientTo: '#67e8f9',
    scrollbarFrom: '#06b6d4', scrollbarTo: '#3b82f6',
    bgDark: '#010a0c', bgSurface: '#02111a',
  },
  {
    name: 'lime', label: 'Neon Hacker', emoji: '💻',
    primaryHue: 100, accentHue: 140, neonHue: 120,
    textGradientFrom: '#84cc16', textGradientVia: '#22c55e', textGradientTo: '#a3e635',
    scrollbarFrom: '#84cc16', scrollbarTo: '#22c55e',
    bgDark: '#010c02', bgSurface: '#021405',
  },
  {
    name: 'slate', label: 'Midnight Steel', emoji: '🌑',
    primaryHue: 215, accentHue: 220, neonHue: 210,
    textGradientFrom: '#94a3b8', textGradientVia: '#64748b', textGradientTo: '#cbd5e1',
    scrollbarFrom: '#64748b', scrollbarTo: '#94a3b8',
    bgDark: '#020617', bgSurface: '#0f172a',
  },
];

function buildFromPreset(preset: Preset): ThemeData {
  return {
    preset: preset.name,
    primaryHue: preset.primaryHue,
    accentHue: preset.accentHue,
    neonHue: preset.neonHue,
    bgDark: preset.bgDark,
    bgSurface: preset.bgSurface,
    textGradientFrom: preset.textGradientFrom,
    textGradientVia: preset.textGradientVia,
    textGradientTo: preset.textGradientTo,
    scrollbarFrom: preset.scrollbarFrom,
    scrollbarTo: preset.scrollbarTo,
    selectionColor: `rgba(99, 102, 241, 0.4)`,
    glowColor: `rgba(99, 102, 241, 0.15)`,
    particleColors: [preset.textGradientFrom, preset.textGradientVia, preset.textGradientTo, '#a78bfa', '#f472b6'],
  };
}

export default function ThemePage({ data, onSave }: Props) {
  const [form, setForm] = useState<ThemeData>({ ...data, particleColors: [...data.particleColors] });
  const [saved, setSaved] = useState(false);

  // Live preview: apply theme whenever form changes
  useEffect(() => {
    applyTheme(form);
  }, [form]);

  const handleSave = () => {
    onSave(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const applyPreset = (preset: Preset) => {
    const newTheme = buildFromPreset(preset);
    setForm(newTheme);
  };

  const resetToDefault = () => {
    applyPreset(presets[0]);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
            <Palette className="w-5 h-5 text-primary-400" /> Theme Customizer
          </h2>
          <p className="text-sm text-slate-400">Changes preview live • Hit save to persist</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={resetToDefault} className="px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10 transition-all">
            <RefreshCw className="w-4 h-4" /> Reset
          </button>
          <button onClick={handleSave} className={`px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${saved ? 'bg-neon-green/20 text-neon-green' : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:shadow-lg hover:shadow-primary-500/20'}`}>
            {saved ? <><RotateCcw className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Theme</>}
          </button>
        </div>
      </div>

      {/* ── PRESETS ── */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-4">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary-400" /> Quick Presets
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {presets.map((preset) => (
            <button
              key={preset.name}
              onClick={() => applyPreset(preset)}
              className={`relative p-4 rounded-xl border text-left transition-all hover:scale-[1.03] ${
                form.preset === preset.name
                  ? 'border-primary-500/50 bg-primary-500/10 ring-1 ring-primary-500/30'
                  : 'border-white/5 bg-white/3 hover:border-white/10'
              }`}
            >
              {/* Mini gradient preview bar */}
              <div
                className="h-2 rounded-full mb-3"
                style={{ background: `linear-gradient(90deg, ${preset.textGradientFrom}, ${preset.textGradientVia}, ${preset.textGradientTo})` }}
              />
              <span className="text-lg mr-1.5">{preset.emoji}</span>
              <span className="text-xs font-semibold text-white">{preset.label}</span>
              {form.preset === preset.name && (
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary-400" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── HUE SLIDERS ── */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-5">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
          <Monitor className="w-4 h-4 text-accent-400" /> Fine-Tune Colors
        </h3>

        {/* Primary Hue */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Primary Hue</label>
            <span className="text-xs font-mono text-slate-500">{form.primaryHue}°</span>
          </div>
          <div className="relative">
            <input
              type="range" min={0} max={360} value={form.primaryHue}
              onChange={(e) => setForm({ ...form, primaryHue: Number(e.target.value), preset: 'custom' })}
              className="w-full h-3 rounded-full appearance-none cursor-pointer"
              style={{ background: 'linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)' }}
            />
          </div>
          <div className="flex gap-2">
            <div className="h-6 flex-1 rounded" style={{ background: `hsl(${form.primaryHue}, 72%, 58%)` }} />
            <div className="h-6 flex-1 rounded" style={{ background: `hsl(${form.primaryHue}, 80%, 68%)` }} />
            <div className="h-6 flex-1 rounded" style={{ background: `hsl(${form.primaryHue}, 85%, 75%)` }} />
          </div>
        </div>

        {/* Accent Hue */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Accent Hue</label>
            <span className="text-xs font-mono text-slate-500">{form.accentHue}°</span>
          </div>
          <input
            type="range" min={0} max={360} value={form.accentHue}
            onChange={(e) => setForm({ ...form, accentHue: Number(e.target.value), preset: 'custom' })}
            className="w-full h-3 rounded-full appearance-none cursor-pointer"
            style={{ background: 'linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)' }}
          />
          <div className="flex gap-2">
            <div className="h-6 flex-1 rounded" style={{ background: `hsl(${form.accentHue}, 82%, 55%)` }} />
            <div className="h-6 flex-1 rounded" style={{ background: `hsl(${form.accentHue}, 90%, 70%)` }} />
          </div>
        </div>

        {/* Neon Hue */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Neon / Glow Hue</label>
            <span className="text-xs font-mono text-slate-500">{form.neonHue}°</span>
          </div>
          <input
            type="range" min={0} max={360} value={form.neonHue}
            onChange={(e) => setForm({ ...form, neonHue: Number(e.target.value), preset: 'custom' })}
            className="w-full h-3 rounded-full appearance-none cursor-pointer"
            style={{ background: 'linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)' }}
          />
        </div>
      </div>

      {/* ── GRADIENT TEXT COLORS ── */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-4">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Text Gradient</h3>
        {/* Live preview */}
        <div className="p-6 rounded-xl bg-white/3 border border-white/5 text-center">
          <h2
            className="text-3xl font-display font-bold"
            style={{
              background: `linear-gradient(135deg, ${form.textGradientFrom}, ${form.textGradientVia}, ${form.textGradientTo})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Digital Experiences
          </h2>
          <p className="text-slate-500 text-xs mt-2">Live gradient preview</p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">From</label>
            <div className="flex items-center gap-2">
              <input type="color" value={form.textGradientFrom} onChange={(e) => setForm({ ...form, textGradientFrom: e.target.value, preset: 'custom' })} className="w-10 h-10 rounded-lg border-0 cursor-pointer bg-transparent" />
              <input value={form.textGradientFrom} onChange={(e) => setForm({ ...form, textGradientFrom: e.target.value, preset: 'custom' })} className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-primary-500/50" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Via</label>
            <div className="flex items-center gap-2">
              <input type="color" value={form.textGradientVia} onChange={(e) => setForm({ ...form, textGradientVia: e.target.value, preset: 'custom' })} className="w-10 h-10 rounded-lg border-0 cursor-pointer bg-transparent" />
              <input value={form.textGradientVia} onChange={(e) => setForm({ ...form, textGradientVia: e.target.value, preset: 'custom' })} className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-primary-500/50" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">To</label>
            <div className="flex items-center gap-2">
              <input type="color" value={form.textGradientTo} onChange={(e) => setForm({ ...form, textGradientTo: e.target.value, preset: 'custom' })} className="w-10 h-10 rounded-lg border-0 cursor-pointer bg-transparent" />
              <input value={form.textGradientTo} onChange={(e) => setForm({ ...form, textGradientTo: e.target.value, preset: 'custom' })} className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-primary-500/50" />
            </div>
          </div>
        </div>
      </div>

      {/* ── BACKGROUNDS ── */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-4">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Background Colors</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Main Background</label>
            <div className="flex items-center gap-2">
              <input type="color" value={form.bgDark} onChange={(e) => setForm({ ...form, bgDark: e.target.value, preset: 'custom' })} className="w-10 h-10 rounded-lg border-0 cursor-pointer bg-transparent" />
              <input value={form.bgDark} onChange={(e) => setForm({ ...form, bgDark: e.target.value, preset: 'custom' })} className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-primary-500/50" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Surface / Cards</label>
            <div className="flex items-center gap-2">
              <input type="color" value={form.bgSurface} onChange={(e) => setForm({ ...form, bgSurface: e.target.value, preset: 'custom' })} className="w-10 h-10 rounded-lg border-0 cursor-pointer bg-transparent" />
              <input value={form.bgSurface} onChange={(e) => setForm({ ...form, bgSurface: e.target.value, preset: 'custom' })} className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-primary-500/50" />
            </div>
          </div>
        </div>
      </div>

      {/* ── SCROLLBAR ── */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-4">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Scrollbar Gradient</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Start Color</label>
            <div className="flex items-center gap-2">
              <input type="color" value={form.scrollbarFrom} onChange={(e) => setForm({ ...form, scrollbarFrom: e.target.value, preset: 'custom' })} className="w-10 h-10 rounded-lg border-0 cursor-pointer bg-transparent" />
              <input value={form.scrollbarFrom} onChange={(e) => setForm({ ...form, scrollbarFrom: e.target.value, preset: 'custom' })} className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-primary-500/50" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">End Color</label>
            <div className="flex items-center gap-2">
              <input type="color" value={form.scrollbarTo} onChange={(e) => setForm({ ...form, scrollbarTo: e.target.value, preset: 'custom' })} className="w-10 h-10 rounded-lg border-0 cursor-pointer bg-transparent" />
              <input value={form.scrollbarTo} onChange={(e) => setForm({ ...form, scrollbarTo: e.target.value, preset: 'custom' })} className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-primary-500/50" />
            </div>
          </div>
        </div>
        <div className="h-2 rounded-full" style={{ background: `linear-gradient(90deg, ${form.scrollbarFrom}, ${form.scrollbarTo})` }} />
      </div>

      {/* ── LIVE PREVIEW CARD ── */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-4">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
          <Eye className="w-4 h-4 text-neon-green" /> Full Preview
        </h3>
        <div className="p-6 rounded-xl border border-white/5 space-y-4" style={{ background: form.bgDark }}>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: `hsl(${form.neonHue}, 80%, 60%)` }}></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ background: `hsl(${form.neonHue}, 80%, 60%)` }}></span>
            </span>
            <span className="text-xs text-slate-400">Available for opportunities</span>
          </div>

          <h2 className="text-2xl font-display font-bold">
            <span className="text-white">I Build </span>
            <span style={{
              background: `linear-gradient(135deg, ${form.textGradientFrom}, ${form.textGradientVia}, ${form.textGradientTo})`,
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              Digital Experiences
            </span>
          </h2>

          <p className="text-sm text-slate-400">Crafting elegant solutions at the intersection of technology and design.</p>

          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-full text-xs font-semibold text-white" style={{ background: `linear-gradient(90deg, ${form.textGradientFrom}, ${form.textGradientVia})` }}>
              View My Work
            </button>
            <button className="px-4 py-2 rounded-full text-xs font-semibold text-white glass">
              Get In Touch
            </button>
          </div>

          <div className="flex gap-2 mt-2">
            {['95%', '88%', '82%'].map((v, i) => (
              <div key={i} className="flex-1">
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: v, background: `linear-gradient(90deg, hsl(${form.primaryHue}, 72%, 58%), hsl(${form.accentHue}, 82%, 55%))` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
