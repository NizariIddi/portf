import { useState } from 'react';
import { MessageItem } from '../../store/portfolioStore';
import { Mail, MailOpen, Trash2, Clock, Search, CheckCheck, X } from 'lucide-react';

interface Props {
  data: MessageItem[];
  onSave: (data: MessageItem[]) => void;
}

export default function MessagesPage({ data, onSave }: Props) {
  const [messages, setMessages] = useState<MessageItem[]>([...data]);
  const [selected, setSelected] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const toggleRead = (id: string) => {
    const updated = messages.map(m => m.id === id ? { ...m, read: !m.read } : m);
    setMessages(updated);
    onSave(updated);
  };

  const deleteMessage = (id: string) => {
    const updated = messages.filter(m => m.id !== id);
    setMessages(updated);
    onSave(updated);
    if (selected === id) setSelected(null);
  };

  const markAllRead = () => {
    const updated = messages.map(m => ({ ...m, read: true }));
    setMessages(updated);
    onSave(updated);
  };

  const filtered = messages.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase()) ||
    m.subject.toLowerCase().includes(search.toLowerCase())
  );

  const selectedMsg = messages.find(m => m.id === selected);
  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-display font-bold text-white">Messages</h2>
          <p className="text-sm text-slate-400">{messages.length} total · {unreadCount} unread</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10 transition-all">
            <CheckCheck className="w-4 h-4" /> Mark All Read
          </button>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search messages..."
          className="w-full pl-11 pr-4 py-3 rounded-xl bg-dark-900 border border-white/5 text-white text-sm focus:outline-none focus:border-primary-500/50"
        />
      </div>

      {messages.length === 0 ? (
        <div className="text-center py-20 rounded-2xl bg-dark-900 border border-white/5">
          <Mail className="w-12 h-12 mx-auto mb-3 text-slate-700" />
          <h3 className="text-lg font-display font-bold text-slate-500 mb-1">No messages yet</h3>
          <p className="text-sm text-slate-600">Messages from your contact form will appear here</p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Message List */}
          <div className={`space-y-1 ${selected ? 'lg:col-span-2' : 'lg:col-span-5'}`}>
            {!selected && (
              <div className="rounded-2xl bg-dark-900 border border-white/5 overflow-hidden divide-y divide-white/5">
                {filtered.map((msg) => (
                  <div
                    key={msg.id}
                    onClick={() => { setSelected(msg.id); if (!msg.read) toggleRead(msg.id); }}
                    className={`flex items-start gap-3 p-4 cursor-pointer transition-colors hover:bg-white/3 ${!msg.read ? 'bg-primary-500/5' : ''}`}
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500/30 to-accent-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-white">{msg.name[0]?.toUpperCase()}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={`text-sm truncate ${!msg.read ? 'font-semibold text-white' : 'text-slate-300'}`}>{msg.name}</span>
                        {!msg.read && <span className="w-2 h-2 rounded-full bg-primary-400 flex-shrink-0" />}
                      </div>
                      <p className={`text-sm truncate ${!msg.read ? 'text-slate-300' : 'text-slate-500'}`}>{msg.subject}</p>
                      <p className="text-xs text-slate-600 truncate mt-0.5">{msg.message}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <span className="text-[10px] text-slate-600 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(msg.date).toLocaleDateString()}
                      </span>
                      <button onClick={(e) => { e.stopPropagation(); deleteMessage(msg.id); }} className="p-1 rounded-lg hover:bg-red-500/10 text-slate-600 hover:text-red-400 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {selected && filtered.map((msg) => (
              <div
                key={msg.id}
                onClick={() => { setSelected(msg.id); if (!msg.read) toggleRead(msg.id); }}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                  msg.id === selected ? 'bg-primary-500/10 border border-primary-500/20' : 'hover:bg-white/5'
                } ${!msg.read ? 'font-semibold' : ''}`}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500/30 to-accent-500/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-[10px] font-bold text-white">{msg.name[0]?.toUpperCase()}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{msg.name}</p>
                  <p className="text-xs text-slate-500 truncate">{msg.subject}</p>
                </div>
                {!msg.read && <span className="w-2 h-2 rounded-full bg-primary-400 flex-shrink-0" />}
              </div>
            ))}
          </div>

          {/* Message Detail */}
          {selected && selectedMsg && (
            <div className="lg:col-span-3 p-6 rounded-2xl bg-dark-900 border border-white/5 space-y-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-display font-bold text-white">{selectedMsg.subject}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-primary-400">{selectedMsg.name}</span>
                    <span className="text-xs text-slate-600">({selectedMsg.email})</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(selectedMsg.date).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => toggleRead(selectedMsg.id)} className="p-2 rounded-lg hover:bg-white/5 text-slate-400 transition-colors" title={selectedMsg.read ? 'Mark unread' : 'Mark read'}>
                    {selectedMsg.read ? <MailOpen className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                  </button>
                  <button onClick={() => deleteMessage(selectedMsg.id)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-400/50 hover:text-red-400 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => setSelected(null)} className="p-2 rounded-lg hover:bg-white/5 text-slate-400 transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="border-t border-white/5 pt-5">
                <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{selectedMsg.message}</p>
              </div>

              <div className="border-t border-white/5 pt-4">
                <a
                  href={`mailto:${selectedMsg.email}?subject=Re: ${selectedMsg.subject}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary-500/20 transition-all"
                >
                  <Mail className="w-4 h-4" /> Reply via Email
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
