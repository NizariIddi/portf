import { useState } from 'react';
import { HeroData } from '../../store/portfolioStore';
import { Save, Plus, X, RotateCcw } from 'lucide-react';

interface Props {
  data: HeroData;
  onSave: (data: HeroData) => void;
}

export default function HeroPage({ data, onSave }: Props) {
  const [form, setForm] = useState<HeroData>({ ...data });
  const [newRole, setNewRole] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addRole = () => {
    if (newRole.trim()) {
      setForm({ ...form, roles: [...form.roles, newRole.trim()] });
      setNewRole('');
    }
  };

  const removeRole = (idx: number) => {
    setForm({ ...form, roles: form.roles.filter((_, i) => i !== idx) });
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-display font-bold text-white">Hero Section</h2>
          <p className="text-sm text-slate-400">Customize the landing section of your portfolio</p>
        </div>
        <button
          onClick={handleSave}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${
            saved
              ? 'bg-neon-green/20 text-neon-green'
              : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:shadow-lg hover:shadow-primary-500/20'
          }`}
        >
          {saved ? <><RotateCcw className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Changes</>}
        </button>
      </div>

      {/* Availability */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-4">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Status</h3>
        <label className="flex items-center gap-3 cursor-pointer">
          <div
            className={`w-11 h-6 rounded-full relative transition-colors ${form.available ? 'bg-neon-green/30' : 'bg-white/10'}`}
            onClick={() => setForm({ ...form, available: !form.available })}
          >
            <div className={`absolute top-0.5 w-5 h-5 rounded-full transition-all ${form.available ? 'left-5.5 bg-neon-green' : 'left-0.5 bg-slate-500'}`} />
          </div>
          <span className="text-sm text-slate-300">Available for opportunities</span>
        </label>
        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Status Message</label>
          <input
            value={form.greeting}
            onChange={(e) => setForm({ ...form, greeting: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-primary-500/50 text-sm"
          />
        </div>
      </div>

      {/* Headlines */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-4">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Headlines</h3>
        <div className="grid gap-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Main Headline</label>
            <input
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-primary-500/50 text-sm"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Highlighted Text</label>
            <input
              value={form.highlightText}
              onChange={(e) => setForm({ ...form, highlightText: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-primary-500/50 text-sm"
              placeholder="This text gets the gradient effect"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-primary-500/50 text-sm resize-none"
            />
          </div>
        </div>
      </div>

      {/* Typing Roles */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-4">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Typing Animation Roles</h3>
        <div className="space-y-2">
          {form.roles.map((role, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                value={role}
                onChange={(e) => {
                  const roles = [...form.roles];
                  roles[i] = e.target.value;
                  setForm({ ...form, roles });
                }}
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50"
              />
              <button onClick={() => removeRole(i)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-400 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <input
            value={newRole}
            onChange={(e) => setNewRole(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addRole()}
            placeholder="Add a new role..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-primary-500/50"
          />
          <button onClick={addRole} className="p-2.5 rounded-xl bg-primary-500/20 text-primary-400 hover:bg-primary-500/30 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Social Links */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-4">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Social Links</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">GitHub URL</label>
            <input
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">LinkedIn URL</label>
            <input
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Email</label>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Resume URL</label>
            <input
              value={form.resumeUrl}
              onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
