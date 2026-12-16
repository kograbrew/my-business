# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

KOGRA is a kombucha producer focused on B2B wholesale (also sells retail to anyone) (bars, cafes, saunas, gyms, shops; Kyiv, Kharkiv, Berestyn, Uman). This repo holds the business brief, the website copy, and a one-page static site. There is no build system, package manager, linter or test suite. All content is in **Ukrainian**; keep new copy, comments and commit messages in Ukrainian.

## Files and how they relate

- [brief.md](brief.md) — source of truth for facts: products, flavours, composition, prices (60 UAH/bottle, minimum 24 pcs = 1 440 UAH), delivery rules, shelf life, tasting-set terms, response hours. Check it before writing any number or claim.
- [site-texts.md](site-texts.md) — full copy for the planned multi-block one-page site, in page order. `[уточнити]` marks items that must be confirmed before launch.
- [index.html](index.html), [styles.css](styles.css), [script.js](script.js) — the built one-page site, plain HTML/CSS/JS with no frameworks, implementing the Claude Design mockup «KOGRA Landing v9» (local copy and spec in `design/`, git-ignored; `design/design.md` describes it). Light theme only. Blocks: hero with the offer, menu, flavours and prices with the tasting set, partnerships, FAQ, contacts with a static map image of Berestyn (`images/map-berestyn.webp`, rendered from OpenStreetMap tiles, no address; static on purpose so visitors cannot zoom out to Russia), the request form, footer. Google Fonts are the only external dependency.
  - All paths must stay relative (no leading `/`): the site is served from `…github.io/my-business`, not the domain root. Preview through a local server (e.g. `python3 -m http.server` from the parent folder, then open `/my-business/`), since `file:` previews block some features.
  - The form (name, venue, type, city, phone, plus a wholesale mode with per-flavour quantities, min 24) does not send anything yet: `script.js` has a `TODO (Блок 9)` where sending goes. After a valid submit it shows a card with the phone and a «Зателефонувати» button.
  - Deliberate deviations from the mockup: the hero shows the new offer instead of «Пауза. Ковток. Насолода.»; the form heading is smaller and the mode switch stacks below 480px so nothing overflows.
- [slogans.py](slogans.py) — stdlib-only script that sends brief.md to a free OpenRouter model and prints raw JSON plus the reply.

Facts in index.html and site-texts.md must stay consistent with brief.md (the site focuses on B2B, but retail exists: 95 UAH/bottle for anyone; min 6 bottles, retail ships via Nova Poshta).

## Running the slogan script

```
python3 slogans.py                 # tries up to 10 free (":free") models in turn until one answers
python3 slogans.py <model-id>      # use one specific model
```

It reads `OPENROUTER_API_KEY` from a local `.env` (git-ignored; never commit or print it). The prompt tells the model not to invent prices.

## Бізнес

**Хто ми**
- KOGRA — виробництво й оптовий продаж комбучі для бізнесу, а також роздріб. Київ і Харків — основні міста, ще Берестин і Умань; по Україні доставляємо Новою Поштою.
- Головна пропозиція: м'яка комбуча (легка газація, свіжість, гарна пляшка), яку заклад може безкоштовно спробувати до закупівлі.

