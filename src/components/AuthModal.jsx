import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { KeyRound, ShieldCheck, UserPlus, X } from 'lucide-react';

export default function AuthModal({
  isOpen,
  initialMode = 'login',
  onClose,
  onLoginSuccess,
  users,
  onRegisterUser,
}) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [wing, setWing] = useState('Gents');
  const [condition, setCondition] = useState('Fat Loss / Fitness');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'login') {
      if (email.trim().toLowerCase() === 'admin@corefit.pk' && password === 'corefit123') {
        onLoginSuccess({
          id: 'admin',
          name: 'CoreFit Admin',
          email: 'admin@corefit.pk',
          role: 'admin',
          wing: 'All Wings',
        });
        onClose();
        return;
      }

      const found = users.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
      );
      if (!found) {
        setError('Invalid email or password. Try Demo Admin or register a new account.');
        return;
      }
      onLoginSuccess(found);
      onClose();
    } else {
      if (!name.trim() || !email.trim() || !password.trim()) {
        setError('Please fill in all fields.');
        return;
      }
      const exists = users.some(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (exists) {
        setError('An account with this email already exists. Please login.');
        return;
      }
      const newUser = {
        id: `m-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        password,
        wing,
        condition,
        plan: 'CORE ACCESS',
        status: 'Active',
        role: 'member',
      };
      onRegisterUser(newUser);
      onLoginSuccess(newUser);
      onClose();
    }
  };

  const quickAdminLogin = () => {
    onLoginSuccess({
      id: 'admin',
      name: 'CoreFit Admin',
      email: 'admin@corefit.pk',
      role: 'admin',
      wing: 'All Wings',
    });
    onClose();
  };

  const quickMemberLogin = () => {
    const sample = users[0] || {
      id: 'm1',
      name: 'Hamza Tariq',
      email: 'hamza@corefit.pk',
      role: 'member',
      wing: 'Gents',
      plan: 'PRO IGNITE',
    };
    onLoginSuccess(sample);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-[#f97316]/35 bg-[#0c0d12] p-6 shadow-[0_0_60px_rgba(249,115,22,0.2)] sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Auth Modal"
              className="cursor-target absolute right-4 top-4 rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Tabs */}
            <div className="mb-5 grid grid-cols-2 rounded-xl border border-white/10 bg-black/50 p-1">
              {[
                { id: 'login', label: 'Login', icon: KeyRound },
                { id: 'register', label: 'Register', icon: UserPlus },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setMode(t.id);
                    setError('');
                  }}
                  className={`cursor-target flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold uppercase tracking-wider transition ${
                    mode === t.id ? 'bg-[#f97316] text-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <t.icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              ))}
            </div>

            {error && (
              <div className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {mode === 'register' && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-zinc-400">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Zainab Khan"
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#f97316] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-400">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#f97316] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-400">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#f97316] focus:outline-none"
                />
              </div>

              {mode === 'register' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-400">Wing</label>
                    <select
                      value={wing}
                      onChange={(e) => setWing(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2.5 text-xs text-white"
                    >
                      <option value="Gents">Gents Wing</option>
                      <option value="Ladies">Ladies Wing</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-400">Goal / Health</label>
                    <input
                      type="text"
                      value={condition}
                      onChange={(e) => setCondition(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2.5 text-xs text-white"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="cursor-target w-full rounded-xl bg-[#f97316] py-3 text-xs font-extrabold uppercase tracking-wider text-black transition hover:bg-[#fb923c]"
              >
                {mode === 'login' ? 'Sign In to CoreFit' : 'Create Member Account'}
              </button>
            </form>

            {/* 1-Click Demo Credentials */}
            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="mb-2.5 text-center font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                1-Click Demo Access
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={quickMemberLogin}
                  className="cursor-target rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-semibold text-zinc-200 hover:border-[#f97316]"
                >
                  Demo Member
                </button>
                <button
                  type="button"
                  onClick={quickAdminLogin}
                  className="cursor-target inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#f97316]/40 bg-[#f97316]/15 py-2 text-xs font-semibold text-[#f97316] hover:bg-[#f97316] hover:text-black"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Demo Admin
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
