# OfficeHub

## Türkçe

### Proje Hakkında

OfficeHub, Neon Apps Academy’deki ilk onboarding günlerinde geliştirdiğim bir iç dashboard prototipidir. Projenin çıkış noktası oldukça basitti: ofisteki insanları daha yakından tanımak. İlk günlerde ekip arkadaşlarının isimlerini, departmanlarını, burçlarını ve kullandıkları araçları topladım. Sonra bu fikir, küçük küçük büyüyerek authentication, role-based navigation, onboarding, employee explorer, analytics, CSV işlemleri ve announcements modüllerini içeren daha kapsamlı bir frontend projesine dönüştü.

Bu repoya bugün baktığımda şunu rahatlıkla söyleyebilirim: proje tasklerin büyük kısmını karşılıyor ve artık kendi içinde daha tutarlı bir hale geldi. Özellikle daha önce boşta duran `members` verisi ile `StaffCard` bileşeni artık aktif olarak kullanılıyor; yani projeye bakan biri “bunlar neden var?” diye sorduğunda cevap çok daha net.

### Task Durumu

Proje genel olarak iyi durumda. `npm run lint` ve `npm run build` sorunsuz çalışıyor.

Tamamlanan ana başlıklar:

- Next.js, TypeScript, ESLint ve Tailwind kurulumu
- Zod ile merkezi env kontrolü ve fail-fast yapı
- Login sayfası, form validasyonu, show password, focus yönetimi ve forgot password dialog
- Zustand tabanlı auth store, protected layout, logout ve role-based sidebar
- Header içindeki user profile dropdown
- Dashboard tarafında stats, activity feed, breadcrumb ve quick actions
- Multi-step onboarding akışı, progress bar, URL sync ve CSV export
- JSONPlaceholder üzerinden API tabanlı employee explorer
- Search, debounce, sorting, pagination, empty state, manual refetch, offline alert ve batch delete
- Announcements listesi, detail sayfası, loading, notFound ve metadata akışı
- Theme switching ve hydration mismatch önlemleri

### Sonradan Eklenen ve Projeyi Daha Anlamlı Yapan Şeyler

Tasklerden sonra projeyi daha savunulabilir hale getirmek için birkaç önemli ekleme yaptım:

- `/admin` sayfasını ekledim. Böylece ilk gün toplanan statik ofis üyesi verisi doğrudan ürün içinde görünür oldu.
- `members` datasını `StaffCard` ile bağladım ve kartlarda role ile tech stack bilgisini göstermeye başladım.
- `/admin` ile `/employees` sayfalarının farkını netleştirdim:
  - `/admin` statik ofis dizini
  - `/employees` API tabanlı employee explorer

### Teknoloji Yığını

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Zustand
- TanStack Query
- Zod
- React Hook Form
- next-themes
- Axios
- Lucide React
- JSONPlaceholder API

### Ana Sayfalar

| Sayfa | Açıklama |
|---|---|
| `/login` | Mock authentication akışını gösteren giriş ekranı |
| `/home` | Duyurular, istatistikler, aktif projeler ve activity feed içeren dashboard |
| `/employees` | API’den gelen çalışan verilerini filtreleme, sıralama, pagination ve analytics ile gösteren ekran |
| `/admin` | İlk gün taskinden gelen statik ofis üyesi dizini |
| `/onboarding` | 3 adımlı onboarding akışı ve CSV export |
| `/announcements` | Duyuru listesi ve server-rendered detay akışı |

### Özellik Haritası

#### Authentication ve Roller

Login sayfası `react-hook-form` ve Zod ile kuruldu. Şirket mail doğrulaması, parola kuralları, show password, loading state, invalid credentials toast ve forgot password dialog bu tarafta yer alıyor. Auth state Zustand ile persist ediliyor.

#### Dashboard

Home sayfasında announcements, active projects, stats, quick actions, breadcrumb ve activity feed bulunuyor. Theme switcher da layout seviyesinde çalışıyor.

#### Human API ve Admin Paneli

Bu bölüm, projenin çıkış fikrini taşıyor. Görüşülen 30 ekip arkadaşının isim, departman, rol, tech stack ve burç bilgileri statik olarak tutuluyor. Bu veri şimdi `/admin` sayfasında responsive grid içinde gösteriliyor.

#### Employees

Bu sayfada JSONPlaceholder’daki `/users` ve `/posts` verileri birleştirilerek 1000+ kayıt üretiliyor. Sonrasında search highlighting, debounce, sorting, pagination, CSV upload, zodiac analytics, manual refetch, offline alert, scroll-to-top ve batch delete gibi özellikler devreye giriyor.

#### Onboarding

Onboarding akışı 3 adımdan oluşuyor. Merkezde bir geçiş mantığı var, validasyon adım bazlı çalışıyor, URL sync sayesinde refresh sonrası step kaybolmuyor ve final submitte CSV export alınıyor.

#### Announcements

Announcements tarafında liste ve detay sayfası var. Detail page server component olarak çalışıyor; `generateMetadata`, `loading.tsx`, `notFound()` ve back-to-feed davranışı da mevcut.

### Demo Hesapları

Bu hesaplar tamamen demo amaçlı mock hesaplardır:

```text
Admin:    admin@neonapps.com    / Neon@1234
Employee: employee@neonapps.com / Neon@1234
Guest:    guest@neonapps.com    / Neon@1234
```

### Proje Yapısı

