import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Phone, X, Zap } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

export default function TrialModal({ isOpen, onClose, prefillInterest = '3-Day Free Pass', onSubmitTrial }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [wing, setWing] = useState('Gents Wing');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onSubmitTrial?.({
      id: `t-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      wing,
      interest: prefillInterest,
      status: 'Pending',
    });
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[#f97316]/35 bg-[#0c0d12] p-6 shadow-[0_0_60px_rgba(249,115,22,0.2)] sm:p-8"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close modal"
              className="cursor-target absolute right-4 top-4 rounded-lg border border-white/10 p-1.5 text-zinc-400 transition hover:border-white/30 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {!submitted ? (
              <>
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f97316]/15 text-[#f97316]">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#f97316]">
                      CoreFit Karachi Demo
                    </p>
                    <h3 className="font-display text-2xl tracking-wide text-white">
                      {prefillInterest}
                    </h3>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ali Raza / Sara Khan"
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#f97316] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      WhatsApp / Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03XX-XXXXXXX"
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#f97316] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Preferred Wing
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {['Gents Wing', 'Ladies Wing'].map((w) => (
                        <button
                          key={w}
                          type="button"
                          onClick={() => setWing(w)}
                          className={`cursor-target rounded-xl border py-2.5 text-xs font-bold transition ${
                            wing === w
                              ? 'border-[#f97316] bg-[#f97316] text-black'
                              : 'border-white/10 bg-white/5 text-zinc-300 hover:border-white/25'
                          }`}
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="cursor-target mt-2 w-full rounded-xl bg-[#f97316] py-3.5 text-sm font-bold uppercase tracking-wider text-black transition hover:bg-[#fb923c]"
                  >
                    Confirm My Pass
                  </button>
                </form>

                <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-zinc-500">
                  <Phone className="h-3.5 w-3.5 text-[#f97316]" />
                  Direct Desk: {GYM_INFO.phone}
                </p>
              </>
            ) : (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-[#f97316]" />
                <h4 className="font-display text-3xl tracking-wide text-white">
                  PASS RESERVED!
                </h4>
                <p className="mt-2 text-sm text-zinc-300">
                  Thanks <span className="font-semibold text-white">{name}</span>! Your{' '}
                  <span className="text-[#f97316]">{wing}</span> pass for{' '}
                  <span className="font-semibold text-white">{prefillInterest}</span> is ready.
                </p>
                <p className="mt-2 text-xs text-zinc-500">
                  (Demo Preview — In production this connects to CoreFit WhatsApp/CRM at{' '}
                  {GYM_INFO.phone})
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="cursor-target mt-6 rounded-xl border border-white/15 bg-white/10 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20"
                >
                  Back to Website
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
