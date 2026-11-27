import { useEffect, useRef, useState } from 'react';
import {
  Film,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';

const VIDEO_TOPICS = [
  {
    id: 'overload',
    title: 'Progressive Overload & Muscle Growth',
    duration: '0:45',
    badge: 'STRENGTH SCIENCE',
    summary:
      'How gradually increasing weight, reps, or time-under-tension forces muscle fibers to adapt and grow stronger every week.',
    narration:
      'Welcome to CoreFit AI Video Studio. Progressive overload is the foundation of strength. Each week, aim to add slightly more weight, one extra rep, or cleaner tempo on compound lifts like squats, bench press, and rows.',
    bullets: ['+2.5 kg or +1–2 Reps Weekly', 'Track Every Set & Rest 90–120s', 'Prioritize Full Range of Motion'],
    accent: '#f97316',
  },
  {
    id: 'fatloss',
    title: 'Caloric Deficit & Metabolic HIIT',
    duration: '0:50',
    badge: 'FAT BURN LAB',
    summary:
      'Why combining a 400-calorie deficit with high-protein meals and resistance training burns fat while preserving lean muscle.',
    narration:
      'Sustainable fat loss requires a smart caloric deficit of 400 to 500 calories daily, paired with high protein intake and metabolic HIIT conditioning so your body burns stored fat instead of muscle.',
    bullets: ['400–500 kcal Smart Deficit', '1.8g Protein per kg Bodyweight', '8,000+ Daily Steps + HIIT'],
    accent: '#fb923c',
  },
  {
    id: 'pcos',
    title: 'Ladies PCOS & Strength Conditioning',
    duration: '0:48',
    badge: 'LADIES WING GUIDE',
    summary:
      'How resistance training improves insulin sensitivity, balances hormones, and boosts energy for women managing PCOS.',
    narration:
      'In our Ladies Exclusive Wing, strength training is one of the most effective tools for PCOS. Lifting weights improves insulin sensitivity, lowers stress cortisol, and builds lean, toned muscle.',
    bullets: ['3x/Wk Controlled Strength', 'Low-GI Anti-Inflammatory Meals', '100% Female Coach Support'],
    accent: '#f59e0b',
  },
  {
    id: 'biomechanics',
    title: 'Squat & Deadlift Spine Safety',
    duration: '0:42',
    badge: 'FORM & BIOMECHANICS',
    summary:
      'Master core bracing, neutral spine alignment, and knee tracking to lift heavy safely without lower-back strain.',
    narration:
      'Before loading heavy plates, brace your core 360 degrees, keep your chest proud, and drive through your mid-foot. Proper biomechanics protect your spine and unlock maximum power.',
    bullets: ['360° Core Bracing Breath', 'Neutral Spine & Hinged Hips', 'Drive Through Mid-Foot'],
    accent: '#f97316',
  },
];

export default function AIVideoExplainer({ onOpenTrial }) {
  const [selectedId, setSelectedId] = useState(VIDEO_TOPICS[0].id);
  const [isPlaying, setIsPlaying] = useState(true);
  const [voiceOn, setVoiceOn] = useState(false);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef(null);

  const topic = VIDEO_TOPICS.find((t) => t.id === selectedId) || VIDEO_TOPICS[0];

  // AI Voiceover via Web Speech API
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (voiceOn && isPlaying) {
      const utter = new SpeechSynthesisUtterance(topic.narration);
      utter.rate = 1.02;
      utter.pitch = 1.0;
      window.speechSynthesis.speak(utter);
    }
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [topic, voiceOn, isPlaying]);

  // Real-time 60fps AI Motion Graphics Video Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let frame = 0;

    const draw = () => {
      if (isPlaying) {
        frame += 1;
        setProgress((frame % 600) / 6);
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Dark studio gradient
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#090a0f');
      bg.addColorStop(1, '#12131c');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Animated grid lines
      ctx.strokeStyle = 'rgba(249,115,22,0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Animated waveform / energy bars
      const barCount = 28;
      for (let i = 0; i < barCount; i++) {
        const amp = Math.sin(frame * 0.06 + i * 0.45) * 26 + 34;
        const bx = 40 + i * ((w - 80) / barCount);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(249,115,22,0.35)' : 'rgba(255,255,255,0.12)';
        ctx.fillRect(bx, h - 55 - amp, 8, amp);
      }

      // Central animated holographic ring + barbell graphic
      const cx = w * 0.72;
      const cy = h * 0.46;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(frame * 0.015);
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 3;
      ctx.setLineDash([16, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, 68, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.sin(frame * 0.03) * 0.15);
      ctx.fillStyle = '#e4e4e7';
      ctx.fillRect(-52, -4, 104, 8);
      ctx.fillStyle = '#f97316';
      ctx.fillRect(-62, -24, 14, 48);
      ctx.fillRect(48, -24, 14, 48);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-72, -16, 8, 32);
      ctx.fillRect(64, -16, 8, 32);
      ctx.restore();

      // Left-side kinetic AI text overlay
      ctx.fillStyle = '#f97316';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(`AI EXPLAINER • ${topic.badge}`, 36, 46);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 26px sans-serif';
      const words = topic.title.split(' ');
      let line1 = words.slice(0, 3).join(' ');
      let line2 = words.slice(3).join(' ');
      ctx.fillText(line1, 36, 88);
      if (line2) ctx.fillText(line2, 36, 120);

      // Animated bullet highlights
      topic.bullets.forEach((b, idx) => {
        const active = Math.floor((frame / 120) % topic.bullets.length) === idx;
        ctx.fillStyle = active ? 'rgba(249,115,22,0.22)' : 'rgba(255,255,255,0.05)';
        ctx.fillRect(36, 148 + idx * 38, 290, 28);
        ctx.fillStyle = active ? '#f97316' : '#d4d4d8';
        ctx.font = '600 13px sans-serif';
        ctx.fillText(`⚡ ${b}`, 46, 167 + idx * 38);
      });

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, topic]);

  return (
    <section id="ai-videos" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#f97316]">
            AI-Generated Gym Education
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-white sm:text-6xl">
            AI VIDEO <span className="text-[#f97316]">EXPLAINER STUDIO</span>
          </h2>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#f97316]/35 bg-[#f97316]/10 px-4 py-1.5 font-mono text-xs font-semibold text-[#f97316]">
          <Sparkles className="h-3.5 w-3.5" /> Interactive Motion + AI Voiceover
        </span>
      </div>

      <SpotlightCard className="p-5 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Video Player Canvas */}
          <div className="space-y-4 lg:col-span-8">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black">
              <canvas
                ref={canvasRef}
                width={720}
                height={380}
                className="aspect-video w-full object-cover"
              />

              {/* Controls Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#090a0f]/95 px-4 py-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="cursor-target inline-flex items-center gap-1.5 rounded-full bg-[#f97316] px-4 py-1.5 text-xs font-bold text-black"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setVoiceOn((v) => !v)}
                    className={`cursor-target inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                      voiceOn
                        ? 'border-[#f97316] bg-[#f97316]/15 text-[#f97316]'
                        : 'border-white/15 text-zinc-300'
                    }`}
                  >
                    {voiceOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                    {voiceOn ? 'AI Voice On' : 'Enable AI Voice'}
                  </button>
                </div>

                <div className="flex flex-1 items-center gap-3 sm:max-w-xs">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full bg-[#f97316] transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    aria-label="Restart video"
                    onClick={() => setIsPlaying(true)}
                    className="text-zinc-400 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-zinc-300">{topic.summary}</p>
          </div>

          {/* Topic Playlist */}
          <div className="flex flex-col justify-between space-y-3 lg:col-span-4">
            <div className="space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                Select Gym Topic
              </p>
              {VIDEO_TOPICS.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(item.id);
                      setIsPlaying(true);
                    }}
                    className={`cursor-target flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                      active
                        ? 'border-[#f97316] bg-[#f97316]/15'
                        : 'border-white/10 bg-black/40 hover:border-white/25'
                    }`}
                  >
                    <Film
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        active ? 'text-[#f97316]' : 'text-zinc-500'
                      }`}
                    />
                    <div className="flex-1">
                      <p className="text-xs font-bold text-white">{item.title}</p>
                      <p className="mt-1 font-mono text-[10px] text-zinc-400">
                        {item.badge} • {item.duration}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onOpenTrial(`Coaching: ${topic.title}`)}
              className="cursor-target w-full rounded-xl bg-[#f97316] py-3 text-xs font-extrabold uppercase tracking-wider text-black hover:bg-[#fb923c]"
            >
              Learn Live With a Coach
            </button>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
