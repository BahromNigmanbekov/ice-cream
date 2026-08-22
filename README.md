# Dolce Freddo

Muzqaymoq brendi uchun sayt. Next.js (App Router) + Tailwind + GSAP + Lenis.
Hozircha faqat o'zbek tilida.

## Ishga tushirish

```bash
npm install
npm run dev          # http://localhost:3000
```

Boshqa buyruqlar:

```bash
npm run build        # statik sayt yig'adi → out/
npm run admin        # mahsulotlar paneli → http://localhost:4000
```

## Sahifalar

| Yo'l | Nima |
|---|---|
| `/` | Bosh sahifa — hero, qadriyatlar, "Eng yaxshi tanlov" karuseli, raqamlar |
| `/mahsulotlar` | Kengayadigan panellar, turkum bo'yicha filtr |
| `/manzillar` | Do'konlar ro'yxati va xarita |
| `/biz-haqimizda` | Hikoya va galereya |
| `/franchayzing` | Shartlar va ariza formasi |
| `/aloqa` | Aloqa formasi |
| `/huquqiy` | Huquqiy ma'lumot |

## Admin panel

```bash
npm run admin
```

`http://localhost:4000` da ochiladi. Mahsulot qo'shish, tahrirlash, o'chirish,
tartibni almashtirish, rasm yuklash. Rasm avtomatik 900px gacha kichrayadi va
`.webp` ga o'giriladi.

Saqlaganda ikki narsa o'zgaradi:

- `src/content/products.js` qayta yoziladi
- rasm `public/images/products/` ga tushadi

**Panel git'ga tegmaydi.** Saqlagandan keyin o'zingiz commit qilasiz:

```bash
git add .
git commit -m "Yangi ta'm: pista"
git push
```

Panel faqat `127.0.0.1` ni tinglaydi va `next build` ga umuman aralashmaydi —
saytga chiqmaydi.

## Kontentni qo'lda tahrirlash

| Nima | Qayerda |
|---|---|
| Brend nomi, telefon, ijtimoiy tarmoq | `src/content/site.js` |
| Do'kon manzillari | `src/content/site.js` → `stores` |
| Mahsulotlar | `src/content/products.js` (yoki admin panel) |
| Ranglar va shrift | `tailwind.config.mjs`, `src/app/globals.css` |

## Formalar

Aloqa va franchayzing formalari serversiz ishlaydi. Haqiqiy pochtaga yuborish
uchun `.env.local` yarating:

```
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/SIZNING_ID
```

Bo'sh qoldirsangiz forma demo rejimida ishlaydi — tekshirish o'tadi, lekin
hech qayerga yuborilmaydi.

## Deploy

`next.config.mjs` da `output: "export"` yoqilgan, ya'ni `npm run build` toza
statik HTML chiqaradi (`out/`). Netlify, Vercel, Cloudflare Pages yoki oddiy
hosting — hammasi bo'ladi.

Netlify sozlamalari:

- Build command: `npm run build`
- Publish directory: `out`

Domenni ulash uchun Netlify bergan qiymatlarni registrator DNS panelida
`@` (A yozuv) va `www` (CNAME) ga qo'yasiz.

## Animatsiya haqida

- **Lenis** silliq scroll uchun. Sensorli qurilmalarda va
  `prefers-reduced-motion` yoqilganda o'chadi — telefonda native scroll
  yaxshiroq va kadr byudjeti GSAP ga qoladi.
- **GSAP + ScrollTrigger** pin, parallaks va reveal uchun.
- Har bir animatsiya `gsap.context` ichida yaratiladi, komponent o'chganda
  tozalanadi. Route o'zgarganda `ScrollTrigger.refresh()` chaqiriladi.
- `prefers-reduced-motion` har joyda hurmat qilinadi.

## Ma'lum cheklovlar

- Shriftlar `@fontsource-variable` orqali loyiha ichida saqlanadi. Tashqi
  so'rov yo'q, Google'ga bog'liqlik yo'q.
- Xarita OpenStreetMap iframe. Google Maps kerak bo'lsa `src/app/manzillar`
  ichida almashtiring — manzillar baribir HTML da qoladi, JS o'chsa ham
  ko'rinadi.
- Ikkinchi va uchinchi til (ru, en) hali qo'shilmagan. Barcha matn
  `src/content/` ichida, shuning uchun `next-intl` qo'shish qiyin bo'lmaydi.
