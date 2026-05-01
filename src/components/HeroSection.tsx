export function HeroSection() {
  return (
    <section className="bg-brand-cream min-h-[90vh] flex items-center">
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        {/* Текстовая часть */}
        <div>
          {/* Тег */}
          <div className="inline-flex items-center gap-2 bg-brand-red/10 text-brand-red px-4 py-2 rounded-pill mb-8">
            <span className="tag-label">🍰 авторская кондитерская</span>
          </div>

          {/* Заголовок */}
          <h1 className="heading-hero font-sans text-5xl md:text-7xl text-brand-dark mb-6">
            Десерты<br />
            с{' '}
            <em className="text-brand-red not-italic">душой</em>
            <br />и вкусом
          </h1>

          {/* Подзаголовок */}
          <p className="font-body text-base text-brand-dark/60 mb-10 leading-relaxed max-w-sm">
            Авторские тарты, тирамису и чизкейки.
            Каждый десерт — с оригинальным вкусом и любовью к деталям.
          </p>

          {/* Кнопки */}
          <div className="flex items-center gap-4 flex-wrap">
            <button className="btn-primary">
              Смотреть меню
            </button>
            <button className="btn-ghost">
              Наш story
            </button>
          </div>

          {/* Быстрые факты */}
          <div className="flex gap-8 mt-14 pt-8 border-t border-brand-dark/10">
            {[
              { num: '4.9★', label: 'рейтинг' },
              { num: '2000+', label: 'гостей/мес' },
              { num: '12+', label: 'позиций' },
            ].map(({ num, label }) => (
              <div key={label}>
                <div className="font-sans text-xl font-black text-brand-dark">{num}</div>
                <div className="font-body text-xs text-brand-dark/50 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Визуальная часть */}
        <div className="flex justify-center items-center relative">
          <div className="brand-circle w-72 h-72 md:w-96 md:h-96 relative">
            <div className="text-brand-cream/20 font-sans font-black text-[100px] md:text-[130px] leading-none select-none">
              t'u
            </div>
          </div>

          {/* Плавающая карточка */}
          <div className="absolute -bottom-4 left-0 bg-brand-white rounded-card p-4 border border-brand-dark/[0.06]">
            <div className="tag-label text-brand-dark/50 mb-1">сегодня в меню</div>
            <div className="font-sans text-sm font-bold text-brand-dark">Тирамису авторский 🍰</div>
            <div className="font-body text-xs text-brand-red mt-0.5">420 ₽ · Новинка</div>
          </div>
        </div>

      </div>
    </section>
  )
}
