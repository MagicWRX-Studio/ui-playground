'use client';

import React, { useMemo, useState } from 'react';

type MenuItem = {
  key: string;
  title: string;
  subtitle: string;
  content: string[];
  highlight?: boolean;
  variant?: 'single' | 'double' | 'triple';
};

function holderForIndex(index: number | null) {
  if (index === null) return null;

  const base = {
    clipPath: 'inset(0 15em 0 0 round 10px)',
    height: '18.75em',
    left: '0px',
  };

  if (index === 0) {
    return { ...base, clipPath: 'inset(0 28.75em 0 0 round 10px)', height: '14em', left: 'calc(-9em + -1px)' };
  }
  if (index === 1) {
    return { ...base, height: '18.75em', left: 'calc(-6.5em + -1px)' };
  }
  if (index === 2) {
    return { ...base, height: '24.5em', left: 'calc(2.75em + 1px)' };
  }
  return { ...base, clipPath: 'inset(0 28.75em 0 0 round 10px)', height: '14em', left: 'calc(19em + 1px)' };
}

export function AdvancedMenu() {
  const items: MenuItem[] = useMemo(
    () => [
      { key: 'home', title: 'Home', subtitle: 'Welcome', content: ['Intro', 'Updates', 'Team'], variant: 'single' },
      {
        key: 'services',
        title: 'Services',
        subtitle: 'What we do',
        content: ['Design', 'Development', 'Marketing', 'Support'],
        variant: 'double',
      },
      { key: 'pricing', title: 'Pricing', subtitle: 'Plans', content: ['Starter', 'Pro', 'Enterprise'], variant: 'triple', highlight: true },
      { key: 'docs', title: 'Docs', subtitle: 'Guides', content: ['API', 'CLI', 'FAQ'], variant: 'single' },
    ],
    [],
  );

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const holder = holderForIndex(activeIndex);

  return (
    <div className="relative w-full flex justify-center">
      <nav
        aria-label="Primary"
        className="relative z-20 top-12 flex w-[37.5em] flex-wrap justify-evenly [transform-style:preserve-3d] [perspective:2000px]"
        onMouseLeave={() => setActiveIndex(null)}
        onBlurCapture={(e) => {
          const next = e.relatedTarget as Node | null;
          if (next && e.currentTarget.contains(next)) return;
          setActiveIndex(null);
        }}
      >
        {items.map((it, idx) => {
          const isActive = activeIndex === idx;
          const submenuWidth = it.variant === 'double' || it.variant === 'triple' ? 'min-w-[41.25em]' : 'min-w-[27.5em]';

          let submenuGrid = '';
          if (it.variant === 'double') submenuGrid = 'grid grid-cols-[54%_46%] h-[18.75em]';
          if (it.variant === 'triple') submenuGrid = 'grid grid-cols-[55%_45%] h-[25em] px-10';

          return (
            <div
              key={it.key}
              className="relative flex flex-1 basis-1/4 min-h-[7.5em] items-center justify-center px-6 py-4 tracking-[0.5px] font-semibold text-white [transform-style:preserve-3d] [perspective:200px]"
            >
              <div className="relative text-center">
                <a
                  href={`#${it.key}`}
                  className="relative inline-block text-white no-underline drop-shadow-[0_1px_5px_rgba(0,0,0,0.1)] transition-colors duration-100 hover:text-white/60"
                  aria-haspopup="true"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setActiveIndex(null);
                  }}
                >
                  <div className="text-base font-semibold">{it.title}</div>
                  <div className="text-xs opacity-80">{it.subtitle}</div>
                </a>

                <span
                  className={
                    isActive
                      ? "pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[-0.25rem] opacity-100 transition-all duration-200"
                      : "pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[-5rem] opacity-0 transition-all duration-200"
                  }
                  style={{
                    borderColor: 'transparent transparent white transparent',
                    borderWidth: '10px',
                    borderStyle: 'solid',
                    width: 0,
                    height: 0,
                  }}
                  aria-hidden
                />
              </div>

              <div
                className={
                  isActive
                    ? `absolute z-30 top-[7em] opacity-100 pointer-events-auto transition-all duration-200 [clip-path:inset(0_0_0_0)] ${submenuWidth} ${submenuGrid} rounded-[10px] bg-white p-6 text-slate-600`
                    : `absolute z-30 top-[7em] opacity-0 pointer-events-none transition-all duration-200 [clip-path:inset(0_10em_10em_15em)] ${submenuWidth} ${submenuGrid} rounded-[10px] bg-white p-6 text-slate-600 -ml-[5em]`
                }
              >
                <div className="col-span-full mb-4">
                  <div className="text-[1em] uppercase tracking-[0.5px] text-slate-700/70 font-semibold">
                    Explore {it.title}
                  </div>
                </div>

                <div className="box col-span-full">
                  {it.content.map((c) => (
                    <a
                      key={c}
                      href={`#${it.key}-${c}`}
                      className="block text-[1em] leading-7 text-slate-500 no-underline hover:text-slate-700"
                    >
                      {c}
                    </a>
                  ))}
                </div>

                <div className="col-span-full relative pt-6 text-slate-700 font-medium">
                  <a
                    href={`#${it.key}-more`}
                    className="absolute right-6 bottom-6 rounded-full px-4 py-2 font-bold no-underline text-slate-700/80 bg-gradient-to-r from-slate-200/50 to-slate-200/30 hover:from-slate-200/40 hover:to-slate-200/20"
                  >
                    Learn more
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </nav>

      <div className="absolute z-10 top-10 w-full flex justify-center" aria-hidden>
        <div
          aria-hidden
          className={
            activeIndex === null
              ? "opacity-0"
              : "opacity-100 transition-[clip-path,left,height,opacity,transform,top] duration-200 rounded-[10px] bg-white shadow-2xl"
          }
          style={{
            pointerEvents: 'none',
            position: 'absolute',
            top: activeIndex === null ? '3rem' : '4.5em',
            width: 'calc(37.5em * 1.5)',
            height: holder?.height ?? '300px',
            left: holder?.left ?? '0px',
            clipPath: holder?.clipPath as any,
            transform: activeIndex === null ? 'rotateX(-25deg) scale(1)' : 'rotateX(0deg) scale(1)',
            transformOrigin: '50% 7em 0em',
          }}
        />
      </div>

      <div className="absolute bottom-6 right-6 z-30" aria-label="Info links">
        <ul className="space-y-2 text-right">
          <li>
            <a className="block uppercase font-black tracking-[1px] text-white hover:text-white/60" href="#info-one">
              Info
            </a>
          </li>
          <li>
            <a className="block uppercase font-black tracking-[1px] text-white hover:text-white/60" href="#info-two">
              Docs
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
