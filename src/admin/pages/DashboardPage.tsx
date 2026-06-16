import { PortfolioData } from '../../store/portfolioStore';
import {
  FolderOpen, Briefcase, Wrench, MessageSquare,
  TrendingUp, Eye, Star, Clock,
} from 'lucide-react';

interface Props {
  data: PortfolioData;
  onNavigate: (page: string) => void;
}

export default function DashboardPage({ data, onNavigate }: Props) {
  const unreadCount = data.messages.filter(m => !m.read).length;

  const stats = [
    {
      label: 'Total Projects',
      value: data.projects.length,
      icon: FolderOpen,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      change: '+2 this month',
    },
    {
      label: 'Skill Categories',
      value: data.skills.length,
      icon: Wrench,
      color: 'from-purple-500 to-violet-500',
      bgColor: 'bg-purple-500/10',
      change: `${data.skills.reduce((a, c) => a + c.skills.length, 0)} total skills`,
    },
    {
      label: 'Experience Items',
      value: data.experience.length,
      icon: Briefcase,
      color: 'from-orange-500 to-amber-500',
      bgColor: 'bg-orange-500/10',
      change: 'Timeline entries',
    },
    {
      label: 'Messages',
      value: data.messages.length,
      icon: MessageSquare,
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-500/10',
      change: unreadCount > 0 ? `${unreadCount} unread` : 'All read',
    },
  ];

  const quickActions = [
    { label: 'Add Project', page: 'projects', icon: FolderOpen },
    { label: 'Edit Hero', page: 'hero', icon: Star },
    { label: 'View Messages', page: 'messages', icon: MessageSquare },
    { label: 'Edit Experience', page: 'experience', icon: Briefcase },
  ];

  const recentMessages = data.messages.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary-500/20 via-accent-500/10 to-primary-500/5 border border-white/5 p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-[80px]" />
        <div className="relative">
          <h2 className="text-2xl font-display font-bold text-white mb-2">
            Welcome back! 👋
          </h2>
          <p className="text-slate-400 max-w-lg">
            Manage your portfolio content from here. Update your projects, skills, experience, and more.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-5 rounded-2xl bg-dark-900 border border-white/5 hover:border-white/10 transition-all group cursor-pointer"
            onClick={() => onNavigate(stat.label === 'Messages' ? 'messages' : 'projects')}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-11 h-11 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <TrendingUp className="w-4 h-4 text-neon-green opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="text-3xl font-display font-bold text-white mb-1">{stat.value}</div>
            <div className="text-sm text-slate-400">{stat.label}</div>
            <div className="text-xs text-slate-600 mt-1">{stat.change}</div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1 p-6 rounded-2xl bg-dark-900 border border-white/5">
          <h3 className="text-base font-display font-bold text-white mb-4 flex items-center gap-2">
            <Star className="w-4 h-4 text-primary-400" />
            Quick Actions
          </h3>
          <div className="space-y-2">
            {quickActions.map((action) => (
              <button
                key={action.label}
                onClick={() => onNavigate(action.page)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-all text-left"
              >
                <action.icon className="w-4 h-4 text-primary-400" />
                {action.label}
              </button>
            ))}
          </div>
        </div>

        {/* Recent Messages */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-dark-900 border border-white/5">
          <h3 className="text-base font-display font-bold text-white mb-4 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-accent-400" />
            Recent Messages
          </h3>
          {recentMessages.length === 0 ? (
            <div className="text-center py-8 text-slate-600">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No messages yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 p-3 rounded-xl transition-colors cursor-pointer hover:bg-white/5 ${
                    !msg.read ? 'bg-primary-500/5 border border-primary-500/10' : ''
                  }`}
                  onClick={() => onNavigate('messages')}
                >
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-white">{msg.name[0]?.toUpperCase()}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white truncate">{msg.name}</span>
                      {!msg.read && <span className="w-2 h-2 rounded-full bg-primary-400 flex-shrink-0" />}
                    </div>
                    <p className="text-xs text-slate-400 truncate">{msg.subject}</p>
                    <p className="text-[11px] text-slate-600 mt-0.5 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(msg.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Portfolio Status */}
      <div className="p-6 rounded-2xl bg-dark-900 border border-white/5">
        <h3 className="text-base font-display font-bold text-white mb-4 flex items-center gap-2">
          <Eye className="w-4 h-4 text-neon-green" />
          Portfolio Status
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Hero', status: true },
            { label: 'About', status: true },
            { label: 'Skills', status: data.skills.length > 0 },
            { label: 'Projects', status: data.projects.length > 0 },
            { label: 'Services', status: data.services.length > 0 },
            { label: 'Experience', status: data.experience.length > 0 },
            { label: 'Contact', status: !!data.contact.email },
          ].map((section) => (
            <div key={section.label} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/3">
              <div className={`w-2 h-2 rounded-full ${section.status ? 'bg-neon-green' : 'bg-red-400'}`} />
              <span className="text-sm text-slate-300">{section.label}</span>
              <span className={`ml-auto text-[10px] font-medium ${section.status ? 'text-neon-green' : 'text-red-400'}`}>
                {section.status ? 'Active' : 'Empty'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
