'use client'

import Image from 'next/image'
import { useState, useRef } from 'react'

interface CarouselProps {
  photos: string[]
  name: string
  emoji: string
}

export function PhotoCarousel({ photos, name, emoji }: CarouselProps) {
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

  const onPointerDown = (e: React.PointerEvent) => { dragStart.current = e.clientX }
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

      {photos.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-pill bg-brand-white/80 flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity text-brand-dark hover:bg-brand-white text-lg"
          >
            ‹
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-pill bg-brand-white/80 flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity text-brand-dark hover:bg-brand-white text-lg"
          >
            ›
          </button>

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {photos.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setIndex(i) }}
                className={`rounded-pill transition-all ${
                  i === index ? 'w-4 h-1.5 bg-brand-white' : 'w-1.5 h-1.5 bg-brand-white/50'
                }`}
              />
            ))}
          </div>

          <div className="absolute top-2 right-2 bg-brand-dark/40 text-brand-white font-body text-[10px] px-2 py-0.5 rounded-pill">
            {index + 1} / {photos.length}
          </div>
        </>
      )}
    </div>
  )
}