**Для кого сайт і головна дія**
- Фокус сайту — B2B: бари, кафе, фастфуд, бані й сауни, спортклуби, магазини. Роздріб теж є: купити може будь-хто, 95 грн/пляшка, мінімум 6 пляшок (наприклад, по 2 кожного смаку; смаки можна комбінувати), доставка роздрібу — Новою Поштою. Замовити можна в Instagram, Telegram або на пошту kograinfo@gmail.com.
- Головна дія — кнопка «Замовити дегустаційний набір» (форма: ім'я, заклад, тип, місто, телефон; заявка йде в Telegram). Друга дія — «Зробити оптове замовлення».

**Тон текстів**
- Українською, на «ви», дружньо, але по-діловому; просто й тепло, без канцеляриту й пафосу.
- Короткі речення, конкретика: цифри, умови, вигода для закладу.

**Послуги й ціни (тільки з brief.md)**
- Комбуча 0,33 л, три смаки: Класика, Жасмин (хіт), Каркаде. Опт 60 грн/пляшка, мінімум 24 шт (1 440 грн); роздріб 95 грн/пляшка, мінімум 6 шт, смаки можна поєднувати.
- Дегустаційний набір: 6 пляшок (по дві кожного смаку, коробка на 6), безкоштовно, один на заклад. У Києві доставка безкоштовна, в інші міста доставку НП оплачує отримувач.
- Доставка: Київ від 24 шт — своїм транспортом, безкоштовно; інші міста — Новою Поштою.
- Бонус тільки після дегустаційного набору: замовлення протягом 7 днів — +1 пляшка на кожні 12. Знижки 5% більше немає.
- Зберігання: 90 днів, у холодильнику +2…+6 °C. Працюємо щодня, відповідь на заявку 10:00–19:00 протягом 10 хвилин. Доставка 1–2 дні. Оплата безготівково на ФОП.

**Заборони**
- Не вигадувати ціни, знижки, адреси й відгуки. Якщо чогось немає в brief.md — спитати мене.
- Ключі з .env ніколи не виводити в чат чи лог і не вписувати в код.
- Без моєї згоди нічого не відправляти на GitHub (push, PR, issues).

## Сайт

- Односторінковий сайт бізнесу «KOGRA»: index.html, styles.css, script.js. Звичайний HTML, CSS і JavaScript, без фреймворків і збирання.
- Кольори й шрифти беремо тільки ті, що вже є в styles.css (змінні в `:root`). Нових не додаємо.
  - Фон #e2e0c9, світла картка #efeedd, поверхня (заглушки фото) #d6d6b4.
  - Текст і темні блоки #1a3536, акцент (кнопки, маркери, посилання) #223b24, акцент при наведенні #1a2e1c.
  - Світло-оливковий (лінії, рамки, світлі кнопки, плашки) #c0c99a.
  - Шрифти з Google Fonts: Unbounded 500/600 для заголовків, Commissioner 400/600/700 для тексту й кнопок, Cormorant Garamond 600 тільки для напису по колу логотипа.
- Тексти українською, тон як у brief.md: на «ви», дружньо й по-діловому, коротко, без канцеляриту й пафосу.
- Ціни, адреси й години роботи беремо тільки з brief.md, нічого не вигадуємо.
- Усе має нормально виглядати на телефоні: перевіряти на ширині 360 px, нічого не повинно вилазити за край екрана.
- Шляхи до файлів завжди відносні, без `/` на початку: сайт живе на `…github.io/my-business`.
- Анімації вимикаються при «зменшити рух» (`prefers-reduced-motion: reduce`): і в CSS, і в script.js. Виняток: напис «KOGRA · EST. 2025» навколо логотипа обертається завжди — так вирішила власниця, не чіпати.
- Картинки — у WebP, у папці images/, кожна до 300 КБ. Виняток: іконки вкладки (`favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`) і картинка прев'ю `og-image.jpg` (1200×630) — соцмережі й браузери не читають для них WebP.
- Виняток із відносних шляхів: `canonical`, Open Graph і JSON-LD у `<head>` мають повні адреси `https://kograbrew.github.io/my-business/…` (так вимагають соцмережі й Google). Якщо сайт переїде на свій домен — замінити їх усі.
- SEO в `<head>` (title, description, Open Graph, JSON-LD `Organization`) має збігатися зі сторінкою й brief.md: ціни, мінімуми, телефон, години. Адреси бізнесу немає навмисно, тому в розмітці немає `address`, а тип — `Organization`, не `LocalBusiness`. Змінили факт на сторінці — міняємо й у JSON-LD. Оригінали лежать в assets/ (не в git). Кожному <img> — width, height і alt; нижче першого екрана — loading="lazy".
