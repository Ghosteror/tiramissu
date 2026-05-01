// ============================================
// GallerySection — сетка реальных фото
// ============================================

// Добавь реальные фото в /public/brand/photos/
// и обнови этот массив:
const PHOTOS = [
  { src: '/brand/photos/product-1.jpg', alt: 'Тирамису в фирменной упаковке' },
  { src: '/brand/photos/product-2.jpg', alt: 'Тирамису крупным планом' },
  { src: '/brand/photos/product-3.jpg', alt: 'Ряд тирамису' },
  { src: '/brand/photos/product-4.jpg', alt: 'Готовые порции' },
]

export function GallerySection() {
  return (
    <section className="bg-brand-cream py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="tag-label text-brand-red mb-3">Живые фото</div>
          <h2 className="heading-section font-sans text-4xl md:text-5xl text-brand-dark">
            Смотри сам
          </h2>
        </div>

        {/*
          Реальная галерея — раскомментируй когда добавишь фото:

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {PHOTOS.map(({ src, alt }) => (
              <div key={src} className="aspect-square rounded-card overflow-hidden">
                <Image
                  src={src}
                  alt={alt}
                  width={300}
                  height={300}
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        */}

        {/* Плейсхолдер для фото */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {PHOTOS.map(({ alt }, i) => (
            <div
              key={i}
              className="aspect-square rounded-card bg-brand-beige flex items-center justify-center"
            >
              <div className="text-center p-4">
                <div className="text-3xl mb-2">📸</div>
                <div className="font-body text-xs text-brand-dark/40">{alt}</div>
              </div>
            </div>
          ))}
        </div>

        <p className="font-body text-xs text-brand-dark/30 mt-4 text-center">
          Добавь фото в /public/brand/photos/ и раскомментируй галерею в GallerySection.tsx
        </p>
      </div>
    </section>
  )
}

// ============================================
// Footer
// ============================================
export function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-brand-cream/[0.06]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10 mb-10">

          {/* Логотип + слоган */}
          <div>
            <div className="font-sans text-xl font-black text-brand-cream mb-2 whitespace-nowrap">
              tiramiss<span className="text-brand-red">'</span>u
            </div>
            <div className="font-body text-xs text-brand-cream/40">авторская кондитерская</div>
          </div>

          {/* Навигация */}
          <div>
            <div className="tag-label text-brand-cream/40 mb-4">Навигация</div>
            <div className="flex flex-col gap-3">
              {['Меню', 'О нас', 'Доставка', 'Контакты'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="font-body text-sm text-brand-cream/60 hover:text-brand-cream transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Контакты */}
          <div>
            <div className="tag-label text-brand-cream/40 mb-4">Связаться</div>
            <div className="flex flex-col gap-3">
              <a href="https://t.me/" className="font-body text-sm text-brand-cream/60 hover:text-brand-cream transition-colors">
                Telegram
              </a>
              <a href="https://instagram.com/" className="font-body text-sm text-brand-cream/60 hover:text-brand-cream transition-colors">
                Instagram
              </a>
              <button className="btn-primary text-sm w-fit mt-2">
                Заказать →
              </button>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-brand-cream/[0.06] flex flex-col md:flex-row justify-between gap-3">
          <div className="font-body text-xs text-brand-cream/30">
            © 2026 Tiramiss'u. Все права защищены.
          </div>
          <div className="font-body text-xs text-brand-cream/30">
            Сделано с любовью ❤️
          </div>
        </div>
      </div>
    </footer>
  )
}
