import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LiveStatsBar } from './components/LiveStatsBar';
import { AIAssistantModal } from './components/AIAssistantModal';
import { t } from './lib/translations';

// Sector Components
import { GovernmentServicesView } from './components/GovernmentServicesView';
import { EducationView } from './components/EducationView';
import { JobsCareersView } from './components/JobsCareersView';
import { AgricultureView } from './components/AgricultureView';
import { HealthcareView } from './components/HealthcareView';
import { FinanceView } from './components/FinanceView';
import { CyberSecurityView } from './components/CyberSecurityView';
import { StartupBusinessView } from './components/StartupBusinessView';
import { SmartIndiaDashboardView } from './components/SmartIndiaDashboardView';
import { CommunityView } from './components/CommunityView';
import { TransportTourismView } from './components/TransportTourismView';
import { PublicIssuesView } from './components/PublicIssuesView';
import { DeveloperPlatformView } from './components/DeveloperPlatformView';
import { UserDashboardView } from './components/UserDashboardView';
import { RoadmapView } from './components/RoadmapView';

import { 
  Building2, 
  GraduationCap, 
  Briefcase, 
  Wheat, 
  Stethoscope, 
  IndianRupee, 
  ShieldAlert, 
  Rocket, 
  Activity, 
  Users, 
  Navigation, 
  AlertTriangle, 
  Code, 
  Sparkles, 
  ArrowRight,
  Bot,
  Heart,
  Globe,
  ChevronRight,
  Bookmark,
  ArrowLeft
} from 'lucide-react';

import { ActiveView, UserProfile, SavedItem } from './types';

