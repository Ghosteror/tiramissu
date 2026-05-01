import fs from 'fs'
import path from 'path'
import { PhotoCarousel } from './PhotoCarousel'

// Сканирует папку и возвращает массив путей к фото
function getPhotos(slug: string): string[] {
  const dir = path.join(process.cwd(), 'public', 'brand', 'photos', slug)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
    .sort()
    .map((f) => `/brand/photos/${slug}/${f}`)
}

interface ProductData {
  slug: string
  name: string
  weight: string
  price: string | { label: string; value: string }[]
  size?: string
  badge?: string
  emoji: string
}

const PRODUCTS: ProductData[] = [
  {
    slug: 'tart-smorodina',
    emoji: '🫐',
    name: 'Тарт черная смородина–клубника',
    weight: '1700 г',
    price: '2800 ₽',
    size: '30 см',
  },
  {
    slug: 'tart-pear',
    emoji: '🍐',
    name: 'Тарт грушевый',
    weight: '1700 г',
    price: '2800 ₽',
    size: '30 см',
  },
  {
    slug: 'tart-lemon',
    emoji: '🍋',
    name: 'Тарт лимонный',
    weight: '1700 г',
    price: '2800 ₽',
    size: '30 см',
  },
  {
    slug: 'tart-cherry',
    emoji: '🍒',
    name: 'Тарт вишневый',
    weight: '1700 г',
    price: '2800 ₽',
    size: '30 см',
  },
  {
    slug: 'tart-portion',
    emoji: '🥧',
    name: 'Тарты в ассортименте',
    weight: '200 г',
    price: '280 ₽',
    size: '11 см',
    badge: 'ПОРЦИЯ',
  },
  {
    slug: 'tiramisu-klassika',
    emoji: '🍰',
    name: 'Тирамису Классика',
    weight: '200 г',
    price: '420 ₽',
    badge: 'ХИТ',
  },
  {
    slug: 'tiramisu-fistashka',
    emoji: '🍰',
    name: 'Тирамису Фисташка',
    weight: '200 г',
    price: '450 ₽',
  },
  {
    slug: 'tiramisu-vishnya',
    emoji: '🍰',
    name: 'Тирамису Вишня',
    weight: '200 г',
    price: '450 ₽',
  },
  {
    slug: 'tiramisu-karamel',
    emoji: '🍰',
    name: 'Тирамису Карамель-арахис',
    weight: '200 г',
    price: '450 ₽',
  },
  {
    slug: 'tiramisu-limon',
    emoji: '🍰',
    name: 'Тирамису Лимон',
    weight: '200 г',
    price: '450 ₽',
  },
  {
    slug: 'tiramisu-matcha',
    emoji: '🍰',
    name: 'Тирамису Матча-юдзу',
    weight: '200 г',
    price: '450 ₽',
  },
  {
    slug: 'tiramisu-mak',
    emoji: '🍰',
    name: 'Тирамису Мак',
    weight: '200 г',
    price: '450 ₽',
  },
  {
    slug: 'cheesecake-sansebastian',
    emoji: '🎂',
    name: 'Чизкейк Сан Себастьян',
    weight: '1700 г',
    price: '2800 ₽',
  },
  {
    slug: 'cake-kartoshka',
    emoji: '🍫',
    name: 'Пирожное картошка',
    weight: '50 г',
    price: '120 ₽',
  },
]

function ProductCard({ product, photos }: { product: ProductData; photos: string[] }) {
  return (
    <div className="product-card group cursor-pointer flex flex-col">
      <PhotoCarousel photos={photos} name={product.name} emoji={product.emoji} />

      {product.badge && (
        <div className="inline-block tag-label text-brand-red border border-brand-red/30 bg-brand-red/5 px-3 py-1 rounded-pill mb-3 self-start">
          {product.badge}
        </div>
      )}

      <h3 className="font-sans text-base font-bold text-brand-dark mb-3 group-hover:text-brand-red transition-colors leading-snug">
        {product.name}
      </h3>

      <div className="flex gap-2 mb-4 flex-wrap">
        <span className="font-body text-xs text-brand-dark/50 bg-brand-beige px-2.5 py-1 rounded-pill">
          {product.weight}
        </span>
        {product.size && (
          <span className="font-body text-xs text-brand-dark/50 bg-brand-beige px-2.5 py-1 rounded-pill">
            ⌀ {product.size}
          </span>
        )}
      </div>

      <div className="mt-auto">
        {Array.isArray(product.price) ? (
          <div className="flex flex-col gap-1.5">
            {product.price.map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center">
                <span className="font-body text-xs text-brand-dark/50">{label}</span>
                <span className="font-sans text-base font-black text-brand-red">{value}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <span className="font-sans text-xl font-black text-brand-red">{product.price}</span>
            <button className="w-9 h-9 rounded-pill bg-brand-red/10 text-brand-red flex items-center justify-center hover:bg-brand-red hover:text-brand-cream transition-colors text-lg font-bold leading-none">
              +
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export function ProductsSection() {
  const products = PRODUCTS.map((p) => ({ product: p, photos: getPhotos(p.slug) }))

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
          {products.map(({ product, photos }) => (
            <ProductCard key={product.slug} product={product} photos={photos} />
          ))}
        </div>
      </div>
    </section>
  )
}
