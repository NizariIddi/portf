import { useState, useEffect, useCallback } from 'react';
import { initializeData, fetchPortfolioData, PortfolioData } from './store/portfolioStore';
import { applyTheme } from './utils/applyTheme';
import Navbar from './components/Navbar';
import ParticleField from './components/ParticleField';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminLogin from './admin/AdminLogin';
import AdminPanel from './admin/AdminPanel';
import { Loader2 } from 'lucide-react';

type Route = 'portfolio' | 'admin-login' | 'admin';

function getRoute(): Route {
  const hash = window.location.hash;
  if (hash.startsWith('#/admin')) {
    const isAuthed = sessionStorage.getItem('admin_auth') === 'true';
    return isAuthed ? 'admin' : 'admin-login';
  }
  return 'portfolio';
}

export default function App() {
  const [route, setRoute] = useState<Route>(getRoute());
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<PortfolioData | null>(null);

  // Load data from API
  const loadData = useCallback(async () => {
    const d = await fetchPortfolioData();
    setData(d);
    if (d?.theme) applyTheme(d.theme);
    return d;
  }, []);

  useEffect(() => {
    initializeData().then((d) => {
      setData(d);
      if (d?.theme) applyTheme(d.theme);
    }).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const handleHash = () => {
      const newRoute = getRoute();
      if (newRoute === 'portfolio' && route === 'admin') {
        loadData();
      }
      setRoute(newRoute);
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [route, loadData]);

  // Secret keyboard shortcut: Ctrl+Shift+A opens admin
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        window.location.hash = '#/admin';
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleAdminLogin = () => {
    setRoute('admin');
  };

  const handleAdminLogout = () => {
    sessionStorage.removeItem('admin_auth');
    // Re-fetch fresh data before showing portfolio
    loadData().then(() => {
      window.location.hash = '#home';
      setRoute('portfolio');
    });
  };

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 text-primary-400 animate-spin" />
          <p className="text-slate-400 text-sm">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  if (route === 'admin-login') {
    return <AdminLogin onLogin={handleAdminLogin} />;
  }

  if (route === 'admin') {
    return <AdminPanel onLogout={handleAdminLogout} />;
  }

  return (
    <div className="relative min-h-screen bg-dark-950 text-slate-200 noise-overlay">
      <ParticleField />
      <Navbar />
      <main className="relative z-10">
        <Hero data={data.hero} />
        <About data={data.about} />
        <Skills data={data.skills} />
        <Services data={data.services} />
        <Projects data={data.projects} />
        <Experience data={data.experience} />
        <Contact data={data.contact} />
      </main>
      <Footer />
    </div>
  );
}
