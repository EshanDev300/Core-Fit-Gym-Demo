import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Plus,
  Search,
  Shield,
  Trash2,
  Users,
  Wallet,
  X,
  Zap,
} from 'lucide-react';

export default function AdminPanel({
  isOpen,
  onClose,
  members,
  setMembers,
  trials,
  setTrials,
}) {
  const [tab, setTab] = useState('members');
  const [search, setSearch] = useState('');
  const [wingFilter, setWingFilter] = useState('All');
  const [newName, setNewName] = useState('');
  const [newWing, setNewWing] = useState('Gents');
  const [newPlan, setNewPlan] = useState('PRO IGNITE');

  const filteredMembers = members.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase());
    const matchesWing = wingFilter === 'All' || m.wing === wingFilter;
    return matchesSearch && matchesWing;
  });

  const gentsCount = members.filter((m) => m.wing === 'Gents').length;
  const ladiesCount = members.filter((m) => m.wing === 'Ladies').length;

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setMembers((prev) => [
      {
        id: `m-${Date.now()}`,
        name: newName.trim(),
        email: `${newName.trim().toLowerCase().replace(/\s+/g, '')}@corefit.pk`,
        wing: newWing,
        plan: newPlan,
        status: 'Active',
        role: 'member',
      },
      ...prev,
    ]);
    setNewName('');
  };

  const toggleStatus = (id) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, status: m.status === 'Active' ? 'Paused' : 'Active' } : m
      )
    );
  };

  const deleteMember = (id) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const approveTrial = (id) => {
    setTrials((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: 'Approved' } : t))
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#f97316]/40 bg-[#0b0c10] shadow-[0_0_80px_rgba(249,115,22,0.25)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f97316] text-black">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-2xl tracking-wide text-white">
                    COREFIT <span className="text-[#f97316]">ADMIN PANEL</span>
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    Malir Karachi Branch • Live Demo Dashboard
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="cursor-target rounded-lg border border-white/15 p-2 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
              {/* KPI Row */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Users className="h-4 w-4 text-[#f97316]" /> Total Members
                  </div>
                  <p className="font-display mt-1 text-3xl text-white">{members.length}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                  <div className="text-xs text-zinc-400">Gents / Ladies Split</div>
                  <p className="font-display mt-1 text-3xl text-white">
                    {gentsCount} <span className="text-zinc-500">/</span>{' '}
                    <span className="text-[#f97316]">{ladiesCount}</span>
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Wallet className="h-4 w-4 text-[#f97316]" /> Est. Monthly Rev
                  </div>
                  <p className="font-display mt-1 text-3xl text-white">
                    PKR {(members.length * 7000).toLocaleString()}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Zap className="h-4 w-4 text-[#f97316]" /> Trial Leads
                  </div>
                  <p className="font-display mt-1 text-3xl text-[#f97316]">{trials.length}</p>
                </div>
              </div>

              {/* Sub-tabs */}
              <div className="flex gap-2 border-b border-white/10 pb-3">
                {[
                  { id: 'members', label: `Members (${members.length})` },
                  { id: 'trials', label: `Trial Requests (${trials.length})` },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`cursor-target rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider ${
                      tab === t.id
                        ? 'bg-[#f97316] text-black'
                        : 'border border-white/10 bg-white/5 text-zinc-300'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {tab === 'members' ? (
                <div className="space-y-4">
                  {/* Add Member Quick Form */}
                  <form
                    onSubmit={handleAddMember}
                    className="grid gap-2.5 rounded-xl border border-white/10 bg-black/40 p-3.5 sm:grid-cols-4"
                  >
                    <input
                      type="text"
                      placeholder="New Member Name"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      className="rounded-lg border border-white/15 bg-[#0d0e13] px-3 py-2 text-xs text-white focus:border-[#f97316] focus:outline-none"
                    />
                    <select
                      value={newWing}
                      onChange={(e) => setNewWing(e.target.value)}
                      className="rounded-lg border border-white/15 bg-[#0d0e13] px-3 py-2 text-xs text-white"
                    >
                      <option value="Gents">Gents Wing</option>
                      <option value="Ladies">Ladies Wing</option>
                    </select>
                    <select
                      value={newPlan}
                      onChange={(e) => setNewPlan(e.target.value)}
                      className="rounded-lg border border-white/15 bg-[#0d0e13] px-3 py-2 text-xs text-white"
                    >
                      <option value="CORE ACCESS">CORE ACCESS</option>
                      <option value="PRO IGNITE">PRO IGNITE</option>
                      <option value="ELITE 1-ON-1">ELITE 1-ON-1</option>
                    </select>
                    <button
                      type="submit"
                      className="cursor-target inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#f97316] px-4 py-2 text-xs font-bold uppercase text-black"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add Member
                    </button>
                  </form>

                  {/* Search & Filter */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                      <input
                        type="text"
                        placeholder="Search member by name or email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-black/50 py-2 pl-9 pr-4 text-xs text-white focus:border-[#f97316] focus:outline-none"
                      />
                    </div>
                    <div className="flex gap-2">
                      {['All', 'Gents', 'Ladies'].map((w) => (
                        <button
                          key={w}
                          type="button"
                          onClick={() => setWingFilter(w)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                            wingFilter === w
                              ? 'bg-[#f97316] text-black'
                              : 'border border-white/10 text-zinc-400'
                          }`}
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Table */}
                  <div className="overflow-x-auto rounded-xl border border-white/10">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-white/10 bg-white/5 font-mono uppercase text-zinc-400">
                        <tr>
                          <th className="px-4 py-3">Member</th>
                          <th className="px-4 py-3">Wing</th>
                          <th className="px-4 py-3">Plan</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {filteredMembers.map((m) => (
                          <tr key={m.id} className="hover:bg-white/[0.02]">
                            <td className="px-4 py-3">
                              <p className="font-semibold text-white">{m.name}</p>
                              <p className="text-[11px] text-zinc-500">{m.email}</p>
                            </td>
                            <td className="px-4 py-3 text-zinc-300">{m.wing}</td>
                            <td className="px-4 py-3 font-mono text-zinc-300">{m.plan}</td>
                            <td className="px-4 py-3">
                              <button
                                type="button"
                                onClick={() => toggleStatus(m.id)}
                                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                  m.status === 'Active'
                                    ? 'bg-emerald-500/20 text-emerald-400'
                                    : 'bg-amber-500/20 text-amber-300'
                                }`}
                              >
                                {m.status}
                              </button>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button
                                type="button"
                                onClick={() => deleteMember(m.id)}
                                aria-label="Remove member"
                                className="rounded-lg p-1.5 text-zinc-500 hover:bg-red-500/15 hover:text-red-400"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {trials.length === 0 ? (
                    <p className="py-8 text-center text-sm text-zinc-400">
                      No trial requests yet. Submit one from any &quot;Free Trial&quot; button!
                    </p>
                  ) : (
                    trials.map((t) => (
                      <div
                        key={t.id}
                        className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-black/50 p-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="font-semibold text-white">
                            {t.name} • <span className="text-[#f97316]">{t.wing}</span>
                          </p>
                          <p className="text-xs text-zinc-400">
                            {t.phone} • {t.interest}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span
                            className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                              t.status === 'Approved'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : 'bg-[#f97316]/20 text-[#f97316]'
                            }`}
                          >
                            {t.status}
                          </span>
                          {t.status !== 'Approved' && (
                            <button
                              type="button"
                              onClick={() => approveTrial(t.id)}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#f97316] px-3 py-1.5 text-xs font-bold text-black"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
