import { useState, useEffect } from 'react';
import { initializeData } from './store/portfolioStore';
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

  useEffect(() => {
    // Initialize data from API and apply theme
    initializeData().then((data) => {
      if (data?.theme) {
        applyTheme(data.theme);
      }
    }).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const handleHash = () => setRoute(getRoute());
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleAdminLogin = () => {
    setRoute('admin');
  };

  const handleAdminLogout = () => {
    sessionStorage.removeItem('admin_auth');
    window.location.hash = '#home';
    setRoute('portfolio');
  };

  if (loading) {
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
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
