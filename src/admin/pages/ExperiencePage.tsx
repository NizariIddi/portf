import { useState } from 'react';
import { ExperienceItem, generateId } from '../../store/portfolioStore';
import { Save, Plus, X, RotateCcw, Briefcase, GraduationCap, Award, Trash2, Pencil } from 'lucide-react';

interface Props {
  data: ExperienceItem[];
  onSave: (data: ExperienceItem[]) => void;
}

export default function ExperiencePage({ data, onSave }: Props) {
  const [items, setItems] = useState<ExperienceItem[]>(data.map(e => ({ ...e, skills: [...e.skills] })));
  const [editing, setEditing] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [skillInput, setSkillInput] = useState('');

  const handleSave = () => {
    onSave(items);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addItem = () => {
    const id = generateId();
    const newItem: ExperienceItem = {
      id, type: 'work', title: '', organization: '', period: '', description: '', skills: [],
    };
    setItems([...items, newItem]);
    setEditing(id);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
    if (editing === id) setEditing(null);
  };

  const updateItem = (id: string, field: string, value: unknown) => {
    setItems(items.map(i => i.id === id ? { ...i, [field]: value } : i));
  };

  const addSkill = (id: string) => {
    if (skillInput.trim()) {
      const item = items.find(i => i.id === id);
      if (item) updateItem(id, 'skills', [...item.skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeSkill = (id: string, idx: number) => {
    const item = items.find(i => i.id === id);
    if (item) updateItem(id, 'skills', item.skills.filter((_, i) => i !== idx));
  };

  const typeIcons = { work: Briefcase, education: GraduationCap, achievement: Award };
  const typeColors = { work: 'text-primary-400', education: 'text-neon-green', achievement: 'text-amber-400' };
  const editItem = items.find(i => i.id === editing);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-display font-bold text-white">Experience & Education</h2>
          <p className="text-sm text-slate-400">{items.length} timeline entries</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={addItem} className="px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 bg-white/5 text-white hover:bg-white/10 border border-white/10 transition-all">
            <Plus className="w-4 h-4" /> Add Entry
          </button>
          <button onClick={handleSave} className={`px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${saved ? 'bg-neon-green/20 text-neon-green' : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:shadow-lg hover:shadow-primary-500/20'}`}>
            {saved ? <><RotateCcw className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save</>}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* List */}
        <div className={editing ? 'lg:col-span-2 space-y-2' : 'lg:col-span-5 space-y-2'}>
          {items.map((item) => {
            const Icon = typeIcons[item.type];
            return (
              <div
                key={item.id}
                className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all ${
                  item.id === editing ? 'bg-primary-500/10 border border-primary-500/20' : 'bg-dark-900 border border-white/5 hover:border-white/10'
                }`}
                onClick={() => setEditing(item.id)}
              >
                <div className={`w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-4 h-4 ${typeColors[item.type]}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{item.title || 'Untitled'}</p>
                  <p className="text-xs text-slate-500">{item.organization} · {item.period}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={(e) => { e.stopPropagation(); setEditing(item.id); }} className="p-1.5 rounded-lg hover:bg-white/5 text-slate-500">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); removeItem(item.id); }} className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400/50 hover:text-red-400">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Edit Panel */}
        {editing && editItem && (
          <div className="lg:col-span-3 p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-display font-bold text-white">Edit Entry</h3>
              <button onClick={() => setEditing(null)} className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400"><X className="w-4 h-4" /></button>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Type</label>
              <div className="flex gap-2">
                {(['work', 'education', 'achievement'] as const).map(t => {
                  const Icon = typeIcons[t];
                  return (
                    <button
                      key={t}
                      onClick={() => updateItem(editing, 'type', t)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm capitalize transition-all ${
                        editItem.type === t ? 'bg-primary-500/20 text-white border border-primary-500/30' : 'bg-white/5 text-slate-400 hover:bg-white/10 border border-white/5'
                      }`}
                    >
                      <Icon className="w-4 h-4" /> {t}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Title / Role</label>
                <input value={editItem.title} onChange={(e) => updateItem(editing, 'title', e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Organization</label>
                <input value={editItem.organization} onChange={(e) => updateItem(editing, 'organization', e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Period</label>
              <input value={editItem.period} onChange={(e) => updateItem(editing, 'period', e.target.value)} placeholder="e.g. 2023 - Present" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Description</label>
              <textarea value={editItem.description} onChange={(e) => updateItem(editing, 'description', e.target.value)} rows={4} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50 resize-none" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Skills / Tags</label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {editItem.skills.map((s, i) => (
                  <span key={i} className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary-500/10 text-primary-400 text-xs">
                    {s}
                    <button onClick={() => removeSkill(editing, i)} className="hover:text-red-400"><X className="w-3 h-3" /></button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addSkill(editing)} placeholder="Add skill..." className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                <button onClick={() => addSkill(editing)} className="px-3 py-2 rounded-lg bg-primary-500/20 text-primary-400 hover:bg-primary-500/30"><Plus className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
