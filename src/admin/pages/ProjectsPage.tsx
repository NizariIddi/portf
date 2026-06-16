import { useState } from 'react';
import { ProjectItem, generateId } from '../../store/portfolioStore';
import { Save, Plus, X, RotateCcw, Pencil, Star, ExternalLink, Trash2 } from 'lucide-react';
import ImageUploader from '../components/ImageUploader';

interface Props {
  data: ProjectItem[];
  onSave: (data: ProjectItem[]) => void;
}

const emptyProject: Omit<ProjectItem, 'id'> = {
  title: '',
  description: '',
  image: '',
  tags: [],
  category: [],
  link: '#',
  featured: false,
};

export default function ProjectsPage({ data, onSave }: Props) {
  const [projects, setProjects] = useState<ProjectItem[]>(data.map(p => ({ ...p, tags: [...p.tags], category: [...p.category] })));
  const [editing, setEditing] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const [catInput, setCatInput] = useState('');

  const handleSave = () => {
    onSave(projects);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addProject = () => {
    const id = generateId();
    setProjects([...projects, { ...emptyProject, id, tags: [], category: [] }]);
    setEditing(id);
  };

  const removeProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
    if (editing === id) setEditing(null);
  };

  const updateProject = (id: string, field: string, value: unknown) => {
    setProjects(projects.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const addTag = (id: string) => {
    if (tagInput.trim()) {
      const proj = projects.find(p => p.id === id);
      if (proj) updateProject(id, 'tags', [...proj.tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const removeTag = (id: string, idx: number) => {
    const proj = projects.find(p => p.id === id);
    if (proj) updateProject(id, 'tags', proj.tags.filter((_, i) => i !== idx));
  };

  const addCat = (id: string) => {
    if (catInput.trim()) {
      const proj = projects.find(p => p.id === id);
      if (proj) updateProject(id, 'category', [...proj.category, catInput.trim()]);
      setCatInput('');
    }
  };

  const removeCat = (id: string, idx: number) => {
    const proj = projects.find(p => p.id === id);
    if (proj) updateProject(id, 'category', proj.category.filter((_, i) => i !== idx));
  };

  const editingProject = projects.find(p => p.id === editing);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-display font-bold text-white">Projects</h2>
          <p className="text-sm text-slate-400">{projects.length} projects · {projects.filter(p => p.featured).length} featured</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={addProject} className="px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 bg-white/5 text-white hover:bg-white/10 border border-white/10 transition-all">
            <Plus className="w-4 h-4" /> Add Project
          </button>
          <button onClick={handleSave} className={`px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${saved ? 'bg-neon-green/20 text-neon-green' : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:shadow-lg hover:shadow-primary-500/20'}`}>
            {saved ? <><RotateCcw className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save</>}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Project List */}
        <div className={`space-y-2 ${editing ? 'lg:col-span-2' : 'lg:col-span-5'}`}>
          {!editing && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((proj) => (
                <div key={proj.id} className="group rounded-2xl bg-dark-900 border border-white/5 overflow-hidden hover:border-white/10 transition-all">
                  <div className="relative h-36 overflow-hidden bg-white/5">
                    {proj.image && <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" />}
                    {proj.featured && (
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-bold flex items-center gap-1">
                        <Star className="w-3 h-3" /> Featured
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h4 className="text-sm font-semibold text-white mb-1 truncate">{proj.title || 'Untitled'}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mb-3">{proj.description || 'No description'}</p>
                    <div className="flex items-center gap-1.5 flex-wrap mb-3">
                      {proj.tags.slice(0, 3).map((t, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-white/5 text-[10px] text-slate-400">{t}</span>
                      ))}
                      {proj.tags.length > 3 && <span className="text-[10px] text-slate-600">+{proj.tags.length - 3}</span>}
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setEditing(proj.id)} className="flex-1 py-2 rounded-lg bg-primary-500/10 text-primary-400 text-xs font-medium hover:bg-primary-500/20 transition-colors flex items-center justify-center gap-1">
                        <Pencil className="w-3 h-3" /> Edit
                      </button>
                      <button onClick={() => removeProject(proj.id)} className="py-2 px-3 rounded-lg bg-red-500/10 text-red-400 text-xs hover:bg-red-500/20 transition-colors">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {editing && (
            <div className="space-y-2">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  onClick={() => setEditing(proj.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                    proj.id === editing ? 'bg-primary-500/10 border border-primary-500/20' : 'hover:bg-white/5'
                  }`}
                >
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
                    {proj.image && <img src={proj.image} alt="" className="w-full h-full object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{proj.title || 'Untitled'}</p>
                    <p className="text-xs text-slate-500">{proj.category.join(', ') || 'Uncategorized'}</p>
                  </div>
                  {proj.featured && <Star className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Edit Form */}
        {editing && editingProject && (
          <div className="lg:col-span-3 p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-display font-bold text-white">Edit Project</h3>
              <button onClick={() => setEditing(null)} className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Title</label>
              <input value={editingProject.title} onChange={(e) => updateProject(editing, 'title', e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Description</label>
              <textarea value={editingProject.description} onChange={(e) => updateProject(editing, 'description', e.target.value)} rows={3} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50 resize-none" />
            </div>

            <ImageUploader
              label="Project Image"
              value={editingProject.image}
              onChange={(url) => updateProject(editing, 'image', url)}
              previewClass="h-40"
            />

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Project Link</label>
                <div className="flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-slate-500 flex-shrink-0" />
                  <input value={editingProject.link} onChange={(e) => updateProject(editing, 'link', e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Featured</label>
                <label className="flex items-center gap-3 cursor-pointer pt-1">
                  <div
                    className={`w-11 h-6 rounded-full relative transition-colors cursor-pointer ${editingProject.featured ? 'bg-amber-500/30' : 'bg-white/10'}`}
                    onClick={() => updateProject(editing, 'featured', !editingProject.featured)}
                  >
                    <div className={`absolute top-0.5 w-5 h-5 rounded-full transition-all ${editingProject.featured ? 'left-5.5 bg-amber-400' : 'left-0.5 bg-slate-500'}`} />
                  </div>
                  <span className="text-sm text-slate-300">Mark as featured</span>
                </label>
              </div>
            </div>

            {/* Tags */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Tags</label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {editingProject.tags.map((tag, i) => (
                  <span key={i} className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary-500/10 text-primary-400 text-xs">
                    {tag}
                    <button onClick={() => removeTag(editing, i)} className="hover:text-red-400"><X className="w-3 h-3" /></button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addTag(editing)} placeholder="Add tag..." className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                <button onClick={() => addTag(editing)} className="px-3 py-2 rounded-lg bg-primary-500/20 text-primary-400 text-xs hover:bg-primary-500/30"><Plus className="w-3.5 h-3.5" /></button>
              </div>
            </div>

            {/* Categories */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Categories</label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {editingProject.category.map((cat, i) => (
                  <span key={i} className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent-500/10 text-accent-400 text-xs">
                    {cat}
                    <button onClick={() => removeCat(editing, i)} className="hover:text-red-400"><X className="w-3 h-3" /></button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={catInput} onChange={(e) => setCatInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addCat(editing)} placeholder="e.g. Web, ML/AI, Mobile..." className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                <button onClick={() => addCat(editing)} className="px-3 py-2 rounded-lg bg-accent-500/20 text-accent-400 text-xs hover:bg-accent-500/30"><Plus className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
