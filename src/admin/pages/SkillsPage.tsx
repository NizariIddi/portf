import { useState } from 'react';
import { SkillCategory, generateId } from '../../store/portfolioStore';
import { Save, Plus, X, RotateCcw, GripVertical, ChevronDown, ChevronUp } from 'lucide-react';

interface Props {
  data: SkillCategory[];
  onSave: (data: SkillCategory[]) => void;
}

export default function SkillsPage({ data, onSave }: Props) {
  const [categories, setCategories] = useState<SkillCategory[]>(data.map(c => ({ ...c, skills: c.skills.map(s => ({ ...s })) })));
  const [expanded, setExpanded] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave(categories);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addCategory = () => {
    const newCat: SkillCategory = {
      id: generateId(),
      title: 'New Category',
      iconName: 'Code',
      color: 'from-blue-400 to-cyan-400',
      bgColor: 'from-blue-500/10 to-cyan-500/10',
      skills: [{ name: 'New Skill', level: 50 }],
    };
    setCategories([...categories, newCat]);
    setExpanded(newCat.id);
  };

  const removeCategory = (id: string) => {
    setCategories(categories.filter(c => c.id !== id));
  };

  const updateCategory = (id: string, field: string, value: string) => {
    setCategories(categories.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const addSkill = (catId: string) => {
    setCategories(categories.map(c => c.id === catId ? { ...c, skills: [...c.skills, { name: '', level: 50 }] } : c));
  };

  const removeSkill = (catId: string, idx: number) => {
    setCategories(categories.map(c => c.id === catId ? { ...c, skills: c.skills.filter((_, i) => i !== idx) } : c));
  };

  const updateSkill = (catId: string, idx: number, field: 'name' | 'level', val: string | number) => {
    setCategories(categories.map(c => c.id === catId ? {
      ...c,
      skills: c.skills.map((s, i) => i === idx ? { ...s, [field]: val } : s),
    } : c));
  };

  const colorPresets = [
    { label: 'Blue', color: 'from-blue-400 to-cyan-400', bgColor: 'from-blue-500/10 to-cyan-500/10' },
    { label: 'Green', color: 'from-green-400 to-emerald-400', bgColor: 'from-green-500/10 to-emerald-500/10' },
    { label: 'Purple', color: 'from-purple-400 to-violet-400', bgColor: 'from-purple-500/10 to-violet-500/10' },
    { label: 'Orange', color: 'from-orange-400 to-amber-400', bgColor: 'from-orange-500/10 to-amber-500/10' },
    { label: 'Pink', color: 'from-pink-400 to-rose-400', bgColor: 'from-pink-500/10 to-rose-500/10' },
    { label: 'Teal', color: 'from-teal-400 to-cyan-400', bgColor: 'from-teal-500/10 to-cyan-500/10' },
  ];

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-display font-bold text-white">Skills Manager</h2>
          <p className="text-sm text-slate-400">{categories.length} categories · {categories.reduce((a, c) => a + c.skills.length, 0)} total skills</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={addCategory} className="px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 bg-white/5 text-white hover:bg-white/10 border border-white/10 transition-all">
            <Plus className="w-4 h-4" /> Add Category
          </button>
          <button onClick={handleSave} className={`px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${saved ? 'bg-neon-green/20 text-neon-green' : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:shadow-lg hover:shadow-primary-500/20'}`}>
            {saved ? <><RotateCcw className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save</>}
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-3">
        {categories.map((cat) => (
          <div key={cat.id} className="rounded-2xl bg-dark-900 border border-white/5 overflow-hidden">
            {/* Category Header */}
            <div
              className="flex items-center gap-3 p-4 cursor-pointer hover:bg-white/3 transition-colors"
              onClick={() => setExpanded(expanded === cat.id ? null : cat.id)}
            >
              <GripVertical className="w-4 h-4 text-slate-600 flex-shrink-0" />
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cat.bgColor} flex items-center justify-center flex-shrink-0`}>
                <span className="text-xs font-bold text-white">{cat.title[0]}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-white truncate">{cat.title}</h4>
                <p className="text-xs text-slate-500">{cat.skills.length} skills</p>
              </div>
              <button onClick={(e) => { e.stopPropagation(); removeCategory(cat.id); }} className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400/50 hover:text-red-400 transition-colors">
                <X className="w-4 h-4" />
              </button>
              {expanded === cat.id ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </div>

            {/* Expanded Content */}
            {expanded === cat.id && (
              <div className="border-t border-white/5 p-4 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Category Title</label>
                    <input
                      value={cat.title}
                      onChange={(e) => updateCategory(cat.id, 'title', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Color Theme</label>
                    <div className="flex gap-2 flex-wrap">
                      {colorPresets.map(preset => (
                        <button
                          key={preset.label}
                          onClick={() => { updateCategory(cat.id, 'color', preset.color); updateCategory(cat.id, 'bgColor', preset.bgColor); }}
                          className={`w-8 h-8 rounded-lg bg-gradient-to-br ${preset.color} border-2 transition-all ${cat.color === preset.color ? 'border-white scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}
                          title={preset.label}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Skills</label>
                    <button onClick={() => addSkill(cat.id)} className="p-1 rounded-lg bg-primary-500/20 text-primary-400 hover:bg-primary-500/30 transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {cat.skills.map((skill, si) => (
                    <div key={si} className="flex items-center gap-2">
                      <input
                        value={skill.name}
                        onChange={(e) => updateSkill(cat.id, si, 'name', e.target.value)}
                        placeholder="Skill name"
                        className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50"
                      />
                      <div className="flex items-center gap-2 w-32">
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={skill.level}
                          onChange={(e) => updateSkill(cat.id, si, 'level', Number(e.target.value))}
                          className="flex-1 accent-primary-500 h-1"
                        />
                        <span className="text-xs font-mono text-slate-400 w-8 text-right">{skill.level}%</span>
                      </div>
                      <button onClick={() => removeSkill(cat.id, si)} className="p-1 rounded-lg hover:bg-red-500/10 text-red-400/50 hover:text-red-400 transition-colors">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
