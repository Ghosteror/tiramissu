export function AboutSection() {
  const stats = [
    { num: '4.9★', label: 'рейтинг в отзывах' },
    { num: '2 000+', label: 'гостей каждый месяц' },
    { num: '12+', label: 'позиций в меню' },
    { num: '100%', label: 'ручная работа' },
  ]

  return (
    <section id="о нас" className="bg-brand-dark py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Текст */}
          <div>
            <div className="tag-label text-brand-red mb-4">Наш story</div>
            <h2 className="heading-section font-sans text-4xl md:text-5xl text-brand-cream mb-6">
              Мы — про вкус,<br />
              а не про тренды
            </h2>
            <p className="font-body text-base text-brand-cream/60 leading-relaxed mb-4 max-w-md">
              Tiramiss'u — авторская кондитерская из любви к итальянскому
              кондитерскому делу. Никакого лишнего сахара, никакой спешки.
            </p>
            <p className="font-body text-base text-brand-cream/60 leading-relaxed mb-10 max-w-md">
              Только честный продукт с оригинальным вкусом — тот самый,
              за которым хочется возвращаться.
            </p>

            {/* Статистика */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ num, label }) => (
                <div
                  key={label}
                  className="bg-brand-cream/5 rounded-card p-5 border border-brand-cream/[0.06]"
                >
                  <div className="font-sans text-2xl font-black text-brand-red">{num}</div>
                  <div className="font-body text-xs text-brand-cream/50 mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Визуальная часть */}
          <div className="flex justify-center items-center">
            <div className="brand-circle w-72 h-72">
              <div className="text-center">
                <div className="font-sans text-5xl font-black text-brand-cream/20 leading-none">
                  t'u
                </div>
                <div className="font-body text-sm text-brand-cream/40 mt-2">
                  авторская кондитерская
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
