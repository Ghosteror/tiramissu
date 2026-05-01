'use client'

import Image from 'next/image'
import { useState, useRef } from 'react'

// ─── Карусель фото ───────────────────────────────────────────────
interface CarouselProps {
  photos: string[]
  name: string
  emoji: string
}

function PhotoCarousel({ photos, name, emoji }: CarouselProps) {
  const [index, setIndex] = useState(0)
  const dragStart = useRef<number | null>(null)

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIndex((i) => (i - 1 + photos.length) % photos.length)
  }
  const next = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIndex((i) => (i + 1) % photos.length)
  }

  const onPointerDown = (e: React.PointerEvent) => {
    dragStart.current = e.clientX
  }
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStart.current === null) return
    const delta = e.clientX - dragStart.current
    if (delta < -40) setIndex((i) => (i + 1) % photos.length)
    else if (delta > 40) setIndex((i) => (i - 1 + photos.length) % photos.length)
    dragStart.current = null
  }

  if (photos.length === 0) {
    return (
      <div className="rounded-[12px] overflow-hidden mb-4 aspect-square bg-brand-beige flex items-center justify-center">
        <span className="text-4xl opacity-40">{emoji}</span>
      </div>
    )
  }

  return (
    <div className="relative mb-4 aspect-square rounded-[12px] overflow-hidden bg-brand-beige group/carousel">
      {/* Изображения */}
      <div
        className="w-full h-full cursor-grab active:cursor-grabbing select-none"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <Image
          src={photos[index]}
          alt={`${name} — фото ${index + 1}`}
          width={400}
          height={400}
          draggable={false}
          className="object-cover w-full h-full transition-opacity duration-200"
        />
      </div>

      {/* Стрелки — только если фото > 1 */}
      {photos.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-pill bg-brand-white/80 flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity text-brand-dark hover:bg-brand-white"
          >
            ‹
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-pill bg-brand-white/80 flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity text-brand-dark hover:bg-brand-white"
          >
            ›
          </button>

          {/* Точки */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {photos.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setIndex(i) }}
                className={`rounded-pill transition-all ${
                  i === index
                    ? 'w-4 h-1.5 bg-brand-white'
                    : 'w-1.5 h-1.5 bg-brand-white/50'
                }`}
              />
            ))}
          </div>

          {/* Счётчик */}
          <div className="absolute top-2 right-2 bg-brand-dark/40 text-brand-white font-body text-[10px] px-2 py-0.5 rounded-pill">
            {index + 1} / {photos.length}
          </div>
        </>
      )}
    </div>
  )
}

// ─── Карточка продукта ───────────────────────────────────────────
interface ProductCardProps {
  name: string
  weight: string
  price: string | { label: string; value: string }[]
  size?: string
  badge?: string
  emoji: string
  photos?: string[]
}

function ProductCard({ name, weight, price, size, badge, emoji, photos = [] }: ProductCardProps) {
  return (
    <div className="product-card group cursor-pointer flex flex-col">
      <PhotoCarousel photos={photos} name={name} emoji={emoji} />

      {badge && (
        <div className="inline-block tag-label text-brand-red border border-brand-red/30 bg-brand-red/5 px-3 py-1 rounded-pill mb-3 self-start">
          {badge}
        </div>
      )}

      <h3 className="font-sans text-base font-bold text-brand-dark mb-3 group-hover:text-brand-red transition-colors leading-snug">
        {name}
      </h3>

      <div className="flex gap-2 mb-4 flex-wrap">
        <span className="font-body text-xs text-brand-dark/50 bg-brand-beige px-2.5 py-1 rounded-pill">
          {weight}
        </span>
        {size && (
          <span className="font-body text-xs text-brand-dark/50 bg-brand-beige px-2.5 py-1 rounded-pill">
            ⌀ {size}
          </span>
        )}
      </div>

      <div className="mt-auto">
        {Array.isArray(price) ? (
          <div className="flex flex-col gap-1.5">
            {price.map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center">
                <span className="font-body text-xs text-brand-dark/50">{label}</span>
                <span className="font-sans text-base font-black text-brand-red">{value}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <span className="font-sans text-xl font-black text-brand-red">{price}</span>
            <button className="w-9 h-9 rounded-pill bg-brand-red/10 text-brand-red flex items-center justify-center hover:bg-brand-red hover:text-brand-cream transition-colors text-lg font-bold leading-none">
              +
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Данные меню ─────────────────────────────────────────────────
const PRODUCTS: ProductCardProps[] = [
  {
    emoji: '🫐',
    name: 'Тарт черная смородина–клубника',
    weight: '1700 г',
    price: '2800 ₽',
    size: '30 см',
    photos: ['/brand/photos/tart-smorodina.png'],
  },
  {
    emoji: '🍐',
    name: 'Тарт грушевый',
    weight: '1700 г',
    price: '2800 ₽',
    size: '30 см',
    photos: ['/brand/photos/tart-pear.png'],
  },
  {
    emoji: '🍋',
    name: 'Тарт лимонный',
    weight: '1700 г',
    price: '2800 ₽',
    size: '30 см',
    photos: ['/brand/photos/cheesecake-sansebastian.png'],
  },
  {
    emoji: '🍒',
    name: 'Тарт вишневый',
    weight: '1700 г',
    price: '2800 ₽',
    size: '30 см',
    photos: ['/brand/photos/tart-cherry.png'],
  },
  {
    emoji: '🥧',
    name: 'Тарты в ассортименте',
    weight: '200 г',
    price: '280 ₽',
    size: '11 см',
    badge: 'ПОРЦИЯ',
    photos: ['/brand/photos/tart-portion.png', '/brand/photos/tart-lemon.png'],
  },
  {
    emoji: '🍰',
    name: 'Тирамису в ассортименте',
    weight: '200 г',
    price: [
      { label: 'Классика', value: '380 ₽' },
      { label: 'Авторские', value: '420 ₽' },
    ],
    badge: 'ХИТ',
    photos: [],
  },
  {
    emoji: '🎂',
    name: 'Чизкейк Сан Себастьян',
    weight: '1700 г',
    price: '2800 ₽',
    photos: [],
  },
]

// ─── Секция меню ─────────────────────────────────────────────────
export function ProductsSection() {
  return (
    <section id="меню" className="bg-brand-cream py-24">
      <div className="max-w-6xl mx-auto px-6">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="tag-label text-brand-red mb-3">Наши десерты</div>
            <h2 className="heading-section font-sans text-4xl md:text-5xl text-brand-dark">
              Попробуй лучшее
            </h2>
          </div>
          <button className="btn-ghost self-start md:self-auto">
            Полное меню →
          </button>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </div>
    </section>
  )
}