```text
src/
|-- app/
|   |-- (protected)
|   |   |-- admin
|   |   |-- announcements
|   |   |-- employees
|   |   |-- home
|   |   `-- onboarding
|   `-- login
|-- components/
|   |-- dashboard
|   |-- employees
|   |-- layout
|   |-- onboarding
|   |-- shared
|   `-- ui
|-- config
|-- constants
|-- hooks
|-- lib
|-- services
|-- stores
`-- types
```

### Ortam Değişkenleri

Proje köküne bir `.env.local` dosyası ekleyebilirsin:

```bash
NEXT_PUBLIC_API_URL=https://jsonplaceholder.typicode.com
NEXT_PUBLIC_API_BASE_URL=https://jsonplaceholder.typicode.com
NEXT_PUBLIC_APP_NAME=OfficeHub
```

### Nasıl Çalıştırılır

```bash
npm install
npm run dev
```

### Kontroller

```bash
npm run lint
npm run build
```
---

## English

### About the Project

OfficeHub is an internal dashboard prototype I built during my first onboarding days at Neon Apps Academy. It started with a simple idea: get to know people in the office better. In the first days, I collected teammate information such as name, department, zodiac sign, and working stack. From there, the project gradually grew into a broader frontend exercise with authentication, role-based navigation, onboarding, an employee explorer, analytics, CSV utilities, and announcements.

Looking at the repository now, I can say the project covers most of the requested tasks and feels much more consistent than before. In particular, the `members` dataset and the `StaffCard` component are no longer sitting around unused; they are now part of the actual product flow.

### Task Status

The project is in a solid state overall. Both `npm run lint` and `npm run build` pass successfully.

Main areas that are implemented:

- Next.js, TypeScript, ESLint, and Tailwind setup
- Centralized environment validation with Zod and fail-fast behavior
- Login page, form validation, show password, focus management, and forgot password dialog
- Zustand-based auth store, protected layout, logout, and role-based sidebar
- Header profile dropdown
- Stats, activity feed, breadcrumb, and quick actions on the dashboard
- Multi-step onboarding flow, progress bar, URL sync, and CSV export
- API-based employee explorer using JSONPlaceholder
- Search, debounce, sorting, pagination, empty states, manual refetch, offline alert, and batch delete
- Announcements list, detail page, loading state, notFound flow, and metadata handling
- Theme switching and hydration mismatch prevention

### Things Added Later to Make the Project Stronger

After the initial task work, I added a few pieces that made the project easier to defend and easier to understand:

- I added an `/admin` page so the original static office-member dataset is now visible in the actual product.
- I connected `members` to `StaffCard` and expanded the cards so they show both role and tech stack.
- I made the distinction between `/admin` and `/employees` much clearer:
  - `/admin` is the static office directory
  - `/employees` is the API-based employee explorer

### Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Zustand
- TanStack Query
- Zod
- React Hook Form
- next-themes
- Axios
- Lucide React
- JSONPlaceholder API

### Main Routes

| Route | Description |
|---|---|
| `/login` | Mock authentication entry screen |
| `/home` | Dashboard with announcements, stats, active projects, and activity feed |
| `/employees` | API-driven employee screen with filtering, sorting, pagination, and analytics |
| `/admin` | Static office-member directory from the original day-one task |
| `/onboarding` | Three-step onboarding flow with CSV export |
| `/announcements` | Announcement list and server-rendered detail flow |

### Feature Overview

#### Authentication and Roles

The login page is built with `react-hook-form` and Zod. It includes company email validation, password rules, show password behavior, loading states, invalid-credentials toast messaging, and a forgot-password dialog. Auth state is persisted with Zustand.

#### Dashboard

The home page contains announcements, active projects, stats, quick actions, breadcrumb navigation, and an activity feed. Theme switching is also integrated into the layout.

#### Human API and Admin Panel

This part carries the original idea of the project. The static office directory contains 30 teammates with name, department, role, tech stack, and zodiac information. That dataset is now displayed inside `/admin` with a responsive card grid.

#### Employees

This page combines `/users` and `/posts` from JSONPlaceholder to produce 1000+ records. On top of that, it adds search highlighting, debounce, sorting, pagination, CSV upload, zodiac analytics, manual refetch, offline alert, scroll-to-top, and batch delete behavior.

#### Onboarding

The onboarding flow has 3 steps. It uses a central transition logic, step-based validation, URL synchronization so refreshes do not reset the current step, and CSV export at the end.

#### Announcements

The announcements area includes a list page and a detail page. The detail page works as a server component and also includes `generateMetadata`, `loading.tsx`, `notFound()`, and a back-to-feed interaction.

### Demo Accounts

These are mock accounts used only for demonstrating role-based flows:

```text
Admin:    admin@neonapps.com    / Neon@1234
Employee: employee@neonapps.com / Neon@1234
Guest:    guest@neonapps.com    / Neon@1234
```

### Project Structure

```text
src/
|-- app/
|   |-- (protected)
|   |   |-- admin
|   |   |-- announcements
|   |   |-- employees
|   |   |-- home
|   |   `-- onboarding
|   `-- login
|-- components/
|   |-- dashboard
|   |-- employees
|   |-- layout
|   |-- onboarding
|   |-- shared
|   `-- ui
|-- config
|-- constants
|-- hooks
|-- lib
|-- services
|-- stores
`-- types
```

### Environment Variables

You can create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_API_URL=https://jsonplaceholder.typicode.com
NEXT_PUBLIC_API_BASE_URL=https://jsonplaceholder.typicode.com
NEXT_PUBLIC_APP_NAME=OfficeHub
```

### How To Run

```bash
npm install
npm run dev
```

### Checks

```bash
npm run lint
npm run build
```
