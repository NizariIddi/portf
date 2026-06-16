// Centralized portfolio data store using API calls to SQLite backend

const API_BASE = '/api';

export interface HeroData {
  greeting: string;
  headline: string;
  highlightText: string;
  roles: string[];
  description: string;
  available: boolean;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  resumeUrl: string;
}

export interface AboutData {
  profileImage: string;
  heading: string;
  headingHighlight: string;
  paragraphs: string[];
  stats: { value: string; label: string }[];
}

export interface SkillItem {
  name: string;
  level: number;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: string;
  color: string;
  bgColor: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: string[];
  link: string;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  type: 'work' | 'education' | 'achievement';
  title: string;
  organization: string;
  period: string;
  description: string;
  skills: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
  gradient: string;
  bgGradient: string;
}

export interface ContactData {
  email: string;
  phone: string;
  location: string;
  socialLinks: { platform: string; url: string }[];
}

export interface MessageItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  read: boolean;
}

export interface ThemeData {
  preset: string;
  primaryHue: number;
  accentHue: number;
  neonHue: number;
  bgDark: string;
  bgSurface: string;
  textGradientFrom: string;
  textGradientVia: string;
  textGradientTo: string;
  scrollbarFrom: string;
  scrollbarTo: string;
  selectionColor: string;
  glowColor: string;
  particleColors: string[];
}

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  skills: SkillCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  services: ServiceItem[];
  contact: ContactData;
  messages: MessageItem[];
  theme: ThemeData;
}

const generateId = () => Math.random().toString(36).substring(2, 10);

// Default data for fallback if API fails
const defaultData: PortfolioData = {
  hero: {
    greeting: 'Available for opportunities',
    headline: 'I Build',
    highlightText: 'Digital Experiences',
    roles: ['Full-Stack Web Developer', 'Machine Learning Engineer', 'Data Science Enthusiast', 'Mobile App Developer', 'Problem Solver'],
    description: 'Crafting elegant solutions at the intersection of web development, machine learning, and mobile applications.',
    available: true,
    githubUrl: '#',
    linkedinUrl: '#',
    email: 'hello@devfolio.com',
    resumeUrl: '#',
  },
  about: {
    profileImage: '/images/profile.jpg',
    heading: 'Building the Future,',
    headingHighlight: 'One Line at a Time',
    paragraphs: ["I'm a versatile software developer..."],
    stats: [{ value: '50+', label: 'Projects' }],
  },
  skills: [],
  projects: [],
  experience: [],
  services: [],
  contact: {
    email: 'hello@devfolio.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    socialLinks: [],
  },
  messages: [],
  theme: {
    preset: 'indigo',
    primaryHue: 239,
    accentHue: 199,
    neonHue: 187,
    bgDark: '#030712',
    bgSurface: '#0a0f1e',
    textGradientFrom: '#6366f1',
    textGradientVia: '#0ea5e9',
    textGradientTo: '#22d3ee',
    scrollbarFrom: '#6366f1',
    scrollbarTo: '#0ea5e9',
    selectionColor: 'rgba(99, 102, 241, 0.4)',
    glowColor: 'rgba(99, 102, 241, 0.15)',
    particleColors: ['#6366f1', '#0ea5e9', '#22d3ee', '#a78bfa', '#f472b6'],
  },
};

// Cache for portfolio data
let dataCache: PortfolioData | null = null;

// Fetch all portfolio data
export async function fetchPortfolioData(): Promise<PortfolioData> {
  try {
    const res = await fetch(`${API_BASE}/portfolio`);
    if (!res.ok) throw new Error('Failed to fetch');
    const data = await res.json();
    dataCache = data;
    return data;
  } catch (err) {
    console.error('Error fetching portfolio data:', err);
    return dataCache || defaultData;
  }
}

// Synchronous getter using cache (for components that need immediate data)
export function getPortfolioData(): PortfolioData {
  return dataCache || defaultData;
}

// Initialize data on load
export async function initializeData(): Promise<PortfolioData> {
  return fetchPortfolioData();
}

// Save hero data
export async function saveHero(data: HeroData): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/hero`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok && dataCache) {
      dataCache.hero = data;
    }
    return res.ok;
  } catch (err) {
    console.error('Error saving hero:', err);
    return false;
  }
}

// Save about data
export async function saveAbout(data: AboutData): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/about`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok && dataCache) {
      dataCache.about = data;
    }
    return res.ok;
  } catch (err) {
    console.error('Error saving about:', err);
    return false;
  }
}

// Save skills data
export async function saveSkills(data: SkillCategory[]): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/skills`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok && dataCache) {
      dataCache.skills = data;
    }
    return res.ok;
  } catch (err) {
    console.error('Error saving skills:', err);
    return false;
  }
}

// Save projects data
export async function saveProjects(data: ProjectItem[]): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/projects`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok && dataCache) {
      dataCache.projects = data;
    }
    return res.ok;
  } catch (err) {
    console.error('Error saving projects:', err);
    return false;
  }
}

// Save experience data
export async function saveExperience(data: ExperienceItem[]): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/experience`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok && dataCache) {
      dataCache.experience = data;
    }
    return res.ok;
  } catch (err) {
    console.error('Error saving experience:', err);
    return false;
  }
}

// Save services data
export async function saveServices(data: ServiceItem[]): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/services`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok && dataCache) {
      dataCache.services = data;
    }
    return res.ok;
  } catch (err) {
    console.error('Error saving services:', err);
    return false;
  }
}

// Save contact data
export async function saveContact(data: ContactData): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok && dataCache) {
      dataCache.contact = data;
    }
    return res.ok;
  } catch (err) {
    console.error('Error saving contact:', err);
    return false;
  }
}

// Save theme data
export async function saveTheme(data: ThemeData): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/theme`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok && dataCache) {
      dataCache.theme = data;
    }
    return res.ok;
  } catch (err) {
    console.error('Error saving theme:', err);
    return false;
  }
}

// Save messages (bulk update for read status)
export async function saveMessages(data: MessageItem[]): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/messages`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok && dataCache) {
      dataCache.messages = data;
    }
    return res.ok;
  } catch (err) {
    console.error('Error saving messages:', err);
    return false;
  }
}

// Add a new message (from contact form)
export async function addMessage(msg: { name: string; email: string; subject: string; message: string }): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(msg),
    });
    if (res.ok) {
      // Refresh messages cache
      const data = await res.json();
      if (dataCache) {
        dataCache.messages.unshift({
          id: data.id,
          ...msg,
          date: new Date().toISOString(),
          read: false,
        });
      }
    }
    return res.ok;
  } catch (err) {
    console.error('Error adding message:', err);
    return false;
  }
}

// Auth functions
export async function login(password: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (data.success) {
      sessionStorage.setItem('admin_auth', 'true');
    }
    return data.success;
  } catch (err) {
    console.error('Error logging in:', err);
    return false;
  }
}

export async function changePassword(currentPassword: string, newPassword: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/auth/change-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    return res.ok;
  } catch (err) {
    console.error('Error changing password:', err);
    return false;
  }
}

export { defaultData, generateId };
