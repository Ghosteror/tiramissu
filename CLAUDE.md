# Tiramissu' — Brand Landing Site

## Project Overview
Лендинг-витрина бренда Tiramissu' (coffee & tiramisu). Аудитория — молодые городские жители, ценящие качество и эстетику.

## Stack
- Next.js 14 (App Router, `/src/app`)
- Tailwind CSS (кастомный конфиг ниже)
- TypeScript
- Framer Motion (для анимаций)

## Brand Identity (СТРОГО соблюдать!)

### Цвета
```
--brand-red:    #E8401C   /* основной акцент */
--brand-cream:  #FDF0EC   /* фон страницы */
--brand-dark:   #0D1F1C   /* тёмный текст и секции */
--brand-white:  #FFFFFF
--brand-beige:  #F5E6DF   /* вторичный фон карточек */
```

### Типографика
- Заголовки: font-weight 900, letter-spacing -1.5px до -2px
- Кнопки и теги: font-weight 500, uppercase + letter-spacing 0.5px
- Body: font-weight 400, line-height 1.7

### Форма / Shape Language
- Кнопки: ВСЕГДА border-radius: 9999px (pill shape)
- Карточки: border-radius: 16-20px
- Иллюстрации бренда: размещать на круглом фоне #E8401C
- НЕТ теням, НЕТ градиентам — только flat design

### Тон бренда
Тёплый, уверенный, немного игривый. Итальянский дух без пафоса.

## Файловая структура
```
src/
  app/
    layout.tsx        ← root layout + metadata
    page.tsx          ← главная страница (собирает секции)
    globals.css       ← CSS переменные + базовые стили
  components/
    Navbar.tsx
    HeroSection.tsx
    ProductsSection.tsx
    AboutSection.tsx
    GallerySection.tsx
    Footer.tsx
public/
  brand/
    logos/            ← .png логотипы из brand guide
    illustrations/    ← иллюстрации шефа, торта, etc.
    photos/           ← реальные фото продукта
```

## Brand Assets (в /public/brand/)
Логотипы доступны в нескольких вариантах:
- Тёмный фон: tiramissu на кремовом тексте (#FDF0EC)
- Светлый фон: tiramissu на красном (#E8401C) или тёмном
- Иконка: tmu' (аббревиатура) на красном круге
- Слоган: "coffee&tiramisu" всегда под полным логотипом

Иллюстрации (line-art стиль, цвет #E8401C на кремовом фоне):
- Шеф-повар с тирамису
- Рука с тортом
- Шеф обнимает торт

## Секции лендинга

### 1. Navbar
- Логотип слева
- Ссылки: Меню / О нас / Доставка
- CTA кнопка "Заказать" справа (pill, bg #E8401C)
- Sticky, фон #FDF0EC

### 2. Hero
- Крупный заголовок (48-72px, weight 900)
- Подзаголовок + две кнопки
- Справа: иллюстрация на круглом фоне #E8401C
- Фон секции: #FDF0EC

### 3. Products (3 карточки)
- Классический тирамису — 390₽
- Фирменный латте — 280₽  
- Тирамису с ягодами (новинка) — 430₽
- Карточки: белый фон, лёгкая граница

### 4. About (тёмная секция)
- Фон: #0D1F1C, текст: #FDF0EC
- Статистика: 4.9★ / 2000+ гостей / 12 позиций / 3 точки
- Иллюстрация справа

### 5. Gallery / Фото
- Сетка реальных фото продукта
- Фото: кусочки тирамису в фирменных розовых контейнерах

### 6. Footer
- Логотип + навигация + соцсети + копирайт

## Команды разработки
```bash
npm run dev      # запуск на localhost:3000
npm run build    # production сборка
npm run lint     # проверка кода
```

## Правила для Claude Code
1. ВСЕГДА проверяй цвета по brand palette выше
2. Новые компоненты → в /src/components/
3. Не использовать external UI библиотеки (shadcn, MUI и т.д.) — только Tailwind
4. Все тексты на русском языке
5. Изображения из /public/brand/ подключать через next/image
6. Каждый компонент — отдельный .tsx файл с именованным экспортом
