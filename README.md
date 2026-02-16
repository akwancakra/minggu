# Minggu Landing Page

Landing page modern berbasis SvelteKit untuk produk edukasi **Minggu**.  
Project ini berisi halaman marketing single-page dengan komposisi section modular, preview dashboard interaktif, dan styling berbasis Tailwind CSS v4.

## Overview

- Framework: SvelteKit 2 + Svelte 5
- Bundler: Vite 7
- Styling: Tailwind CSS v4 (`@tailwindcss/vite`)
- UI primitives: bits-ui / shadcn-svelte style components
- Language: TypeScript
- Scope saat ini: frontend-only (tanpa route API/backend)

## Fitur Utama

- Landing page section-based dari `src/lib/sections`.
- Navbar floating dengan behavior scroll (show/hide berdasarkan arah scroll).
- Reveal animation untuk banyak section saat masuk viewport.
- Preview dashboard sebagai komponen Svelte (`DashboardPreview`) di section dashboard.
- Asset lokal untuk partner logos dan integrations icons.
- Dukungan dark mode theme token via `src/app.css`.

## Halaman & Komposisi Section

Route utama: `src/routes/+page.svelte`

Urutan section saat render:

1. `MingguPromoBar`
2. `MingguNavbar`
3. `MingguBackgroundDecor`
4. `HeroSection`
5. `LearningDashboardSection`
6. `PartnersSection`
7. `FeaturesSection`
8. `AiTutoringSection`
9. `IntegrationsSection`
10. `TestimonialsSection`
11. `FinalCtaSection`
12. `MingguFooter`

## Tech Stack

Dependensi inti (lihat `package.json`):

- `@sveltejs/kit`
- `svelte`
- `vite`
- `tailwindcss`
- `@tailwindcss/vite`
- `@lucide/svelte`
- `bits-ui`
- `svelte-check`
- `typescript`

## Struktur Folder (Aktual)

```text
minggu/
├─ docs/
├─ src/
│  ├─ lib/
│  │  ├─ actions/
│  │  │  └─ reveal-on-view.ts
│  │  ├─ components/
│  │  │  ├─ DashboardPreview.svelte
│  │  │  └─ ui/...
│  │  ├─ hooks/
│  │  ├─ content/
│  │  ├─ sections/
│  │  │  ├─ dashboard-page.html
│  │  │  ├─ LearningDashboardSection.svelte
│  │  │  └─ ...section lain
│  │  └─ utils.ts
│  ├─ routes/
│  │  ├─ +layout.svelte
│  │  └─ +page.svelte
│  ├─ app.css
│  ├─ app.d.ts
│  └─ app.html
├─ static/
│  ├─ images/
│  │  ├─ dashboard.png
│  │  ├─ icons/
│  │  └─ partners/
│  └─ fonts/
├─ package.json
├─ svelte.config.js
├─ tsconfig.json
└─ vite.config.ts
```

## Prerequisites

- Node.js 20+ (LTS direkomendasikan)
- npm 10+

## Quick Start

```powershell
git clone https://github.com/akwancakra/minggu.git
cd minggu
npm install
npm run dev
```

Default local URL:

- `http://localhost:5173`

## NPM Scripts

- `npm run dev`  
  Menjalankan development server.

- `npm run check`  
  Sinkronisasi SvelteKit + type/diagnostic check (`svelte-check`).

- `npm run check:watch`  
  Mode watch untuk diagnostic check.

- `npm run build`  
  Build production.

- `npm run preview`  
  Preview hasil build production.

## Styling & Design Notes

- Global styles dan theme tokens ada di `src/app.css`.
- Utility custom yang tersedia:
  - `reveal-on-view` animation classes
  - `no-scrollbar`
  - marquee animation utilities
- Font heading menggunakan `MuseoModerno` dari `static/fonts`.

## Dashboard Preview Notes

Section dashboard (`LearningDashboardSection`) menampilkan komponen:

- `src/lib/components/DashboardPreview.svelte`

Karakteristik:

- Embedded preview dalam wrapper ratio (bukan full app page).
- Scroll internal aktif saat konten lebih tinggi dari viewport preview.
- Scrollbar disembunyikan (`no-scrollbar`).
- Styling dark UI dengan accent color mengikuti token `--primary`.

Source referensi awal konversi:

- `src/lib/sections/dashboard-page.html`

## Assets

- Integrations icons: `static/images/icons`
- Partner logos: `static/images/partners`
- Dashboard screenshot: `static/images/dashboard.png`

## Dokumentasi Tambahan

- `docs/project-initialization.md`
- `docs/project-structure.md`  
  Catatan: sebagian isi docs lama bisa tertinggal dibanding struktur kode aktual.
- `docs/tech-stack.md`

## Credits

- Name: Akwan Cakra Tajimalela
- GitHub: https://github.com/akwancakra
- LinkedIn: https://www.linkedin.com/in/akwan-cakra-tajimalela/
- Email: wanprojects20@gmail.com
