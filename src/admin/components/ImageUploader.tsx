import { useState, useRef } from 'react';
import { Upload, X, Image, Link, Loader2 } from 'lucide-react';

interface Props {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  previewClass?: string;
}

export default function ImageUploader({ value, onChange, label = 'Image', previewClass = 'h-40' }: Props) {
  const [mode, setMode] = useState<'upload' | 'url'>(value.startsWith('/uploads') || value.startsWith('/images') || !value ? 'upload' : 'url');
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const uploadFile = async (file: File) => {
    setError('');
    if (file.size > 10 * 1024 * 1024) {
      setError('File too large (max 10 MB)');
      return;
    }
    if (!file.type.startsWith('image/')) {
      setError('Only image files are allowed');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);

      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();

      if (data.success) {
        onChange(data.url);
      } else {
        setError(data.error || 'Upload failed');
      }
    } catch {
      setError('Upload failed — server may be offline');
    } finally {
      setUploading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  };

  return (
    <div className="space-y-3">
      {/* Mode Tabs */}
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <Image className="w-3 h-3" /> {label}
        </label>
        <div className="flex rounded-lg bg-white/5 border border-white/10 p-0.5">
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`flex items-center gap-1 px-3 py-1 rounded-md text-[11px] font-medium transition-all ${
              mode === 'upload' ? 'bg-primary-500/20 text-primary-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Upload className="w-3 h-3" /> Upload
          </button>
          <button
            type="button"
            onClick={() => setMode('url')}
            className={`flex items-center gap-1 px-3 py-1 rounded-md text-[11px] font-medium transition-all ${
              mode === 'url' ? 'bg-primary-500/20 text-primary-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Link className="w-3 h-3" /> URL
          </button>
        </div>
      </div>

      {/* Upload Mode */}
      {mode === 'upload' && (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`relative flex flex-col items-center justify-center gap-2 p-6 rounded-xl border-2 border-dashed cursor-pointer transition-all ${
            dragOver
              ? 'border-primary-400 bg-primary-500/10'
              : 'border-white/10 bg-white/3 hover:border-white/20 hover:bg-white/5'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          {uploading ? (
            <>
              <Loader2 className="w-8 h-8 text-primary-400 animate-spin" />
              <p className="text-xs text-slate-400">Uploading...</p>
            </>
          ) : (
            <>
              <Upload className="w-8 h-8 text-slate-500" />
              <p className="text-xs text-slate-400 text-center">
                <span className="text-primary-400 font-medium">Click to upload</span> or drag & drop
              </p>
              <p className="text-[10px] text-slate-600">PNG, JPG, GIF, WebP up to 10MB</p>
            </>
          )}
        </div>
      )}

      {/* URL Mode */}
      {mode === 'url' && (
        <div className="flex items-center gap-2">
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="p-2 rounded-lg hover:bg-red-500/10 text-red-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="text-xs text-red-400 px-1">{error}</p>
      )}

      {/* Preview */}
      {value && (
        <div className={`relative rounded-xl overflow-hidden bg-white/5 border border-white/5 ${previewClass}`}>
          <img src={value} alt="Preview" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 text-white/70 hover:text-white hover:bg-black/80 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
