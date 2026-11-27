import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  Globe2,
  HeartPulse,
  Plus,
  Send,
  Sparkles,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';

/** Custom CoreFit AI Agent Emblem: Cyber Hex + Lightning Core */
function CoreFitAILogo({ size = 36, pill = false }) {
  return (
    <div
      className={`relative flex shrink-0 items-center justify-center border border-[#f97316]/70 bg-gradient-to-br from-[#f97316] via-[#ea580c] to-[#9a3412] shadow-[0_0_20px_rgba(249,115,22,0.55)] ${
        pill ? 'rounded-full' : 'rounded-xl'
      }`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-[58%] w-[58%] text-black drop-shadow-sm"
      >
        <path
          d="M12 2L19 6V12C19 16.5 16 20.2 12 22C8 20.2 5 16.5 5 12V6L12 2Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="rgba(0,0,0,0.18)"
        />
        <path
          d="M13 6.5L8.5 13H12L11 17.5L15.5 11H12L13 6.5Z"
          fill="#ffffff"
        />
      </svg>
    </div>
  );
}

const LANGUAGES = [
  { code: 'auto', label: 'Auto-Detect (All Languages)' },
  { code: 'en', label: 'English' },
  { code: 'ur', label: 'Roman Urdu / اردو' },
  { code: 'ar', label: 'Arabic (العربية)' },
  { code: 'hi', label: 'Hindi (हिन्दी)' },
  { code: 'es', label: 'Español / Français' },
];

const CONDITIONS = [
  { id: 'fatloss', label: 'Fat Loss / Weight Cut' },
  { id: 'muscle', label: 'Lean Muscle Gain' },
  { id: 'pcos', label: 'PCOS / Hormonal Balance' },
  { id: 'diabetes', label: 'Diabetic (Low-GI)' },
  { id: 'bp', label: 'Hypertension (Low-Sodium)' },
  { id: 'joint', label: 'Knee / Back Joint-Friendly' },
  { id: 'veg', label: 'Vegetarian / Plant-Focused' },
];

const INITIAL_USERS = [
  {
    id: 'u1',
    name: 'Hamza (Gents)',
    wing: 'Gents',
    age: 26,
    weight: 78,
    condition: 'muscle',
  },
  {
    id: 'u2',
    name: 'Ayesha (Ladies)',
    wing: 'Ladies',
    age: 24,
    weight: 66,
    condition: 'pcos',
  },
  {
    id: 'u3',
    name: 'Tariq (Senior)',
    wing: 'Gents',
    age: 48,
    weight: 84,
    condition: 'diabetes',
  },
];

const DIET_PLANS = {
  fatloss: {
    calories: '1,650 – 1,850 kcal',
    macros: '140g Protein • 135g Carbs • 50g Healthy Fats',
    meals: [
      'Breakfast: 3 boiled egg whites + 1 whole egg, 1 bran roti or oats, green tea',
      'Lunch: 150g grilled chicken breast/fish + kachumber salad + 1/2 cup brown rice',
      'Pre-Workout: Black coffee / 1 apple + 10 almonds',
      'Dinner: Chicken/daal soup or 150g tikka + steamed veggies (no sugar/fried items)',
    ],
    workout: '35 min Strength Circuit + 20 min Incline Walk / HIIT (4–5 days/wk)',
  },
  muscle: {
    calories: '2,650 – 2,900 kcal',
    macros: '175g Protein • 320g Complex Carbs • 75g Fats',
    meals: [
      'Breakfast: 4 whole eggs + 80g oats with banana & peanut butter',
      'Lunch: 200g beef/chicken karahi (low oil) + 2 chapatis + yogurt raita',
      'Pre-Workout: 2 dates + 1 banana + whey or 4 egg whites',
      'Dinner: 200g grilled fish/chicken + 1.5 cups rice + mixed greens',
    ],
    workout: 'Progressive Overload Push/Pull/Legs split with compound lifts',
  },
  pcos: {
    calories: '1,600 – 1,750 kcal (Anti-Inflammatory Low-GI)',
    macros: '115g Protein • 125g Low-GI Carbs • 55g Omega Fats',
    meals: [
      'Breakfast: Chia seed & flaxseed pudding or 2-egg veggie omelette + multigrain toast',
      'Lunch: Grilled chicken/lentil bowl + olive oil salad + quinoa/barley',
      'Snack: Handful of walnuts + spearmint or cinnamon green tea',
      'Dinner: Baked fish/paneer + sautéed broccoli/zucchini (dairy & refined sugar free)',
    ],
    workout: 'Ladies Wing: 3x/wk Low-Impact Strength + Core Sculpt + 8k daily steps',
  },
  diabetes: {
    calories: '1,750 kcal (Strict Low-Glycemic)',
    macros: '125g Protein • 130g High-Fiber Carbs • 60g Healthy Fats',
    meals: [
      'Breakfast: Besan chilla or 2 boiled eggs + 1 whole-wheat/barley roti',
      'Lunch: 150g grilled chicken/fish + 1 bowl daal + cucumber/tomato salad',
      'Snack: Roasted chana (30g) + unsweetened green tea',
      'Dinner: Vegetable & chicken clear soup + stir-fried greens (zero white rice/sugar)',
    ],
    workout: 'Moderate resistance training + 25 min post-meal brisk cardio',
  },
  bp: {
    calories: '1,850 kcal (DASH Low-Sodium)',
    macros: '120g Protein • 210g Potassium-Rich Carbs • 50g Fats',
    meals: [
      'Breakfast: Oats with berries/banana + unsalted almonds',
      'Lunch: Herb-grilled chicken (no table salt) + spinach salad + 1 chapati',
      'Snack: 1 bowl papaya/guava + coconut water',
      'Dinner: Steamed fish with lemon & black pepper + boiled sweet potato',
    ],
    workout: 'Steady-state cardio + controlled tempo machines (avoid breath-holding)',
  },
  joint: {
    calories: '1,800 kcal (Collagen & Anti-Inflammatory)',
    macros: '130g Protein • 160g Carbs • 60g Omega-3 Fats',
    meals: [
      'Breakfast: Turmeric/ginger tea + 3 eggs + avocado or multigrain toast',
      'Lunch: Salmon/mackerel or grilled chicken + olive oil salad + brown rice',
      'Snack: Walnuts + berries',
      'Dinner: Bone broth / yakhni + lean protein + steamed vegetables',
    ],
    workout: 'Zero-impact cycling/elliptical + seated machines & mobility work',
  },
  veg: {
    calories: '1,900 kcal (High-Protein Vegetarian)',
    macros: '110g Plant/Dairy Protein • 230g Carbs • 55g Fats',
    meals: [
      'Breakfast: Paneer/tofu scramble + 2 whole-grain toasts + chia seeds',
      'Lunch: Rajma / Chickpea (Chana) bowl + brown rice + Greek yogurt',
      'Snack: Roasted peanuts/soy chunks + banana smoothie',
      'Dinner: Moong daal khichdi + grilled paneer/tofu + mixed veggies',
    ],
    workout: 'Full-body hypertrophy + core conditioning 4 days/week',
  },
};

function detectLanguageAndRespond(input, langSetting, activeUser, plan) {
  const lower = input.toLowerCase();
  const hasArabicOrUrdu = /[\u0600-\u06FF]/.test(input);
  const hasHindi = /[\u0900-\u097F]/.test(input);
  const isRomanUrdu =
    /\b(kya|kaise|mujhe|mera|meri|diet|wazan|kam|zyada|shukriya|salam|assalam|gym|bhai|behen|khana|plan|batao)\b/.test(
      lower
    );
  const isSpanish = /\b(hola|dieta|peso|entrenamiento|gracias|como|para)\b/.test(lower);

  const condLabel = CONDITIONS.find((c) => c.id === activeUser.condition)?.label || activeUser.condition;

  let effectiveLang = langSetting;
  if (langSetting === 'auto') {
    if (hasHindi) effectiveLang = 'hi';
    else if (hasArabicOrUrdu) effectiveLang = 'ur';
    else if (isRomanUrdu) effectiveLang = 'ur';
    else if (isSpanish) effectiveLang = 'es';
    else effectiveLang = 'en';
  }

  if (effectiveLang === 'ur') {
    return `Assalam-o-Alaikum ${activeUser.name}! Main CoreFit AI Coach hoon.\n\nAap ki condition (${condLabel}) ke mutabiq:\n• Target: ${plan.calories} (${plan.macros})\n• Nashta/Lunch/Dinner: ${plan.meals[0]} | ${plan.meals[1]}\n• Workout: ${plan.workout}\n\nCoreFit Malir Karachi mein Gents (6AM–11AM, 5PM–12AM) aur Ladies Exclusive (11AM–5PM) shifts available hain!`;
  }
  if (effectiveLang === 'ar') {
    return `مرحباً ${activeUser.name}! أنا مدرب CoreFit الذكي.\n\nبناءً على حالتك (${condLabel}):\n• السعرات اليومية: ${plan.calories}\n• الوجبة المقترحة: ${plan.meals[0]}\n• التمرين: ${plan.workout}\n\nنرحب بكم في فرع كراتشي (أجنحة منفصلة للرجال والنساء).`;
  }
  if (effectiveLang === 'hi') {
    return `नमस्ते ${activeUser.name}! मैं CoreFit AI कोच हूँ।\n\nआपकी स्थिति (${condLabel}) के अनुसार:\n• कैलोरी लक्ष्य: ${plan.calories}\n• मुख्य आहार: ${plan.meals[0]}\n• वर्कआउट: ${plan.workout}`;
  }
  if (effectiveLang === 'es') {
    return `¡Hola ${activeUser.name}! Soy tu CoreFit AI Coach.\n\nPara tu objetivo (${condLabel}):\n• Calorías: ${plan.calories}\n• Plan: ${plan.meals[0]}\n• Entrenamiento: ${plan.workout}`;
  }

  return `Hey ${activeUser.name}! Based on your profile (${activeUser.wing} Wing • ${condLabel}):\n• Daily Target: ${plan.calories} (${plan.macros})\n• Top Meal Focus: ${plan.meals[0]}\n• Training Split: ${plan.workout}\n\nAsk me in English, Urdu, Roman Urdu, Arabic, Hindi, or Spanish—I understand all languages!`;
}

export default function GymAIAgent({ floatingOpen, setFloatingOpen }) {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [activeUserId, setActiveUserId] = useState('u1');
  const [language, setLanguage] = useState('auto');
  const [showAddUser, setShowAddUser] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', wing: 'Gents', weight: 70, condition: 'fatloss' });

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: 'Welcome to CoreFit AI Coach! Switch between multiple user profiles, pick any health condition (PCOS, Diabetes, BP, Fat Loss, Muscle Gain), or chat with me in ANY language (English, Urdu, Roman Urdu, Arabic, Hindi, Spanish).',
    },
  ]);

  const activeUser = useMemo(
    () => users.find((u) => u.id === activeUserId) || users[0],
    [users, activeUserId]
  );

  const activePlan = DIET_PLANS[activeUser.condition] || DIET_PLANS.fatloss;

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!newUser.name.trim()) return;
    const created = {
      id: `u-${Date.now()}`,
      name: newUser.name.trim(),
      wing: newUser.wing,
      age: 28,
      weight: Number(newUser.weight) || 70,
      condition: newUser.condition,
    };
    setUsers((prev) => [...prev, created]);
    setActiveUserId(created.id);
    setNewUser({ name: '', wing: 'Gents', weight: 70, condition: 'fatloss' });
    setShowAddUser(false);
  };

  const handleSend = (customPrompt) => {
    const query = (customPrompt ?? input).trim();
    if (!query) return;

    const reply = detectLanguageAndRespond(query, language, activeUser, activePlan);
    setMessages((prev) => [...prev, { role: 'user', text: query }, { role: 'ai', text: reply }]);
    if (!customPrompt) setInput('');
  };

  return (
    <>
      {/* Dedicated Embedded Section */}
      <section id="ai-coach" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#f97316]">
              Multilingual AI Nutritionist &amp; Coach
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-wide text-white sm:text-6xl">
              COREFIT <span className="text-[#f97316]">AI AGENT</span> (ALL LANGUAGES)
            </h2>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#0d0e13] px-3 py-2">
            <Globe2 className="h-4 w-4 text-[#f97316]" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Select AI Language"
              className="bg-transparent text-xs font-semibold text-white focus:outline-none"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code} className="bg-[#0d0e13]">
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <SpotlightCard className="p-5 sm:p-8">
          {/* Multi-User Profile Bar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 flex items-center gap-1.5 font-mono text-xs uppercase text-zinc-400">
                <Users className="h-3.5 w-3.5 text-[#f97316]" /> Profiles:
              </span>
              {users.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setActiveUserId(u.id)}
                  className={`cursor-target rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                    u.id === activeUserId
                      ? 'border-[#f97316] bg-[#f97316] text-black'
                      : 'border-white/10 bg-white/5 text-zinc-300 hover:border-white/25'
                  }`}
                >
                  {u.name}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setShowAddUser((s) => !s)}
                className="cursor-target inline-flex items-center gap-1 rounded-full border border-dashed border-[#f97316]/60 px-3 py-1.5 text-xs font-semibold text-[#f97316] hover:bg-[#f97316]/10"
              >
                <Plus className="h-3.5 w-3.5" /> Add User
              </button>
            </div>

            {/* Condition Quick Switcher */}
            <div className="flex items-center gap-2">
              <HeartPulse className="h-4 w-4 text-[#f97316]" />
              <select
                value={activeUser.condition}
                onChange={(e) =>
                  setUsers((prev) =>
                    prev.map((u) =>
                      u.id === activeUser.id ? { ...u, condition: e.target.value } : u
                    )
                  )
                }
                aria-label="Health Condition"
                className="rounded-lg border border-white/15 bg-black/60 px-3 py-1.5 text-xs font-semibold text-white focus:border-[#f97316] focus:outline-none"
              >
                {CONDITIONS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Add New User Form */}
          <AnimatePresence>
            {showAddUser && (
              <motion.form
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                onSubmit={handleAddUser}
                className="mb-6 grid gap-3 overflow-hidden rounded-xl border border-[#f97316]/30 bg-black/50 p-4 sm:grid-cols-4"
              >
                <input
                  type="text"
                  required
                  placeholder="User Name (e.g. Sara)"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  className="rounded-lg border border-white/15 bg-[#0d0e13] px-3 py-2 text-xs text-white focus:border-[#f97316] focus:outline-none"
                />
                <select
                  value={newUser.wing}
                  onChange={(e) => setNewUser({ ...newUser, wing: e.target.value })}
                  className="rounded-lg border border-white/15 bg-[#0d0e13] px-3 py-2 text-xs text-white"
                >
                  <option value="Gents">Gents Wing</option>
                  <option value="Ladies">Ladies Wing</option>
                </select>
                <select
                  value={newUser.condition}
                  onChange={(e) => setNewUser({ ...newUser, condition: e.target.value })}
                  className="rounded-lg border border-white/15 bg-[#0d0e13] px-3 py-2 text-xs text-white"
                >
                  {CONDITIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="cursor-target inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#f97316] px-4 py-2 text-xs font-bold uppercase text-black"
                >
                  <UserPlus className="h-3.5 w-3.5" /> Save Profile
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Tailored Multi-User Diet & Condition Plan */}
            <div className="space-y-4 rounded-2xl border border-white/10 bg-black/55 p-5 lg:col-span-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#f97316]">
                    Active Diet Plan • {activeUser.name}
                  </span>
                  <h3 className="font-display text-2xl tracking-wide text-white">
                    {CONDITIONS.find((c) => c.id === activeUser.condition)?.label}
                  </h3>
                </div>
                <span className="rounded-lg bg-[#f97316]/15 px-2.5 py-1 font-mono text-xs font-bold text-[#f97316]">
                  {activePlan.calories}
                </span>
              </div>

              <p className="font-mono text-xs text-zinc-400">{activePlan.macros}</p>

              <div className="space-y-2">
                {activePlan.meals.map((meal, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/10 bg-[#0d0e13] px-3.5 py-2.5 text-xs leading-relaxed text-zinc-200"
                  >
                    {meal}
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#f97316]/25 bg-[#f97316]/10 p-3 text-xs text-zinc-200">
                <span className="font-bold text-[#f97316]">Safe Workout Protocol: </span>
                {activePlan.workout}
              </div>
            </div>

            {/* Right: Multilingual AI Chat */}
            <div className="flex h-[420px] flex-col justify-between rounded-2xl border border-white/10 bg-black/65 p-4 lg:col-span-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-3">
                  <CoreFitAILogo size={36} />
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-white">
                      CoreFit <span className="text-[#f97316]">Neural Coach</span>
                    </p>
                    <p className="font-mono text-[10px] text-emerald-400">
                      ● Active • All Languages &amp; Diet Conditions
                    </p>
                  </div>
                </div>
                <Sparkles className="h-4 w-4 text-[#f97316]" />
              </div>

              {/* Messages */}
              <div className="my-3 flex-1 space-y-3 overflow-y-auto pr-1">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-[#f97316] font-semibold text-black'
                          : 'border border-white/10 bg-[#12131a] text-zinc-200'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Multilingual Prompts */}
              <div className="mb-2.5 flex flex-wrap gap-1.5">
                {[
                  'Mera diet plan batao',
                  'PCOS workout tips',
                  'خطة التمرين والغذاء',
                  'Dieta para bajar peso',
                ].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleSend(q)}
                    className="cursor-target rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-zinc-300 hover:border-[#f97316] hover:text-[#f97316]"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask in English, Urdu, Roman Urdu, Arabic, Hindi..."
                  className="flex-1 rounded-xl border border-white/15 bg-[#0d0e13] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-[#f97316] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="cursor-target rounded-xl bg-[#f97316] px-4 text-black transition hover:bg-[#fb923c]"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </SpotlightCard>
      </section>

      {/* Optional Modal Anchor */}
      {floatingOpen && (
        <div className="fixed inset-0 z-50 hidden" aria-hidden="true">
          <button onClick={() => setFloatingOpen(false)}>
            <X />
          </button>
        </div>
      )}
    </>
  );
}

/**
 * Standalone viewport-fixed AI launcher button (rendered outside ScrollReveal
 * so CSS transforms/filters never trap its `position: fixed` placement).
 */
export function FloatingAIButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-target fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-2xl border border-[#f97316]/75 bg-[#0b0c12]/95 px-4 py-2.5 text-left shadow-[0_0_38px_rgba(249,115,22,0.55)] backdrop-blur-xl transition hover:scale-105 hover:border-white hover:shadow-[0_0_48px_rgba(249,115,22,0.8)]"
    >
      <CoreFitAILogo size={36} />
      <div className="hidden sm:block">
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-white">
            CoreFit AI
          </span>
          <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-400">
            LIVE
          </span>
        </div>
        <span className="block font-mono text-[10px] text-[#f97316]">
          All Languages • Diet Plans
        </span>
      </div>
    </button>
  );
}