export function App() {
  const [currentView, setCurrentView] = useState<ActiveView>('home');
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState<string | undefined>(undefined);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // User State
  const [user, setUser] = useState<UserProfile>({
    name: 'Rajesh Sharma',
    email: 'rajesh.sharma@bharat.ai.gov.in',
    phone: '+91 98765 43210',
    state: 'Delhi NCR',
    verified: true,
    preferredLanguage: 'English',
  });

  // Handle document level theme class switching
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
  }, [theme]);

  const [savedItems, setSavedItems] = useState<SavedItem[]>([
    {
      id: 'saved-1',
      title: 'PM-KISAN Samman Nidhi',
      category: 'Agriculture & Welfare',
      type: 'Scheme',
      savedAt: '2026-07-20',
    },
    {
      id: 'saved-2',
      title: 'AI Full Stack Lead at NIC Cloud Services',
      category: 'Jobs',
      type: 'Job',
      savedAt: '2026-07-21',
    },
  ]);

  const handleSaveItem = (title: string, category: string, type: 'Scheme' | 'Job' | 'Service') => {
    const newItem: SavedItem = {
      id: 'saved-' + Date.now().toString(),
      title,
      category,
      type,
      savedAt: new Date().toISOString().split('T')[0],
    };
    setSavedItems((prev) => [newItem, ...prev]);
  };

  const handleRemoveSavedItem = (id: string) => {
    setSavedItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleLanguageChange = (lang: string) => {
    setUser((prev) => ({ ...prev, preferredLanguage: lang }));
  };

  const handleOpenAiAssistant = (prompt?: string) => {
    setAiInitialPrompt(prompt);
    setIsAiModalOpen(true);
  };

  const lang = user.preferredLanguage || 'English';

  // Sector Cards Data for Home Overview with translations
  const SECTOR_CARDS = [
    {
      view: 'government' as ActiveView,
      title: t('sectorGovtTitle', lang),
      desc: t('sectorGovtDesc', lang),
      icon: Building2,
      color: 'from-orange-500/20 to-amber-500/20 border-orange-500/30 text-orange-400',
    },
    {
      view: 'education' as ActiveView,
      title: t('sectorEduTitle', lang),
      desc: t('sectorEduDesc', lang),
      icon: GraduationCap,
      color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400',
    },
    {
      view: 'jobs' as ActiveView,
      title: t('sectorJobsTitle', lang),
      desc: t('sectorJobsDesc', lang),
      icon: Briefcase,
      color: 'from-amber-500/20 to-yellow-500/20 border-amber-500/30 text-amber-400',
    },
    {
      view: 'agriculture' as ActiveView,
      title: t('sectorAgriTitle', lang),
      desc: t('sectorAgriDesc', lang),
      icon: Wheat,
      color: 'from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-400',
    },
    {
      view: 'healthcare' as ActiveView,
      title: t('sectorHealthTitle', lang),
      desc: t('sectorHealthDesc', lang),
      icon: Stethoscope,
      color: 'from-rose-500/20 to-red-500/20 border-rose-500/30 text-rose-400',
    },
    {
      view: 'finance' as ActiveView,
      title: t('sectorFinanceTitle', lang),
      desc: t('sectorFinanceDesc', lang),
      icon: IndianRupee,
      color: 'from-teal-500/20 to-cyan-500/20 border-teal-500/30 text-teal-400',
    },
    {
      view: 'cybersecurity' as ActiveView,
      title: t('sectorCyberTitle', lang),
      desc: t('sectorCyberDesc', lang),
      icon: ShieldAlert,
      color: 'from-rose-500/20 to-pink-500/20 border-rose-500/30 text-rose-400',
    },
    {
      view: 'startup' as ActiveView,
      title: t('sectorStartupTitle', lang),
      desc: t('sectorStartupDesc', lang),
      icon: Rocket,
      color: 'from-indigo-500/20 to-purple-500/20 border-indigo-500/30 text-indigo-400',
    },
    {
      view: 'smartcity' as ActiveView,
      title: t('sectorSmartCityTitle', lang),
      desc: t('sectorSmartCityDesc', lang),
      icon: Activity,
      color: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-400',
    },
    {
      view: 'community' as ActiveView,
      title: t('sectorCommunityTitle', lang),
      desc: t('sectorCommunityDesc', lang),
      icon: Users,
      color: 'from-purple-500/20 to-indigo-500/20 border-purple-500/30 text-purple-400',
    },
    {
      view: 'transport' as ActiveView,
      title: t('sectorTransportTitle', lang),
      desc: t('sectorTransportDesc', lang),
      icon: Navigation,
      color: 'from-blue-500/20 to-indigo-500/20 border-blue-500/30 text-blue-400',
    },
    {
      view: 'issues' as ActiveView,
      title: t('sectorCivicTitle', lang),
      desc: t('sectorCivicDesc', lang),
      icon: AlertTriangle,
      color: 'from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400',
    },
  ];

  return (
    <div className={`min-h-screen ${theme === 'light' ? 'bg-slate-50 text-slate-900 light' : 'bg-slate-950 text-slate-100 dark'} flex flex-col font-sans selection:bg-orange-500/30 selection:text-orange-200`}>

      
      {/* Background Decorative Mesh */}
      <div className="fixed inset-0 bg-hero-pattern opacity-60 pointer-events-none z-0" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-orange-500/10 via-amber-500/5 to-transparent blur-[120px] pointer-events-none z-0" />

      {/* Main Navbar */}
      <Navbar
        activeSector={currentView}
        setActiveSector={setCurrentView}
        openAiAssistant={handleOpenAiAssistant}
        darkMode={theme === 'dark'}
        setDarkMode={(isDark) => setTheme(isDark ? 'dark' : 'light')}
        selectedLanguage={user.preferredLanguage || 'English'}
        setSelectedLanguage={handleLanguageChange}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 z-10 space-y-8">
        
        {/* Sticky Navigation Back Bar when viewing a specific feature/sector */}
        {currentView !== 'home' && (
          <div className="sticky top-20 z-30 flex items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-slate-900/95 backdrop-blur-md border border-orange-500/40 shadow-2xl shadow-slate-950/80 mb-6">
            <button
              onClick={() => setCurrentView('home')}
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-orange-500/25 transition-all transform hover:-translate-x-0.5 cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-4 h-4 stroke-[3]" />
              <span>{t('backToHome', user.preferredLanguage || 'English')}</span>
            </button>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <button 
                onClick={() => setCurrentView('home')} 
                className="hover:text-orange-400 transition-colors cursor-pointer flex items-center gap-1 text-slate-400"
              >
                <span>🏠</span> Home
              </button>
              <span className="text-slate-600">/</span>
              <span className="text-orange-400 font-bold capitalize bg-orange-500/10 px-2.5 py-1 rounded-lg border border-orange-500/30">
                {currentView}
              </span>
            </div>
          </div>
        )}

        {/* Dynamic View Router */}
        {currentView === 'home' && (
          <div className="space-y-12">
            
            {/* Hero Section */}
            <HeroSection
              onExplore={() => {
                const el = document.getElementById('sector-cards-grid');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  setCurrentView('government');
                }
              }}
              onTalkToAi={() => handleOpenAiAssistant()}
              setActiveSector={setCurrentView}
            />

            {/* Real-time National Metric Bar */}
            <LiveStatsBar />

            {/* AI Assistant Quick Callout Banner */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-orange-500/30 bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-emerald-500/10 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
              <div className="space-y-2 max-w-xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  VOICE & TEXT MULTILINGUAL AI ASSISTANT
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-100 font-heading">
                  Have a question in Hindi, Tamil, Bengali, or English?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  Ask Bharat AI Connect about government schemes, crop remedies, scam checks, or resume creation in 22 official Indian languages.
                </p>
              </div>

              <button
                onClick={() => setIsAiModalOpen(true)}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-orange-500/20 hover:scale-105 transition-transform shrink-0"
              >
                <Bot className="w-5 h-5" />
                <span>Ask Bharat AI Now</span>
              </button>
            </div>

            {/* Sector Ecosystem Grid */}
            <div id="sector-cards-grid" className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-100 font-heading">
                    Sovereign Digital Sector Portals
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Direct access to specialized AI engines and real-time public services across India
                  </p>
                </div>
                <button
                  onClick={() => setCurrentView('roadmap')}
                  className="text-xs font-bold text-orange-400 hover:underline flex items-center gap-1"
                >
                  View National Vision Roadmap <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SECTOR_CARDS.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.view}
                      onClick={() => setCurrentView(card.view)}
                      className="glass-card p-6 rounded-3xl border border-slate-800 hover:border-orange-500/40 cursor-pointer group transition-all space-y-4 hover:-translate-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.color} border flex items-center justify-center font-bold`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-orange-400 group-hover:translate-x-1 transition-all" />
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-slate-100 group-hover:text-orange-300 transition-colors">
                          {card.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* View Switching */}
        {currentView === 'government' && <GovernmentServicesView onSaveItem={handleSaveItem} />}
        {currentView === 'education' && <EducationView />}
        {currentView === 'jobs' && <JobsCareersView onSaveItem={handleSaveItem} />}
        {currentView === 'agriculture' && <AgricultureView />}
        {currentView === 'healthcare' && <HealthcareView />}
        {currentView === 'finance' && <FinanceView />}
        {currentView === 'cybersecurity' && <CyberSecurityView />}
        {currentView === 'startup' && <StartupBusinessView />}
        {currentView === 'smartcity' && <SmartIndiaDashboardView />}
        {currentView === 'community' && <CommunityView />}
        {currentView === 'transport' && <TransportTourismView />}
        {currentView === 'issues' && <PublicIssuesView />}
        {currentView === 'developer' && <DeveloperPlatformView />}
        {currentView === 'dashboard' && (
          <UserDashboardView
            user={user}
            savedItems={savedItems}
            onRemoveSavedItem={handleRemoveSavedItem}
            onLanguageChange={handleLanguageChange}
          />
        )}
        {currentView === 'roadmap' && <RoadmapView />}

      </main>

      {/* Global AI Assistant Floating Action Button */}
      <button
        onClick={() => setIsAiModalOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500 text-slate-950 font-black shadow-2xl shadow-orange-500/40 hover:scale-110 active:scale-95 transition-all flex items-center gap-2 group"
        title="Open Bharat AI Assistant"
      >
        <Bot className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 text-xs font-bold whitespace-nowrap">
          Bharat AI Assistant
        </span>
      </button>

      {/* AI Assistant Modal */}
      <AIAssistantModal
        isOpen={isAiModalOpen}
        onClose={() => {
          setIsAiModalOpen(false);
          setAiInitialPrompt(undefined);
        }}
        initialPrompt={aiInitialPrompt}
        selectedLanguage={user.preferredLanguage || 'English'}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 backdrop-blur-md py-10 px-4 sm:px-6 lg:px-8 mt-16 z-10 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500 flex items-center justify-center font-bold text-slate-950 text-xs">
                🇮🇳
              </div>
              <span className="font-extrabold text-slate-200 tracking-wider">BHARAT AI CONNECT</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              India's unified national digital public infrastructure platform empowering citizens through sovereign AI intelligence.
            </p>
            <p className="text-[11px] text-orange-400 font-medium">
              "One Nation. One AI. Infinite Possibilities."
            </p>
          </div>

          <div>
            <h4 className="text-slate-200 font-bold mb-3">Core Sectors</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => setCurrentView('government')} className="hover:text-orange-400">Government Welfare Schemes</button></li>
              <li><button onClick={() => setCurrentView('education')} className="hover:text-orange-400">Education & Skill India</button></li>
              <li><button onClick={() => setCurrentView('jobs')} className="hover:text-orange-400">Jobs & AI Career Resume Builder</button></li>
              <li><button onClick={() => setCurrentView('agriculture')} className="hover:text-orange-400">Agri-Tech & Mandi Bhav</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-200 font-bold mb-3">National Safety & Dev</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => setCurrentView('cybersecurity')} className="hover:text-orange-400">Cyber Scam & Phishing Checker</button></li>
              <li><button onClick={() => setCurrentView('healthcare')} className="hover:text-orange-400">Hospital ICU Bed Locator</button></li>
              <li><button onClick={() => setCurrentView('developer')} className="hover:text-orange-400">Open REST APIs & Developer SDKs</button></li>
              <li><button onClick={() => setCurrentView('roadmap')} className="hover:text-orange-400">Strategic Vision 2026-2030</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-200 font-bold mb-3">Emergency Helplines</h4>
            <ul className="space-y-1.5 text-slate-400 font-mono text-[11px]">
              <li>National Emergency: <strong className="text-slate-200">112</strong></li>
              <li>Cyber Crime Fraud: <strong className="text-rose-400">1930</strong></li>
              <li>Ambulance Service: <strong className="text-slate-200">108</strong></li>
              <li>Ayushman Bharat: <strong className="text-slate-200">14555</strong></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <div>© 2026 Bharat AI Connect. Designed for Sovereign Digital Public Infrastructure.</div>
          <div className="flex items-center gap-4 text-slate-400">
            <a href="https://india.gov.in" target="_blank" rel="noreferrer" className="hover:text-orange-400">India.gov.in</a>
            <a href="https://mygov.in" target="_blank" rel="noreferrer" className="hover:text-orange-400">MyGov.in</a>
            <a href="https://digitalindia.gov.in" target="_blank" rel="noreferrer" className="hover:text-orange-400">Digital India</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
