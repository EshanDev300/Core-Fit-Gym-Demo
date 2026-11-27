import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Dumbbell,
  Flame,
  LogIn,
  LogOut,
  MapPin,
  Menu,
  Phone,
  Shield,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';

import Preloader from './components/Preloader';
import ScrollReveal from './components/ScrollReveal';
import ClickSpark from './components/reactbits/ClickSpark';
import TargetCursor from './components/reactbits/TargetCursor';
import InteractiveParticlesBg from './components/reactbits/InteractiveParticlesBg';
import BlurText from './components/reactbits/BlurText';
import RotatingText from './components/reactbits/RotatingText';
import ShinyText from './components/reactbits/ShinyText';
import DecryptedText from './components/reactbits/DecryptedText';
import SpotlightCard from './components/reactbits/SpotlightCard';
import TiltedCard from './components/reactbits/TiltedCard';
import Magnet from './components/reactbits/Magnet';
import CountUp from './components/reactbits/CountUp';
import ScrollVelocity from './components/reactbits/ScrollVelocity';
import FlowingMenu from './components/reactbits/FlowingMenu';

import Hero3DScene from './components/Hero3DScene';
import FacilitySlider from './components/FacilitySlider';
import FitnessCalculator from './components/FitnessCalculator';
import GymAIAgent, { FloatingAIButton } from './components/GymAIAgent';
import AIVideoExplainer from './components/AIVideoExplainer';
import AuthModal from './components/AuthModal';
import AdminPanel from './components/AdminPanel';
import TrialModal from './components/TrialModal';

import {
  FACILITY_SLIDES,
  FAQ_ITEMS,
  FLOWING_ZONES,
  GYM_INFO,
  HERO_STATS,
  INITIAL_ADMIN_MEMBERS,
  INITIAL_TRIALS,
  PRICING_PLANS,
  PROGRAMS,
  SCHEDULE,
  TRAINERS,
  TRANSFORMATIONS,
  ZONES,
} from './data/gymData';

