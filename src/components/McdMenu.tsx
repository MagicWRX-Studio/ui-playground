'use client';

import React from 'react';

export function McdMenu() {
  return (
    <div className="py-6">
      <ul className="w-[50px] md:w-[250px] rounded-[2px] bg-white text-slate-500 shadow-sm overflow-visible">
        <li className="relative group">
          <a
            href="#home"
            className="relative flex items-center gap-3 px-4 md:px-5 py-3 h-9 border-b border-slate-200 transition-colors hover:text-orange-500"
          >
            <span className="text-[20px] leading-none">🏠</span>
            <span className="leading-none hidden md:block">
              <span className="block text-[12px] font-semibold uppercase text-slate-500">Home</span>
              <span className="block text-[10px] text-slate-500">Overview</span>
            </span>
            <span className="hidden group-hover:block md:hidden absolute left-0 right-0 bottom-0 bg-orange-500 text-white text-[10px] py-[3px] text-center">
              home
            </span>
          </a>
        </li>

        <li className="relative group">
          <a
            href="#services"
            className="relative flex items-center gap-3 px-4 md:px-5 py-3 h-9 border-b border-slate-200 transition-colors hover:text-orange-500 text-orange-500 ring-1 ring-orange-500/25 border-x-[4px] border-x-orange-500 -mx-[4px]
              before:content-[''] before:absolute before:top-[42%] before:left-0 before:border-y-[5px] before:border-y-transparent before:border-l-[5px] before:border-l-orange-500
              after:content-[''] after:absolute after:top-[42%] after:right-0 after:border-y-[5px] after:border-y-transparent after:border-r-[5px] after:border-r-orange-500"
          >
            <span className="text-[20px] leading-none">⚙️</span>
            <span className="leading-none hidden md:block">
              <span className="block text-[12px] font-semibold uppercase">Services</span>
              <span className="block text-[10px]">All services</span>
            </span>
            <span className="hidden group-hover:block md:hidden absolute left-0 right-0 bottom-0 bg-orange-500 text-white text-[10px] py-[3px] text-center">
              services
            </span>
          </a>

          <ul
            className="absolute top-0 left-[280px] group-hover:left-[250px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300
              min-w-[200px] bg-white border-l-[4px] border-l-orange-500 z-50
              before:content-[''] before:absolute before:top-[25px] before:left-[-9px] before:border-y-[5px] before:border-y-transparent before:border-r-[5px] before:border-r-orange-500"
          >
            {[
              { href: '#design', label: 'Design', icon: '🎨' },
              { href: '#dev', label: 'Development', icon: '💻' },
              { href: '#marketing', label: 'Marketing', icon: '📣' },
            ].map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  className="flex items-center gap-2 px-3 py-2 border-b border-slate-200 text-slate-500 hover:text-orange-500 transition-colors"
                >
                  <span className="text-[16px]">{s.icon}</span>
                  <span className="text-sm">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </li>

        <li className="relative group">
          <a
            href="#pricing"
            className="relative flex items-center gap-3 px-4 md:px-5 py-3 h-9 border-b border-slate-200 transition-colors hover:text-orange-500"
          >
            <span className="text-[20px] leading-none">💳</span>
            <span className="leading-none hidden md:block">
              <span className="block text-[12px] font-semibold uppercase text-slate-500">Pricing</span>
              <span className="block text-[10px] text-slate-500">Plans</span>
            </span>
            <span className="hidden group-hover:block md:hidden absolute left-0 right-0 bottom-0 bg-orange-500 text-white text-[10px] py-[3px] text-center">
              pricing
            </span>
          </a>
        </li>

        <li className="relative group">
          <a
            href="#docs"
            className="relative flex items-center gap-3 px-4 md:px-5 py-3 h-9 border-b border-slate-200 transition-colors hover:text-orange-500"
          >
            <span className="text-[20px] leading-none">📚</span>
            <span className="leading-none hidden md:block">
              <span className="block text-[12px] font-semibold uppercase text-slate-500">Docs</span>
              <span className="block text-[10px] text-slate-500">Guides</span>
            </span>
            <span className="hidden group-hover:block md:hidden absolute left-0 right-0 bottom-0 bg-orange-500 text-white text-[10px] py-[3px] text-center">
              docs
            </span>
          </a>
        </li>

        <li className="hidden md:block">
          <div className="flex items-center px-3 py-3 gap-2">
            <span className="text-[18px]">🔍</span>
            <input
              className="w-[170px] border border-slate-200 px-3 py-2 text-sm text-slate-500 outline-none focus:border-orange-500"
              placeholder="Search"
            />
            <button className="bg-orange-500 border border-orange-500 text-white px-3 py-2 text-sm -ml-[4px]">
              Go
            </button>
          </div>
        </li>
      </ul>
    </div>
  );
}
