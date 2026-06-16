import { useState } from 'react';
import { AboutData } from '../../store/portfolioStore';
import { Save, Plus, X, RotateCcw, Trash2 } from 'lucide-react';
import ImageUploader from '../components/ImageUploader';

interface Props {
  data: AboutData;
  onSave: (data: AboutData) => void;
}

export default function AboutPage({ data, onSave }: Props) {
  const [form, setForm] = useState<AboutData>({
    ...data,
    paragraphs: [...data.paragraphs],
    stats: data.stats.map(s => ({ ...s })),
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateParagraph = (idx: number, val: string) => {
    const paragraphs = [...form.paragraphs];
    paragraphs[idx] = val;
    setForm({ ...form, paragraphs });
  };

  const addParagraph = () => {
    setForm({ ...form, paragraphs: [...form.paragraphs, ''] });
  };

  const removeParagraph = (idx: number) => {
    setForm({ ...form, paragraphs: form.paragraphs.filter((_, i) => i !== idx) });
  };

  const updateStat = (idx: number, field: 'value' | 'label', val: string) => {
    const stats = form.stats.map((s, i) => i === idx ? { ...s, [field]: val } : s);
    setForm({ ...form, stats });
  };

  const addStat = () => {
    setForm({ ...form, stats: [...form.stats, { value: '0+', label: 'New Stat' }] });
  };

  const removeStat = (idx: number) => {
    setForm({ ...form, stats: form.stats.filter((_, i) => i !== idx) });
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-display font-bold text-white">About Section</h2>
          <p className="text-sm text-slate-400">Tell visitors who you are</p>
        </div>
        <button onClick={handleSave} className={`px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${saved ? 'bg-neon-green/20 text-neon-green' : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:shadow-lg hover:shadow-primary-500/20'}`}>
          {saved ? <><RotateCcw className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Changes</>}
        </button>
      </div>

      {/* Profile Image */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5">
        <ImageUploader
          label="Profile Image"
          value={form.profileImage}
          onChange={(url) => setForm({ ...form, profileImage: url })}
          previewClass="h-64 max-w-xs"
        />
      </div>

      {/* Heading */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-4">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Section Heading</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Heading</label>
            <input
              value={form.heading}
              onChange={(e) => setForm({ ...form, heading: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Highlighted Part</label>
            <input
              value={form.headingHighlight}
              onChange={(e) => setForm({ ...form, headingHighlight: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50"
            />
          </div>
        </div>
      </div>

      {/* Paragraphs */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Bio Paragraphs</h3>
          <button onClick={addParagraph} className="p-1.5 rounded-lg bg-primary-500/20 text-primary-400 hover:bg-primary-500/30 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        {form.paragraphs.map((p, i) => (
          <div key={i} className="flex gap-2">
            <textarea
              value={p}
              onChange={(e) => updateParagraph(i, e.target.value)}
              rows={3}
              className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50 resize-none"
              placeholder={`Paragraph ${i + 1}`}
            />
            <button onClick={() => removeParagraph(i)} className="p-2 self-start rounded-lg hover:bg-red-500/10 text-red-400 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Stats — feeds both the floating cards + the stats bar */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Statistics</h3>
            <p className="text-xs text-slate-500 mt-1">These appear as floating cards over your photo and in the stats bar below the about section</p>
          </div>
          <button onClick={addStat} className="p-1.5 rounded-lg bg-primary-500/20 text-primary-400 hover:bg-primary-500/30 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Live preview of how stats look */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {form.stats.map((stat, i) => (
            <div key={i} className="relative p-4 rounded-xl bg-white/3 border border-white/5 text-center group">
              <div className="text-2xl font-display font-bold text-white mb-0.5">{stat.value}</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider">{stat.label}</div>
              <button onClick={() => removeStat(i)} className="absolute top-1 right-1 p-1 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-red-500/10 text-red-400/60 hover:text-red-400 transition-all">
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Editable fields */}
        <div className="space-y-3">
          {form.stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-[10px] text-slate-600 font-mono w-5">{i + 1}.</span>
              <input
                value={stat.value}
                onChange={(e) => updateStat(i, 'value', e.target.value)}
                placeholder="50+"
                className="w-24 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm text-center font-bold focus:outline-none focus:border-primary-500/50"
              />
              <input
                value={stat.label}
                onChange={(e) => updateStat(i, 'label', e.target.value)}
                placeholder="Label"
                className="flex-1 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50"
              />
              <button onClick={() => removeStat(i)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-400/50 hover:text-red-400 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
