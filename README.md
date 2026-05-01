# Tiramissu' — Landing Site

## Быстрый старт

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Структура

```
src/
  app/
    layout.tsx       ← шрифты + metadata
    page.tsx         ← главная страница
    globals.css      ← CSS переменные + утилиты
  components/
    Navbar.tsx
    HeroSection.tsx
    ProductsSection.tsx
    AboutSection.tsx
    GallerySection.tsx  (+ Footer)

public/
  brand/
    logos/           ← положи сюда .png файлы из brand guide
    illustrations/   ← иллюстрации (101.jpg, 103.jpg и т.д.)
    photos/          ← реальные фото продукта
```

## Добавление реальных фото

1. Скопируй фото из проекта в `/public/brand/photos/`:
   - `product-1.jpg` — фото тирамису в контейнерах
   - и т.д.

2. В `GallerySection.tsx` раскомментируй блок с `<Image>` и удали плейсхолдер.

## Добавление логотипов

1. Скопируй файлы из проекта:
   - `03.png` → `/public/brand/logos/tiramissu-light.png`
   - `07.png` → `/public/brand/logos/tiramissu-red.png`
   - `102.jpg` → `/public/brand/logos/tmu-icon.jpg`

2. В `Navbar.tsx` раскомментируй `<Image>` вместо текстового логотипа.

## Цвета бренда

| Переменная | HEX | Использование |
|---|---|---|
| brand-red | `#E8401C` | Кнопки, акценты, иллюстрации |
| brand-cream | `#FDF0EC` | Фон страницы |
| brand-dark | `#0D1F1C` | Текст, тёмные секции |
| brand-beige | `#F5E6DF` | Вторичный фон |

## Полезные команды для Claude Code

```
"Добавь анимацию появления для карточек продуктов с помощью framer-motion"
"Сделай галерею прокручиваемой горизонтально на мобильных"
"Добавь секцию с отзывами клиентов между галереей и About"
"Подключи Telegram-кнопку в Navbar и Hero"
```