const NAV_LINKS = [
  { label: 'Wings', id: 'wings' },
  { label: 'Facilities', id: 'facilities' },
  { label: 'Programs', id: 'programs' },
  { label: 'AI Coach', id: 'ai-coach' },
  { label: 'Schedule', id: 'schedule' },
  { label: 'Plans', id: 'pricing' },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeWing, setActiveWing] = useState('gents');
  const [scheduleFilter, setScheduleFilter] = useState('All');
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  // Modals
  const [trialModal, setTrialModal] = useState({ open: false, interest: '3-Day Free Pass' });
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login' });
  const [adminOpen, setAdminOpen] = useState(false);
  const [floatingAiOpen, setFloatingAiOpen] = useState(false);

  // LocalStorage-backed Auth, Members & Trials
  const [members, setMembers] = useState(() => {
    try {
      const saved = localStorage.getItem('corefit_members');
      return saved ? JSON.parse(saved) : INITIAL_ADMIN_MEMBERS;
    } catch {
      return INITIAL_ADMIN_MEMBERS;
    }
  });

  const [trials, setTrials] = useState(() => {
    try {
      const saved = localStorage.getItem('corefit_trials');
      return saved ? JSON.parse(saved) : INITIAL_TRIALS;
    } catch {
      return INITIAL_TRIALS;
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('corefit_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('corefit_members', JSON.stringify(members));
    } catch {
      // ignore storage quota errors
    }
  }, [members]);

  useEffect(() => {
    try {
      localStorage.setItem('corefit_trials', JSON.stringify(trials));
    } catch {
      // ignore
    }
  }, [trials]);

  useEffect(() => {
    try {
      if (currentUser) localStorage.setItem('corefit_user', JSON.stringify(currentUser));
      else localStorage.removeItem('corefit_user');
    } catch {
      // ignore
    }
  }, [currentUser]);

  const openTrial = (interest = '3-Day Free Pass') => {
    setTrialModal({ open: true, interest });
  };

  // Reliable mobile & desktop smooth scroll helper
  const navigateToSection = (sectionId) => {
    setMobileMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
  };

  const filteredSchedule =
    scheduleFilter === 'All'
      ? SCHEDULE
      : SCHEDULE.filter((item) => item.wing === scheduleFilter);

  const currentZone = ZONES[activeWing];

  return (
    <div className="relative min-h-screen bg-[#050507] text-white">
      {/* Immersive CoreFit Preloader */}
      <Preloader />

      {/* ReactBits Custom HUD Cursor & ClickSpark Animation */}
      <TargetCursor />
      <ClickSpark />

      {/* Interactive Particle Constellation Background (pointer-events-none for crisp UX) */}
      <InteractiveParticlesBg />

      {/* Ambient Enlightened Page Glow Blooms */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-[-10%] top-[18%] z-0 h-[420px] w-[420px] rounded-full bg-[#f97316]/12 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-[-8%] top-[58%] z-0 h-[460px] w-[460px] rounded-full bg-[#fb923c]/10 blur-[160px]"
      />

      {/* SHINY ROUNDED FLOATING GLASSMORPHIC NAVBAR */}
      <header className="sticky top-3 z-50 px-3 sm:px-6">
        <div className="relative mx-auto flex max-w-7xl items-center justify-between overflow-hidden rounded-full border border-[#f97316]/35 bg-gradient-to-r from-[#0a0b10]/90 via-[#141620]/90 to-[#0a0b10]/90 px-4 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.7),0_0_25px_rgba(249,115,22,0.18)] backdrop-blur-xl sm:px-6">
          {/* Animated Shiny Sheen Sweep */}
          <div
            aria-hidden="true"
            className="animate-nav-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />
          {/* Top Rim Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#f97316]/80 to-transparent"
          />
          <button
            type="button"
            onClick={() => navigateToSection('top')}
            className="cursor-target flex items-center gap-2.5 text-left"
          >
            <img
              src="/corefit-logo.png"
              alt="Core Fit Logo"
              className="h-9 w-auto rounded-full object-contain sm:h-10"
            />
            <div>
              <span className="font-display block text-lg leading-none tracking-wider text-white sm:text-xl">
                CORE <span className="text-[#f97316]">FIT</span>
              </span>
              <span className="font-mono hidden text-[9px] uppercase tracking-widest text-zinc-400 sm:block">
                Gents &amp; Ladies
              </span>
            </div>
          </button>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-5 lg:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => navigateToSection(link.id)}
                className="cursor-target text-xs font-semibold uppercase tracking-wider text-zinc-300 transition hover:text-[#f97316]"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Auth & CTA */}
          <div className="flex items-center gap-2">
            {currentUser ? (
              <div className="hidden items-center gap-2 sm:flex">
                {currentUser.role === 'admin' && (
                  <button
                    type="button"
                    onClick={() => setAdminOpen(true)}
                    className="cursor-target inline-flex items-center gap-1.5 rounded-full border border-[#f97316]/50 bg-[#f97316]/15 px-3.5 py-1.5 text-xs font-bold text-[#f97316] hover:bg-[#f97316] hover:text-black"
                  >
                    <Shield className="h-3.5 w-3.5" />
                    Admin
                  </button>
                )}
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200">
                  {currentUser.name.split(' ')[0]}
                </span>
                <button
                  type="button"
                  onClick={() => setCurrentUser(null)}
                  title="Logout"
                  className="cursor-target rounded-full border border-white/10 p-2 text-zinc-400 hover:text-white"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModal({ open: true, mode: 'login' })}
                className="cursor-target hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-zinc-200 transition hover:border-[#f97316] hover:text-[#f97316] sm:inline-flex"
              >
                <LogIn className="h-3.5 w-3.5" />
                Login / Register
              </button>
            )}

            <Magnet padding={20} magnetStrength={4}>
              <button
                type="button"
                onClick={() => openTrial('3-Day Free Trial Pass')}
                className="cursor-target hidden rounded-full bg-[#f97316] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black shadow-[0_0_24px_rgba(249,115,22,0.35)] transition hover:bg-[#fb923c] md:inline-flex md:items-center md:gap-1.5"
              >
                <Zap className="h-3.5 w-3.5" />
                Free Trial
              </button>
            </Magnet>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="cursor-target rounded-full border border-white/15 p-2 text-zinc-200 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Drawer — Explicit section navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-3xl border border-white/15 bg-[#090a0f]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <div className="grid grid-cols-2 gap-2">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => navigateToSection(link.id)}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-zinc-200 active:bg-[#f97316] active:text-black"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => navigateToSection('calculator')}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-zinc-200"
                >
                  BMI &amp; Macros
                </button>
                <button
                  type="button"
                  onClick={() => navigateToSection('coaches')}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-zinc-200"
                >
                  Coaches
                </button>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                {currentUser ? (
                  <>
                    {currentUser.role === 'admin' && (
                      <button
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setAdminOpen(true);
                        }}
                        className="rounded-2xl border border-[#f97316]/50 bg-[#f97316]/15 py-3 text-xs font-bold uppercase text-[#f97316]"
                      >
                        Admin Panel
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentUser(null);
                        setMobileMenuOpen(false);
                      }}
                      className="rounded-2xl border border-white/15 bg-white/5 py-3 text-xs font-bold uppercase text-zinc-300"
                    >
                      Logout ({currentUser.name.split(' ')[0]})
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAuthModal({ open: true, mode: 'login' });
                    }}
                    className="rounded-2xl border border-white/15 bg-white/5 py-3 text-xs font-bold uppercase text-white"
                  >
                    Login / Register
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openTrial('3-Day Free Trial Pass');
                  }}
                  className="rounded-2xl bg-[#f97316] py-3 text-xs font-extrabold uppercase tracking-wider text-black"
                >
                  Free Trial
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION WITH INTERACTIVE 3D BARBELL + FACILITY SLIDER */}
      <main>
      <section
        id="top"
        className="relative z-10 flex min-h-[86vh] items-center overflow-hidden pt-6 pb-12 sm:min-h-[90vh] sm:pt-10 sm:pb-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f97316]/15 blur-[130px]"
        />

        {/* Interactive 3D Barbell & Energy Core */}
        <Hero3DScene />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#f97316]/35 bg-black/75 px-4 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#f97316]" />
                <ShinyText
                  text="KARACHI'S GENTS & LADIES FITNESS ARENA"
                  className="font-mono text-[10px] font-semibold tracking-widest sm:text-[11px]"
                />
              </div>

              <h1 className="font-display text-5xl leading-[0.95] tracking-wide text-white sm:text-7xl lg:text-8xl">
                <BlurText text="UNLEASH YOUR" delay={55} />
                <br />
                <span className="text-[#f97316]">
                  <RotatingText
                    texts={['STRENGTH', 'POWER', 'ENDURANCE', 'TRANSFORMATION']}
                    rotationInterval={2200}
                  />
                </span>{' '}
                <BlurText text="AT CORE FIT" delay={65} />
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-lg">
                Separate, purpose-built training shifts for{' '}
                <span className="font-semibold text-white">Gents &amp; Ladies</span>—featuring
                Olympic strength floors, metabolic HIIT, multilingual AI diet coaching, and
                certified male &amp; female trainers in Malir / Saudabad, Karachi.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
                <Magnet padding={24} magnetStrength={3.5}>
                  <button
                    type="button"
                    onClick={() => openTrial('3-Day Free Trial Pass')}
                    className="cursor-target inline-flex items-center gap-2 rounded-full bg-[#f97316] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-black shadow-[0_0_35px_rgba(249,115,22,0.45)] transition hover:bg-[#fb923c] sm:px-7 sm:py-4 sm:text-sm"
                  >
                    Claim 3-Day Free Pass
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </Magnet>

                <button
                  type="button"
                  onClick={() => navigateToSection('ai-coach')}
                  className="cursor-target inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition hover:border-[#f97316] hover:text-[#f97316] sm:px-6 sm:py-4 sm:text-sm"
                >
                  <Bot className="h-4 w-4 text-[#f97316]" />
                  Ask AI Diet Coach
                </button>
              </div>
            </div>

            {/* Hero Right Side: Interactive Facility Image Slider (Replaces static logo box) */}
            <div className="lg:col-span-5">
              <FacilitySlider
                slides={FACILITY_SLIDES}
                heightClass="h-72 sm:h-88"
                compact
              />
              <div className="mt-3 flex items-center justify-between rounded-2xl border border-white/10 bg-black/65 px-4 py-2.5 text-xs backdrop-blur-md">
                <span className="text-zinc-400">
                  <strong className="text-white">Gents:</strong> 6AM–11AM • 5PM–12AM
                </span>
                <span className="font-semibold text-[#f97316]">Ladies: 11AM–5PM</span>
              </div>
            </div>
          </div>

          {/* Animated CountUp Metrics */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-4 sm:gap-4">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-black/65 p-4 backdrop-blur-md sm:p-5"
              >
                <p className="font-display text-3xl tracking-wide text-white sm:text-5xl">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400 sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REACTBITS SCROLL VELOCITY TICKER */}
      <ScrollVelocity />

      {/* GENTS & LADIES DEDICATED ZONES */}
      <ScrollReveal>
        <section id="wings" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#f97316]">
              Built For Everyone
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-wide text-white sm:text-6xl">
              <DecryptedText text="DEDICATED GENTS & LADIES WINGS" />
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-white/10 bg-[#0d0e13] p-1.5">
            {[
              { id: 'gents', label: 'Gents Wing' },
              { id: 'ladies', label: 'Ladies Exclusive' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveWing(tab.id)}
                className={`cursor-target rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                  activeWing === tab.id
                    ? 'bg-[#f97316] text-black shadow-[0_0_20px_rgba(249,115,22,0.35)]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeWing}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28 }}
          >
            <SpotlightCard className="p-6 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="space-y-5 lg:col-span-7">
                  <span className="inline-block rounded-full border border-[#f97316]/35 bg-[#f97316]/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#f97316]">
                    {currentZone.badge}
                  </span>
                  <h3 className="font-display text-3xl tracking-wide text-white sm:text-5xl">
                    {currentZone.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {currentZone.description}
                  </p>
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                    <Clock className="h-4 w-4 text-[#f97316]" />
                    <span>{currentZone.timing}</span>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                  {currentZone.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/50 p-4"
                    >
                      <ShieldCheck className="h-5 w-5 shrink-0 text-[#f97316]" />
                      <span className="text-sm font-medium text-zinc-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </AnimatePresence>
      </section>
      </ScrollReveal>

      {/* FACILITY SLIDER & REACTBITS FLOWING MENU */}
      <ScrollReveal>
      <section id="facilities" className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#f97316]">
            Inside CoreFit Karachi
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-white sm:text-6xl">
            EXPLORE OUR <span className="text-[#f97316]">ARENA &amp; ZONES</span>
          </h2>
        </div>

        <FlowingMenu
          items={FLOWING_ZONES}
          onSelect={(zone) => openTrial(`Tour: ${zone.title}`)}
        />
      </section>
      </ScrollReveal>

      {/* TRAINING PROGRAMS GRID */}
      <ScrollReveal>
      <section id="programs" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#f97316]">
            Training Disciplines
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-white sm:text-6xl">
            PROGRAMS DESIGNED FOR <span className="text-[#f97316]">RESULTS</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((prog, idx) => (
            <SpotlightCard
              key={prog.id}
              onClick={() => setSelectedProgram(prog)}
              className="cursor-target group cursor-pointer overflow-hidden p-0"
            >
              {/* Unique Image Header + HUD Overlay */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d11] via-[#0c0d11]/40 to-transparent" />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full border border-[#f97316]/45 bg-black/75 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f97316] backdrop-blur-md">
                    {prog.tag}
                  </span>
                </div>
                <span className="absolute right-4 top-4 rounded-lg bg-black/70 px-2.5 py-1 font-mono text-[10px] font-bold text-white backdrop-blur-md">
                  0{idx + 1} • {prog.duration}
                </span>
                {/* Bottom-left diagonal orange accent */}
                <div className="absolute bottom-0 left-0 h-1 w-20 bg-[#f97316] transition-all duration-300 group-hover:w-full" />
              </div>

              <div className="p-6">
                <h3 className="font-display text-2xl tracking-wide text-white transition group-hover:text-[#f97316]">
                  {prog.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{prog.summary}</p>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="flex items-center gap-1.5 font-mono text-zinc-300">
                    <Flame className="h-3.5 w-3.5 text-[#f97316]" />
                    {prog.calories}
                  </span>
                  <span className="font-bold uppercase tracking-wider text-[#f97316] group-hover:underline">
                    View Split →
                  </span>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <AnimatePresence>
          {selectedProgram && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProgram(null)}
              className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-lg rounded-2xl border border-[#f97316]/40 bg-[#0d0e13] p-6 sm:p-8"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  className="cursor-target absolute right-4 top-4 rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
                <span className="font-mono text-xs uppercase tracking-widest text-[#f97316]">
                  {selectedProgram.tag} • {selectedProgram.intensity} Intensity
                </span>
                <h3 className="font-display mt-2 text-3xl tracking-wide text-white">
                  {selectedProgram.title}
                </h3>
                <p className="mt-3 text-sm text-zinc-300">{selectedProgram.summary}</p>
                <div className="mt-5 space-y-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Sample Structure
                  </p>
                  {selectedProgram.split.map((s) => (
                    <div
                      key={s}
                      className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-zinc-200"
                    >
                      <Dumbbell className="h-4 w-4 text-[#f97316]" />
                      {s}
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProgram.title;
                    setSelectedProgram(null);
                    openTrial(`Trial: ${title}`);
                  }}
                  className="cursor-target mt-6 w-full rounded-xl bg-[#f97316] py-3 text-xs font-bold uppercase tracking-wider text-black hover:bg-[#fb923c]"
                >
                  Try This Program Free
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
      </ScrollReveal>

      {/* COREFIT MULTILINGUAL AI AGENT & MULTI-USER DIETITIAN */}
      <ScrollReveal>
        <div className="relative z-10">
          <GymAIAgent floatingOpen={floatingAiOpen} setFloatingOpen={setFloatingAiOpen} />
        </div>
      </ScrollReveal>

      {/* AI-GENERATED GYM VIDEO EXPLAINER STUDIO */}
      <ScrollReveal>
        <AIVideoExplainer onOpenTrial={openTrial} />
      </ScrollReveal>

      {/* INTERACTIVE BMI & MACRO CALCULATOR */}
      <ScrollReveal>
        <section id="calculator" className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <FitnessCalculator onOpenTrial={openTrial} />
        </section>
      </ScrollReveal>

      {/* LIVE CLASS SCHEDULE */}
      <ScrollReveal>
        <section id="schedule" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#f97316]">
              Weekly Timetable
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-wide text-white sm:text-5xl">
              CLASS &amp; FLOOR <span className="text-[#f97316]">SCHEDULE</span>
            </h2>
          </div>

          <div className="flex gap-2">
            {['All', 'Gents', 'Ladies'].map((wing) => (
              <button
                key={wing}
                type="button"
                onClick={() => setScheduleFilter(wing)}
                className={`cursor-target rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                  scheduleFilter === wing
                    ? 'border-[#f97316] bg-[#f97316] text-black'
                    : 'border-white/10 bg-white/5 text-zinc-300 hover:border-white/25'
                }`}
              >
                {wing}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c10]/95">
          <div className="divide-y divide-white/10">
            {filteredSchedule.map((row, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between gap-3 px-5 py-4 transition hover:bg-white/[0.03] sm:flex-row sm:items-center sm:px-6"
              >
                <div className="flex items-center gap-4">
                  <span className="rounded-lg bg-[#f97316]/15 px-3 py-1.5 font-mono text-xs font-bold text-[#f97316]">
                    {row.time}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{row.class}</p>
                    <p className="text-xs text-zinc-400">
                      Coach {row.coach} • {row.day}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                      row.wing === 'Ladies'
                        ? 'bg-amber-500/15 text-amber-300'
                        : 'bg-white/10 text-zinc-200'
                    }`}
                  >
                    {row.wing} Wing
                  </span>
                  <button
                    type="button"
                    onClick={() => openTrial(`Class Spot: ${row.class}`)}
                    className="cursor-target text-xs font-bold uppercase tracking-wider text-[#f97316] hover:underline"
                  >
                    Reserve →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* CERTIFIED COACHES (3D TILTED CARDS) */}
      <ScrollReveal>
      <section id="coaches" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#f97316]">
            Expert Guidance
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-white sm:text-6xl">
            MEET YOUR <span className="text-[#f97316]">COACHES</span>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINERS.map((coach) => (
            <TiltedCard key={coach.id} className="group overflow-hidden p-0">
              <div className="flex h-full flex-col justify-between">
                <div>
                  {/* Portrait Image Banner */}
                  <div className="relative h-56 w-full overflow-hidden">
                    <img
                      src={coach.image}
                      alt={coach.name}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e13] via-[#0d0e13]/25 to-transparent" />
                    <span className="absolute left-3.5 top-3.5 rounded-full border border-[#f97316]/40 bg-black/75 px-3 py-1 font-mono text-[10px] font-bold uppercase text-[#f97316] backdrop-blur-md">
                      {coach.wing}
                    </span>
                    <span className="absolute bottom-3 right-3.5 rounded-lg bg-[#f97316] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-black">
                      {coach.experience}
                    </span>
                  </div>

                  <div className="px-5 pt-4">
                    <h3 className="font-display text-2xl tracking-wide text-white">{coach.name}</h3>
                    <p className="text-xs font-semibold text-[#f97316]">{coach.role}</p>
                    <p className="mt-2.5 text-sm text-zinc-300">{coach.specialty}</p>
                  </div>
                </div>

                <div className="mt-4 border-t border-white/10 px-5 pb-5 pt-4">
                  <p className="font-mono text-[11px] text-zinc-400">{coach.certifications}</p>
                  <button
                    type="button"
                    onClick={() => openTrial(`Session with ${coach.name}`)}
                    className="cursor-target mt-3 w-full rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#f97316] hover:bg-[#f97316] hover:text-black"
                  >
                    Book Consultation
                  </button>
                </div>
              </div>
            </TiltedCard>
          ))}
        </div>
      </section>
      </ScrollReveal>

      {/* MEMBERSHIP PRICING */}
      <ScrollReveal>
      <section id="pricing" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-center text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#f97316]">
            Flexible Memberships
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-white sm:text-6xl">
            INVEST IN YOUR <span className="text-[#f97316]">STRENGTH</span>
          </h2>

          <div className="mt-6 inline-flex flex-wrap justify-center gap-1 rounded-full border border-white/10 bg-[#0d0e13] p-1.5">
            {[
              { id: 'monthly', label: 'Monthly' },
              { id: 'quarterly', label: 'Quarterly (Save 12%)' },
              { id: 'annual', label: 'Annual (Best Value)' },
            ].map((cycle) => (
              <button
                key={cycle.id}
                type="button"
                onClick={() => setBillingCycle(cycle.id)}
                className={`cursor-target rounded-full px-4 py-2 text-xs font-bold transition ${
                  billingCycle === cycle.id
                    ? 'bg-[#f97316] text-black'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cycle.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const price = plan[billingCycle];
            return (
              <SpotlightCard
                key={plan.id}
                className={`p-7 ${plan.featured ? 'border-[#f97316]/60 bg-[#111218]' : ''}`}
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-display text-3xl tracking-wide text-white">
                        {plan.name}
                      </h3>
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase ${
                          plan.featured
                            ? 'bg-[#f97316] text-black'
                            : 'border border-white/15 text-zinc-300'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    </div>

                    <div className="mb-6 flex items-baseline gap-1.5">
                      <span className="font-mono text-sm text-zinc-400">PKR</span>
                      <span className="font-display text-5xl tracking-wide text-white">
                        {price.toLocaleString()}
                      </span>
                      <span className="text-xs text-zinc-400">/{billingCycle}</span>
                    </div>

                    <ul className="space-y-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-300">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#f97316]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openTrial(`${plan.name} (${billingCycle})`)}
                    className={`cursor-target mt-8 w-full rounded-xl py-3.5 text-xs font-extrabold uppercase tracking-wider transition ${
                      plan.featured
                        ? 'bg-[#f97316] text-black shadow-[0_0_25px_rgba(249,115,22,0.4)] hover:bg-[#fb923c]'
                        : 'border border-white/15 bg-white/5 text-white hover:border-[#f97316] hover:text-[#f97316]'
                    }`}
                  >
                    Select {plan.name}
                  </button>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </section>
      </ScrollReveal>

      {/* MEMBER TRANSFORMATIONS */}
      <ScrollReveal>
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {TRANSFORMATIONS.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-white/10 bg-[#0b0c10]/90 p-6"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase text-[#f97316]">
                  {item.result}
                </span>
                <span className="text-xs text-zinc-500">{item.wing}</span>
              </div>
              <p className="text-sm leading-relaxed text-zinc-300">&quot;{item.quote}&quot;</p>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-white">
                — {item.name}
              </p>
            </div>
          ))}
        </div>
      </section>
      </ScrollReveal>

      {/* FAQ ACCORDION */}
      <ScrollReveal>
      <section id="faq" className="relative z-10 mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#f97316]">
            Quick Answers
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-white sm:text-5xl">
            FREQUENTLY ASKED <span className="text-[#f97316]">QUESTIONS</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c10]/90"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="cursor-target flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-white sm:px-6"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#f97316] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-zinc-400 sm:px-6">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
      </ScrollReveal>
      </main>

      {/* LOCATION & FOOTER */}
      <footer className="relative z-10 mt-14 border-t border-white/10 bg-[#07080b]/95">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/corefit-logo.png"
                  alt="CoreFit Logo"
                  className="h-12 w-auto rounded-xl object-contain"
                />
                <div>
                  <p className="font-display text-2xl tracking-wide text-white">
                    CORE <span className="text-[#f97316]">FIT</span>
                  </p>
                  <p className="text-xs text-zinc-400">Gym &amp; Fitness Center • Gents &amp; Ladies</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-zinc-400">
                High-energy strength, conditioning, and transformation center serving both Gents
                and Ladies in Malir / Saudabad, Karachi.
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#f97316]">
                Visit &amp; Contact
              </p>
              <p className="flex items-start gap-2.5 text-zinc-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f97316]" />
                <span>{GYM_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5 text-zinc-300">
                <Phone className="h-4 w-4 shrink-0 text-[#f97316]" />
                <a href={`tel:${GYM_INFO.phone}`} className="cursor-target hover:text-[#f97316]">
                  {GYM_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5 text-zinc-300">
                <Users className="h-4 w-4 shrink-0 text-[#f97316]" />
                <span>Dedicated Gents &amp; Ladies Shifts</span>
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#f97316]">
                Operating Hours
              </p>
              <div className="space-y-2 rounded-xl border border-white/10 bg-black/40 p-4 text-xs">
                <div>
                  <span className="block font-semibold text-white">Gents Hours</span>
                  <span className="text-zinc-400">{GYM_INFO.hours.gents}</span>
                </div>
                <div className="border-t border-white/10 pt-2">
                  <span className="block font-semibold text-[#f97316]">Ladies Exclusive</span>
                  <span className="text-zinc-400">{GYM_INFO.hours.ladies}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openTrial('Gym Tour & 3-Day Pass')}
                className="cursor-target inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f97316] py-3 text-xs font-bold uppercase tracking-wider text-black hover:bg-[#fb923c]"
              >
                <Calendar className="h-4 w-4" />
                Schedule a Free Gym Tour
              </button>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
            <p>© {new Date().getFullYear()} CoreFit Gym &amp; Fitness Center. Interactive Demo.</p>
            <p className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#f97316]" />
              React + Three.js 3D + ReactBits + Multilingual AI
            </p>
          </div>
        </div>
      </footer>

      {/* Viewport-Fixed AI Launcher Button (outside ScrollReveal) */}
      <FloatingAIButton onClick={() => navigateToSection('ai-coach')} />

      {/* MODALS */}
      <TrialModal
        isOpen={trialModal.open}
        prefillInterest={trialModal.interest}
        onClose={() => setTrialModal({ open: false, interest: '3-Day Free Pass' })}
        onSubmitTrial={(lead) => setTrials((prev) => [lead, ...prev])}
      />

      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal({ open: false, mode: 'login' })}
        users={members}
        onRegisterUser={(newUser) => setMembers((prev) => [newUser, ...prev])}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          if (user.role === 'admin') {
            setAdminOpen(true);
          }
        }}
      />

      <AdminPanel
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        members={members}
        setMembers={setMembers}
        trials={trials}
        setTrials={setTrials}
      />
    </div>
  );
}
