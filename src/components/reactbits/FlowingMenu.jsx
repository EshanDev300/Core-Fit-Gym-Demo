import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * ReactBits FlowingMenu: interactive full-width facility/zone rows with
 * smooth image preview & orange kinetic highlight on hover/tap.
 */
export default function FlowingMenu({ items = [], onSelect }) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
      <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0b0c10]/90 lg:col-span-7">
        {items.map((item, idx) => {
          const isActive = activeIdx === idx;
          return (
            <button
              key={item.title}
              type="button"
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => {
                setActiveIdx(idx);
                onSelect?.(item);
              }}
              className={`cursor-target group flex w-full items-center justify-between px-5 py-5 text-left transition sm:px-7 ${
                isActive ? 'bg-[#f97316]/12' : 'hover:bg-white/[0.03]'
              }`}
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#f97316]">
                  0{idx + 1} • {item.tag}
                </span>
                <h4
                  className={`font-display mt-1 text-2xl tracking-wide transition sm:text-4xl ${
                    isActive ? 'text-[#f97316]' : 'text-white group-hover:text-[#f97316]'
                  }`}
                >
                  {item.title}
                </h4>
              </div>
              <ArrowUpRight
                className={`h-5 w-5 shrink-0 transition ${
                  isActive
                    ? 'translate-x-0.5 -translate-y-0.5 text-[#f97316]'
                    : 'text-zinc-500 group-hover:text-white'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Live Preview Card */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e13] lg:col-span-5">
        {items[activeIdx] && (
          <div>
            <div className="relative h-60 w-full overflow-hidden sm:h-72">
              <img
                src={items[activeIdx].image}
                alt={items[activeIdx].title}
                className="h-full w-full object-cover transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e13] via-transparent to-transparent" />
              <span className="absolute bottom-3 left-4 rounded-full border border-[#f97316]/40 bg-black/75 px-3 py-1 font-mono text-[11px] font-semibold text-[#f97316] backdrop-blur-md">
                {items[activeIdx].tag}
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-sm leading-relaxed text-zinc-300">
                {items[activeIdx].description}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
