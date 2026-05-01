'use client'

import Link from 'next/link'
import { useState } from 'react'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-brand-cream border-b border-brand-dark/[0.06]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Логотип */}
        <Link href="/" className="flex items-center shrink-0">
          <span className="font-sans text-xl font-black tracking-tight text-brand-dark whitespace-nowrap">
            tiramiss<span className="text-brand-red">'</span>u
          </span>
        </Link>

        {/* Десктоп навигация */}
        <div className="hidden md:flex items-center gap-8">
          {['Меню', 'О нас', 'Доставка'].map((link) => (
            <Link
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-brand-dark/60 hover:text-brand-dark transition-colors"
            >
              {link}
            </Link>
          ))}
        </div>

        {/* CTA кнопка */}
        <button className="btn-primary text-sm hidden md:inline-flex">
          Заказать →
        </button>

        {/* Мобильное меню */}
        <button
          className="md:hidden p-2 text-brand-dark"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Меню"
        >
          <div className="w-5 h-0.5 bg-current mb-1.5 transition-all" />
          <div className="w-5 h-0.5 bg-current mb-1.5" />
          <div className="w-5 h-0.5 bg-current transition-all" />
        </button>
      </div>

      {/* Мобильное меню dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-brand-cream border-t border-brand-dark/[0.06] px-6 py-4 flex flex-col gap-4">
          {['Меню', 'О нас', 'Доставка'].map((link) => (
            <Link
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-base text-brand-dark/70"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </Link>
          ))}
          <button className="btn-primary text-sm w-full justify-center mt-2">
            Заказать →
          </button>
        </div>
      )}
    </nav>
  )
}
