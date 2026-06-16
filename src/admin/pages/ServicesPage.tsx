import { useState } from 'react';
import { ServiceItem, generateId } from '../../store/portfolioStore';
import { Save, Plus, X, RotateCcw, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';

interface Props {
  data: ServiceItem[];
  onSave: (data: ServiceItem[]) => void;
}

export default function ServicesPage({ data, onSave }: Props) {
  const [services, setServices] = useState<ServiceItem[]>(data.map(s => ({ ...s, features: [...s.features] })));
  const [expanded, setExpanded] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [featureInput, setFeatureInput] = useState('');

  const handleSave = () => {
    onSave(services);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addService = () => {
    const id = generateId();
    setServices([...services, {
      id, title: 'New Service', description: '', iconName: 'Code',
      features: [], gradient: 'from-blue-500 to-cyan-500', bgGradient: 'from-blue-500/10 to-cyan-500/10',
    }]);
    setExpanded(id);
  };

  const removeService = (id: string) => {
    setServices(services.filter(s => s.id !== id));
  };

  const updateService = (id: string, field: string, value: unknown) => {
    setServices(services.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const addFeature = (id: string) => {
    if (featureInput.trim()) {
      const svc = services.find(s => s.id === id);
      if (svc) updateService(id, 'features', [...svc.features, featureInput.trim()]);
      setFeatureInput('');
    }
  };

  const removeFeature = (id: string, idx: number) => {
    const svc = services.find(s => s.id === id);
    if (svc) updateService(id, 'features', svc.features.filter((_, i) => i !== idx));
  };

  const gradientPresets = [
    { label: 'Blue Cyan', gradient: 'from-blue-500 to-cyan-500', bg: 'from-blue-500/10 to-cyan-500/10' },
    { label: 'Purple', gradient: 'from-purple-500 to-violet-500', bg: 'from-purple-500/10 to-violet-500/10' },
    { label: 'Pink', gradient: 'from-pink-500 to-rose-500', bg: 'from-pink-500/10 to-rose-500/10' },
    { label: 'Orange', gradient: 'from-orange-500 to-amber-500', bg: 'from-orange-500/10 to-amber-500/10' },
    { label: 'Teal', gradient: 'from-teal-500 to-emerald-500', bg: 'from-teal-500/10 to-emerald-500/10' },
    { label: 'Indigo', gradient: 'from-indigo-500 to-blue-500', bg: 'from-indigo-500/10 to-blue-500/10' },
  ];

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-display font-bold text-white">Services</h2>
          <p className="text-sm text-slate-400">{services.length} services listed</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={addService} className="px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 bg-white/5 text-white hover:bg-white/10 border border-white/10 transition-all">
            <Plus className="w-4 h-4" /> Add Service
          </button>
          <button onClick={handleSave} className={`px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${saved ? 'bg-neon-green/20 text-neon-green' : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:shadow-lg hover:shadow-primary-500/20'}`}>
            {saved ? <><RotateCcw className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save</>}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {services.map((svc) => (
          <div key={svc.id} className="rounded-2xl bg-dark-900 border border-white/5 overflow-hidden">
            <div className="flex items-center gap-3 p-4 cursor-pointer hover:bg-white/3 transition-colors" onClick={() => setExpanded(expanded === svc.id ? null : svc.id)}>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${svc.gradient} flex items-center justify-center flex-shrink-0`}>
                <span className="text-sm font-bold text-white">{svc.title[0]}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-white truncate">{svc.title}</h4>
                <p className="text-xs text-slate-500">{svc.features.length} features</p>
              </div>
              <button onClick={(e) => { e.stopPropagation(); removeService(svc.id); }} className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400/50 hover:text-red-400">
                <Trash2 className="w-4 h-4" />
              </button>
              {expanded === svc.id ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </div>

            {expanded === svc.id && (
              <div className="border-t border-white/5 p-4 space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Title</label>
                  <input value={svc.title} onChange={(e) => updateService(svc.id, 'title', e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Description</label>
                  <textarea value={svc.description} onChange={(e) => updateService(svc.id, 'description', e.target.value)} rows={3} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50 resize-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Color Theme</label>
                  <div className="flex gap-2 flex-wrap">
                    {gradientPresets.map(p => (
                      <button key={p.label} onClick={() => { updateService(svc.id, 'gradient', p.gradient); updateService(svc.id, 'bgGradient', p.bg); }}
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.gradient} border-2 transition-all ${svc.gradient === p.gradient ? 'border-white scale-110' : 'border-transparent opacity-50 hover:opacity-100'}`}
                        title={p.label}
                      />
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Features</label>
                  <div className="space-y-1.5">
                    {svc.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <input value={f} onChange={(e) => {
                          const features = [...svc.features];
                          features[i] = e.target.value;
                          updateService(svc.id, 'features', features);
                        }} className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        <button onClick={() => removeFeature(svc.id, i)} className="p-1 rounded-lg hover:bg-red-500/10 text-red-400/50 hover:text-red-400"><X className="w-3.5 h-3.5" /></button>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input value={featureInput} onChange={(e) => setFeatureInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addFeature(svc.id)} placeholder="Add feature..." className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                    <button onClick={() => addFeature(svc.id)} className="px-3 py-2 rounded-lg bg-primary-500/20 text-primary-400 hover:bg-primary-500/30"><Plus className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
