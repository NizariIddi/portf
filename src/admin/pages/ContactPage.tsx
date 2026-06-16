import { useState } from 'react';
import { ContactData } from '../../store/portfolioStore';
import { Save, Plus, X, RotateCcw, Mail, Phone, MapPin } from 'lucide-react';

interface Props {
  data: ContactData;
  onSave: (data: ContactData) => void;
}

export default function ContactPage({ data, onSave }: Props) {
  const [form, setForm] = useState<ContactData>({
    ...data,
    socialLinks: data.socialLinks.map(s => ({ ...s })),
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addSocial = () => {
    setForm({ ...form, socialLinks: [...form.socialLinks, { platform: '', url: '' }] });
  };

  const removeSocial = (idx: number) => {
    setForm({ ...form, socialLinks: form.socialLinks.filter((_, i) => i !== idx) });
  };

  const updateSocial = (idx: number, field: 'platform' | 'url', val: string) => {
    const links = form.socialLinks.map((s, i) => i === idx ? { ...s, [field]: val } : s);
    setForm({ ...form, socialLinks: links });
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-display font-bold text-white">Contact Information</h2>
          <p className="text-sm text-slate-400">Update your contact details and social links</p>
        </div>
        <button onClick={handleSave} className={`px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${saved ? 'bg-neon-green/20 text-neon-green' : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:shadow-lg hover:shadow-primary-500/20'}`}>
          {saved ? <><RotateCcw className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Changes</>}
        </button>
      </div>

      {/* Contact Details */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-4">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Primary Contact</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider flex items-center gap-1.5"><Mail className="w-3 h-3" /> Email Address</label>
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider flex items-center gap-1.5"><Phone className="w-3 h-3" /> Phone Number</label>
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider flex items-center gap-1.5"><MapPin className="w-3 h-3" /> Location</label>
            <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50" />
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Social Links</h3>
          <button onClick={addSocial} className="p-1.5 rounded-lg bg-primary-500/20 text-primary-400 hover:bg-primary-500/30 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3">
          {form.socialLinks.map((link, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                value={link.platform}
                onChange={(e) => updateSocial(i, 'platform', e.target.value)}
                placeholder="Platform name"
                className="w-32 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50"
              />
              <input
                value={link.url}
                onChange={(e) => updateSocial(i, 'url', e.target.value)}
                placeholder="https://..."
                className="flex-1 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50"
              />
              <button onClick={() => removeSocial(i)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-400 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
