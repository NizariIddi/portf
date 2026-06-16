import { useState, useEffect, useCallback } from 'react';
import {
  fetchPortfolioData,
  PortfolioData,
  saveHero,
  saveAbout,
  saveSkills,
  saveProjects,
  saveExperience,
  saveServices,
  saveContact,
  saveMessages,
  saveTheme,
  HeroData,
  AboutData,
  SkillCategory,
  ProjectItem,
  ExperienceItem,
  ServiceItem,
  ContactData,
  MessageItem,
  ThemeData,
} from '../store/portfolioStore';
import AdminLayout from './AdminLayout';
import DashboardPage from './pages/DashboardPage';
import HeroPage from './pages/HeroPage';
import AboutPage from './pages/AboutPage';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import ExperiencePage from './pages/ExperiencePage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import MessagesPage from './pages/MessagesPage';
import ThemePage from './pages/ThemePage';
import { Loader2 } from 'lucide-react';

interface Props {
  onLogout: () => void;
}

export default function AdminPanel({ onLogout }: Props) {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPortfolioData().then((d) => {
      setData(d);
      setLoading(false);
    });
  }, []);

  const handleSaveHero = useCallback(async (hero: HeroData) => {
    await saveHero(hero);
    setData((prev) => prev ? { ...prev, hero } : prev);
  }, []);

  const handleSaveAbout = useCallback(async (about: AboutData) => {
    await saveAbout(about);
    setData((prev) => prev ? { ...prev, about } : prev);
  }, []);

  const handleSaveSkills = useCallback(async (skills: SkillCategory[]) => {
    await saveSkills(skills);
    setData((prev) => prev ? { ...prev, skills } : prev);
  }, []);

  const handleSaveProjects = useCallback(async (projects: ProjectItem[]) => {
    await saveProjects(projects);
    setData((prev) => prev ? { ...prev, projects } : prev);
  }, []);

  const handleSaveExperience = useCallback(async (experience: ExperienceItem[]) => {
    await saveExperience(experience);
    setData((prev) => prev ? { ...prev, experience } : prev);
  }, []);

  const handleSaveServices = useCallback(async (services: ServiceItem[]) => {
    await saveServices(services);
    setData((prev) => prev ? { ...prev, services } : prev);
  }, []);

  const handleSaveContact = useCallback(async (contact: ContactData) => {
    await saveContact(contact);
    setData((prev) => prev ? { ...prev, contact } : prev);
  }, []);

  const handleSaveMessages = useCallback(async (messages: MessageItem[]) => {
    await saveMessages(messages);
    setData((prev) => prev ? { ...prev, messages } : prev);
  }, []);

  const handleSaveTheme = useCallback(async (theme: ThemeData) => {
    await saveTheme(theme);
    setData((prev) => prev ? { ...prev, theme } : prev);
  }, []);

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-primary-400 animate-spin" />
          <p className="text-slate-400 text-sm">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  const unreadMessages = data.messages.filter((m) => !m.read).length;

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage data={data} onNavigate={setCurrentPage} />;
      case 'hero':
        return <HeroPage data={data.hero} onSave={handleSaveHero} />;
      case 'about':
        return <AboutPage data={data.about} onSave={handleSaveAbout} />;
      case 'skills':
        return <SkillsPage data={data.skills} onSave={handleSaveSkills} />;
      case 'projects':
        return <ProjectsPage data={data.projects} onSave={handleSaveProjects} />;
      case 'experience':
        return <ExperiencePage data={data.experience} onSave={handleSaveExperience} />;
      case 'services':
        return <ServicesPage data={data.services} onSave={handleSaveServices} />;
      case 'contact':
        return <ContactPage data={data.contact} onSave={handleSaveContact} />;
      case 'messages':
        return <MessagesPage data={data.messages} onSave={handleSaveMessages} />;
      case 'theme':
        return <ThemePage data={data.theme} onSave={handleSaveTheme} />;
      default:
        return <DashboardPage data={data} onNavigate={setCurrentPage} />;
    }
  };

  return (
    <AdminLayout
      currentPage={currentPage}
      onNavigate={setCurrentPage}
      onLogout={onLogout}
      unreadMessages={unreadMessages}
    >
      {renderPage()}
    </AdminLayout>
  );
}
