# Yetkinlikler Sayfaları Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Altı yetkinlik sayfası ve bir liste sayfası (TR `/yetkinlikler`, EN `/en/capabilities`), yapısal veri, site haritası ve iç bağlantılarla.

**Architecture:** Mevcut Clean Architecture: `Capability` varlığı + `CapabilityRepository` portu (domain), use-case'ler (application), tipli statik içerik (infrastructure), `container.ts`'te bağlama. Sunum Atomic Design: yeni organizmalar + iki şablon; rotalar iki klasörde (`yetkinlikler` yalnız tr, `capabilities` yalnız en), tek ortak sayfa modülü.

**Tech Stack:** Next.js 16 (App Router, SSG), next-intl 4, TypeScript 5.9, CSS Modules, bun 1.4 (paket yöneticisi ve `bun test`).

**Spec:** `docs/superpowers/specs/2026-12-11-yetkinlikler-design.md`

## Global Constraints

- Paket yöneticisi bun: `bun add`, `bun run`, `bun test`; npm/yarn yok.
- Ton kurumsal ve sade. Yasak: "yaptırma", "uygun fiyat", "hemen teklif alın", sahte aciliyet, "neler yapıyorum" gibi konuşma dili başlıklar. Bölüm adları: TR "Kapsam", "Yaklaşım"; sayfa adı TR "Yetkinlikler", EN "Capabilities".
- Olgular yalnız mevcut proje içeriğinden (`src/core/infrastructure/content/projects/*`); uydurma müşteri, rakam, yorum yok.
- Konum: yapay zeka + insan onayı ve kalite; teknolojiler destekleyici satır.
- Her sayfanın metni kendine özgü; paragraf kopyası yok.
- Fiyat/paket/form yok; iletişim mevcut `Contact` bölümü.
- Adresler (slug'lar sabit):
  - web: `/yetkinlikler/web-gelistirme` · `/en/capabilities/web-development`
  - mobile: `/yetkinlikler/mobil-uygulama-gelistirme` · `/en/capabilities/mobile-app-development`
  - game: `/yetkinlikler/mobil-oyun-gelistirme` · `/en/capabilities/mobile-game-development`
  - desktop: `/yetkinlikler/masaustu-yazilim-gelistirme` · `/en/capabilities/desktop-app-development`
  - automation: `/yetkinlikler/yapay-zeka-otomasyonu` · `/en/capabilities/ai-automation`
  - ai-dev: `/yetkinlikler/yapay-zeka-ile-yazilim-gelistirme` · `/en/capabilities/ai-assisted-development`
- Kanıt projeleri: web → izly-app · mobile → hatim-app · game → out-of-office · desktop → hizir · automation → izly-app · ai-dev → izly-app, hizir, out-of-office, hatim-app.
- Hero görseli: ai-dev `log`, diğerleri `project`.
- Ana sayfada hizmet kartı sayısı dört kalır; ana sayfanın Contact metni değişmez.
- Sayfalar statik (SSG), okumalar `Promise.all` + `cache()`; 375px'te yatay taşma yok, dokunma hedefleri ≥ 44px, açık/koyu tema, `prefers-reduced-motion` saygısı.
- Her görevin sonunda `bun run lint` ve `bun run typecheck` temiz.

## Review Focus

1. Yetkinlik sayfasında dil değiştirici diğer dilin kendi slug'ına gider (TR `mobil-uygulama-gelistirme` → EN `mobile-app-development`), 404'e değil. → Task 1 (`capabilityAlternates`) ve Task 6 tarayıcı kontrolü.
2. Yanlış dil klasörü 404 verir: `/en/yetkinlikler/...`, `/capabilities`, `/yetkinlikler/mobile-app-development`. → Task 6 curl kontrolü.
3. Bilinmeyen slug yerelleştirilmiş 404 sayfasını gösterir. → Task 4 testi (`null`) ve Task 6 curl.
4. İçerikteki kanıt slug'ı projelerde yoksa derleme sessizce boş kart çizmez; içerik testi kırılır. → Task 2/3 testi.
5. 375px genişlikte yatay taşma yok; DeliveryLog hareketi reduced-motion'da durur. → Task 6 tarayıcı kontrolü.

---

### Task 1: Test altyapısı, domain varlığı, port ve yol yardımcıları

**Files:**
- Modify: `package.json` (devDependency `@types/bun`, script `"test": "bun test"`)
- Create: `src/core/domain/entities/capability.ts`
- Modify: `src/core/domain/entities/index.ts` (export), `src/core/domain/entities/service.ts` (`Service.capabilityId?: CapabilityId`)
- Modify: `src/core/domain/repositories/index.ts` (`CapabilityRepository`)
- Modify: `src/shared/config/site.ts`
- Test: `src/shared/config/site.test.ts`

**Interfaces:**
- Produces (`capability.ts`):
  ```ts
  export const CAPABILITY_IDS = ["web", "mobile", "game", "desktop", "automation", "ai-dev"] as const;
  export type CapabilityId = (typeof CAPABILITY_IDS)[number];
  export type CapabilityHeroVisual = { readonly kind: "project" } | { readonly kind: "log" };
  export interface CapabilityProof { readonly projectSlug: string; readonly note: string }
  export interface Capability {
    readonly id: CapabilityId;
    readonly slug: string;            // yerel slug
    readonly shortTitle: string;      // alt bilgi / bağlantı etiketi
    readonly title: { readonly lead: string; readonly accent: string };
    readonly hero: { readonly eyebrow: string; readonly title: string; readonly slogan: string; readonly summary: string; readonly visual: CapabilityHeroVisual };
    readonly deliverables: readonly Point[];   // "Kapsam", 4-6
    readonly proof: readonly CapabilityProof[]; // ≥1
    readonly approach: readonly Point[];        // "Yaklaşım", 4-5
    readonly stack: readonly string[];
    readonly faqs: readonly FaqItem[];          // 4-6
    readonly card: { readonly text: string };   // liste sayfası kartı
    readonly seo: SeoContent;
  }
  export interface CapabilitiesPageContent {
    readonly hero: { readonly eyebrow: string; readonly title: string; readonly intro: string };
    readonly labels: { readonly deliverables: string; readonly proof: string; readonly approach: string; readonly stack: string; readonly faq: string; readonly others: string; readonly viewProject: string; readonly details: string; readonly all: string };
    readonly faqIntro: SectionIntro;
    readonly contact: ContactContent;
    readonly seo: SeoContent;
  }
  ```
  (`Point` project.ts'ten, `FaqItem`, `SeoContent`, `SectionIntro`, `ContactContent` mevcut.)
- Produces (port): `interface CapabilityRepository { getCapabilities(locale: Locale): Promise<readonly Capability[]>; getCapabilitiesPage(locale: Locale): Promise<CapabilitiesPageContent> }`
- Produces (`site.ts`):
  - `capabilitiesPath(locale: Locale): string` → tr `"/yetkinlikler"`, en `"/en/capabilities"`
  - `capabilityPath(locale: Locale, slug: string): string` → tr `"/yetkinlikler/<slug>"`, en `"/en/capabilities/<slug>"`
  - `capabilityAlternates(slugs: Readonly<Record<Locale, string>>): Record<string, string>` → `languageAlternates((l) => capabilityPath(l, slugs[l]))` sonucu

- [ ] **Step 1:** `bun add -d @types/bun`; package.json'a `"test": "bun test"` ekle.
- [ ] **Step 2: Failing test** `src/shared/config/site.test.ts` (`import { expect, test } from "bun:test"`):
  ```ts
  test("capabilitiesPath per locale", () => {
    expect(capabilitiesPath("tr")).toBe("/yetkinlikler");
    expect(capabilitiesPath("en")).toBe("/en/capabilities");
  });
  test("capabilityPath per locale", () => {
    expect(capabilityPath("tr", "web-gelistirme")).toBe("/yetkinlikler/web-gelistirme");
    expect(capabilityPath("en", "web-development")).toBe("/en/capabilities/web-development");
  });
  test("capabilityAlternates maps each locale to its own slug", () => {
    expect(capabilityAlternates({ tr: "mobil-uygulama-gelistirme", en: "mobile-app-development" })).toEqual({
      tr: "https://eatalay.dev/yetkinlikler/mobil-uygulama-gelistirme",
      en: "https://eatalay.dev/en/capabilities/mobile-app-development",
      "x-default": "https://eatalay.dev/yetkinlikler/mobil-uygulama-gelistirme",
    });
  });
  ```
- [ ] **Step 3:** `bun test src/shared` → FAIL (fonksiyonlar yok).
- [ ] **Step 4:** Varlık, port ve üç yardımcıyı yaz. Yol öneki `DEFAULT_LOCALE` kuralını izler (mevcut `projectPath` gibi); segment adı `{ tr: "yetkinlikler", en: "capabilities" }` sabitinden gelir.
- [ ] **Step 5:** `bun test src/shared` → PASS; `bun run typecheck` temiz.
- [ ] **Step 6: Commit** `feat(capabilities): add capability entity, port and path helpers`

---

### Task 2: Türkçe içerik ve depo

**Files:**
- Create: `src/core/infrastructure/content/capabilities/{web,mobile,game,desktop,automation,ai-dev}/tr.ts` (her biri `export default` bir `Capability`)
- Create: `src/core/infrastructure/content/capabilities/page/tr.ts` (`CapabilitiesPageContent`)
- Modify: `src/core/infrastructure/content/types.ts` (`LocaleDictionary.capabilities`, `capabilitiesPage`), `content/tr.ts`, `content/en.ts`
- Create: `capabilities/*/en.ts` ve `capabilities/page/en.ts` iskelet olarak: metin TR'nin kopyası, `slug` alanları EN slug'ları. Derlemenin ve testin iki dilde çalışması için; metni Task 3 yazar.
- Modify: `src/core/infrastructure/repositories/static-content-repository.ts` (`CapabilityRepository` uygula)
- Modify: `content/tr.ts` hizmetlerine `capabilityId` (web-development→web, mobile-app→mobile, mobile-game→game, ai-automation→automation); `content/en.ts` aynı.
- Test: `src/core/infrastructure/content/capabilities.test.ts`

**Interfaces:**
- Consumes: Task 1 tipleri.
- Produces: `StaticContentRepository.getCapabilities(locale)`, `getCapabilitiesPage(locale)`.

- [ ] **Step 1: Failing test** `capabilities.test.ts` — iki dil için döngü (`for (const locale of LOCALES)`), dictionary'leri doğrudan import ederek:
  - `capabilities.map(c => c.id)` `CAPABILITY_IDS` ile aynı sırada.
  - slug'lar Global Constraints tablosundaki değerlere eşit (tablo testte sabit olarak).
  - her `proof[].projectSlug` o dilin `projects` listesinde var; `proof.length >= 1`.
  - `deliverables.length` 4–6, `approach.length` 4–5, `faqs.length` 4–6, faq id'leri sayfa içinde benzersiz.
  - `seo.title.length <= 65`, `seo.description.length` 120–160.
  - `hero.visual.kind === (id === "ai-dev" ? "log" : "project")`.
  - yasaklı ifadeler hiçbir metin alanında yok: `/yaptır|uygun fiyat|hemen teklif|neler yapıyorum/i` (nesneyi `JSON.stringify` edip ara).
  - hiçbir `deliverables[].text` / `approach[].text` başka bir yetkinlikte birebir tekrar etmiyor.
- [ ] **Step 2:** `bun test src/core/infrastructure` → FAIL.
- [ ] **Step 3:** TR içeriği yaz. Her sayfa için olguları ilgili proje dosyalarından al (`projects/<slug>/tr.ts`: hero, story, mechanics, architecture.stack, workflow). "Bu site" yalnız web sayfasının Kapsam metninde anılır. Liste sayfası `contact` metni "Bir fikriniz ya da iş teklifiniz varsa konuşalım" tonunda (`steps`, `inbox` alanları mevcut ContactContent şekliyle). Ton: Global Constraints.
- [ ] **Step 4:** Tipler, dictionary alanları, depo metodları; EN iskeleti.
- [ ] **Step 5:** `bun test` → PASS; lint + typecheck temiz.
- [ ] **Step 6: Commit** `feat(capabilities): add Turkish capability content`

---

### Task 3: İngilizce içerik

**Files:**
- Modify: `src/core/infrastructure/content/capabilities/*/en.ts`, `capabilities/page/en.ts`

- [ ] **Step 1:** Task 2 testi zaten EN'yi de kapsar; iskelet TR metni taşıdığı için ek bir dil testi ekle: EN metinlerinde Türkçe karakter yok (`/[çğışöüÇĞİŞÖÜ]/` — `Hızır` adı hariç tutulur; proje adları `projectSlug`'dan değil metinden geldiği için istisna listesi `["Hızır"]`).
- [ ] **Step 2:** `bun test` → FAIL (iskelette Türkçe var).
- [ ] **Step 3:** EN içeriğini yaz: çeviri değil, İngilizce okuyucu için yazılmış karşılık; olgular `projects/<slug>/en.ts`'ten.
- [ ] **Step 4:** `bun test` → PASS.
- [ ] **Step 5: Commit** `feat(capabilities): add English capability content`

---

### Task 4: Use-case'ler ve container

**Files:**
- Create: `src/core/application/use-cases/get-capability-page.ts`, `src/core/domain/capability-rules.ts`
- Modify: `src/core/di/container.ts`
- Test: `src/core/application/use-cases/get-capability-page.test.ts`, `src/core/domain/capability-rules.test.ts`

**Interfaces:**
- Consumes: `CapabilityRepository`, mevcut Profile/PageContent/Service/Project portları.
- Produces:
  ```ts
  // capability-rules.ts (saf)
  export function primaryCapabilityFor(projectSlug: string, capabilities: readonly Capability[]): Capability | null;
  // get-capability-page.ts
  export interface CapabilityPage {
    readonly locale: Locale; readonly profile: Profile; readonly content: PageContent;
    readonly services: readonly Service[]; readonly capabilities: readonly Capability[];
    readonly page: CapabilitiesPageContent; readonly capability: Capability;
    readonly proof: readonly { readonly project: Project; readonly note: string }[];
    readonly others: readonly Capability[];
    /** Diğer dilde aynı yetkinliğin slug'ı; hreflang ve dil değiştirici için. */
    readonly slugs: Readonly<Record<Locale, string>>;
  }
  export interface CapabilitiesPage { locale; profile; content; services; capabilities; page: CapabilitiesPageContent; projects: readonly Project[] }
  export class GetCapabilityPage { execute(locale: Locale, slug: string): Promise<CapabilityPage | null> }
  export class GetCapabilitiesPage { execute(locale: Locale): Promise<CapabilitiesPage> }
  export class ListCapabilitySlugs { execute(locale: Locale): Promise<readonly string[]> }
  ```
  `slugs` için use-case her iki dilin yetkinliklerini okur (`Promise.all` ile `LOCALES` üzerinden).
- Produces (container): `loadCapabilityPage(locale, slug)`, `loadCapabilitiesPage(locale)`, `loadCapabilitySlugs(locale)`, `loadPrimaryCapability(locale, projectSlug): Promise<Capability | null>` — hepsi `cache()`.

- [ ] **Step 1: Failing tests**
  - `primaryCapabilityFor`: izly-app → `web` (ilk sırada taşıyan ilk, ai-dev hariç); hizir → `desktop`; out-of-office → `game`; bilinmeyen → `null`; yalnız ai-dev'in taşıdığı bir slug → `null`.
  - `GetCapabilityPage` (sahte depo nesneleriyle): bilinmeyen slug → `null`; `mobile` için `proof[0].project.slug === "hatim-app"`; `others.length === 5` ve kendisini içermiyor; `slugs` → `{ tr: "mobil-uygulama-gelistirme", en: "mobile-app-development" }` (sahte depo iki dilde farklı slug döndürür).
  - `ListCapabilitySlugs("en")` → 6 EN slug.
- [ ] **Step 2:** `bun test src/core` → FAIL.
- [ ] **Step 3:** Uygula; container'da bağla.
- [ ] **Step 4:** `bun test` → PASS.
- [ ] **Step 5: Commit** `feat(capabilities): add capability use cases`

---

### Task 5: SEO yardımcıları ve site haritası

**Files:**
- Modify: `src/presentation/seo/metadata.ts` (`buildCapabilityMetadata(page: CapabilityPage): Metadata`, `buildCapabilitiesMetadata(page: CapabilitiesPage): Metadata`)
- Modify: `src/presentation/seo/structured-data.ts` (`buildCapabilityStructuredData(page: CapabilityPage)`, `buildCapabilitiesStructuredData(page: CapabilitiesPage)`)
- Modify: `src/app/sitemap.ts`
- Test: `src/presentation/seo/capability-seo.test.ts`

**Interfaces:** Consumes Task 1 yardımcıları, Task 4 `CapabilityPage`/`CapabilitiesPage`.

- [ ] **Step 1: Failing tests** (sabit bir `CapabilityPage` nesnesiyle):
  - metadata: `title.absolute === capability.seo.title`; `alternates.canonical` = mutlak yetkinlik adresi; `alternates.languages` = `capabilityAlternates(page.slugs)`; `openGraph.type === "website"`; `openGraph.locale` dil koduna göre.
  - JSON-LD `@graph`: bir `Service` (`serviceType === capability.title.lead + " " + capability.title.accent`, `provider["@id"] === siteConfig.url + "/#person"`, `areaServed` içinde `{ "@type": "Country", name: "Türkiye" }`, `url` sayfa adresi); bir `FAQPage` (soru sayısı = `capability.faqs.length`); bir `BreadcrumbList` 3 öğe (ana sayfa → liste → sayfa).
  - liste JSON-LD: `CollectionPage` + `ItemList` (`numberOfItems === 6`, sıralı adresler) + 2 öğeli `BreadcrumbList`.
  - JSON-LD `Service` ve sayfa, home'daki Person'ı `@id` ile anar; Person bu sayfada tekrar tanımlanmaz.
- [ ] **Step 2:** `bun test src/presentation` → FAIL.
- [ ] **Step 3:** Uygula. Site haritası: liste sayfası (iki dil, `priority: 0.9`, `weekly`) + altı yetkinlik × iki dil (`priority: 0.85`, `monthly`), her biri hreflang ile.
- [ ] **Step 4:** `bun test` → PASS.
- [ ] **Step 5: Commit** `feat(capabilities): add metadata, JSON-LD and sitemap entries`

---

### Task 6: Sayfalar: organizmalar, şablonlar, rotalar

**Files:**
- Create organizmalar (her biri `index.tsx` + `.module.css`): `CapabilityHero`, `CapabilityDeliverables`, `CapabilityProof`, `CapabilityApproach`, `CapabilityLinks`, `CapabilityGrid`
- Create şablonlar: `templates/CapabilityTemplate/index.tsx`, `templates/CapabilitiesTemplate/index.tsx`
- Create ortak rota modülü: `src/app/[locale]/_capabilities/routes.tsx` (`capabilityRoute(locale)` ve `capabilitiesRoute(locale)` fabrikaları: `generateStaticParams`, `generateMetadata`, sayfa bileşeni)
- Create rotalar: `src/app/[locale]/yetkinlikler/page.tsx`, `src/app/[locale]/yetkinlikler/[slug]/page.tsx`, `src/app/[locale]/capabilities/page.tsx`, `src/app/[locale]/capabilities/[slug]/page.tsx` — her biri fabrikadan `tr` ya da `en` ile üretilen dışa aktarımları yeniden verir ve `export const dynamicParams = false`.
- Modify: `content/messages/{tr,en}.json` (`Nav.capabilities`: "Yetkinlikler"/"Capabilities"; `Capabilities.*` arayüz etiketleri gerekirse)

**Interfaces:**
- Consumes: Task 4 `loadCapabilityPage`, `loadCapabilitiesPage`, `loadCapabilitySlugs`; Task 5 builders; mevcut `SiteHeader`, `SiteFooter`, `Faq`, `Contact`, `ProjectCard` + `toProjectCard`, `DeviceFrame`, `DeliveryLog` (`content.about.log`, `profile.avatar`), `Tag`, `Chip`, `DisplayHeading`, `SerifAccent`, `ButtonLink`.
- Şablon düzeni (spec "Sayfa içeriği" sırası): Hero → Kapsam → Kanıt → Yaklaşım → Teknolojiler (Tag listesi, Yaklaşım içinde ya da ayrı ince satır) → `Faq intro={page.faqIntro} items={capability.faqs}` → Diğer alanlar → `Contact content={page.contact}`.
- `SiteHeader localeHref={(l) => capabilityPath(l, page.slugs[l])}` (liste sayfasında `capabilitiesPath`).
- Hero H1 = `capability.hero.title`; `project` görselinde ilk kanıt projenin `hero.phones`'u `DeviceFrame` içinde + "Projeyi incele" bağlantısı; `log` görselinde `DeliveryLog`.
- Rota sayfası JSON-LD'yi mevcut düzenle (`<script type="application/ld+json">` + `serializeJsonLd`) basar; bilinmeyen slug → `notFound()`.

- [ ] **Step 1:** Organizmaları ve şablonları yaz; animasyon için mevcut ortak sınıflar (`animate-rise`, `stagger`, `lift` karşılıkları, globals.css'teki adlarla).
- [ ] **Step 2:** Rotaları yaz.
- [ ] **Step 3:** `bun run lint && bun run typecheck && bun test && bun run build` → hepsi temiz; build çıktısında `/tr/yetkinlikler`, `/en/capabilities` ve 12 yetkinlik yolu SSG (●).
- [ ] **Step 4: Rota doğrulaması** (standalone kopyası + `.claude/launch.json` "prod" önizlemesi, port 3100):
  ```bash
  for p in /yetkinlikler /yetkinlikler/web-gelistirme /en/capabilities /en/capabilities/ai-automation; do curl -s -o /dev/null -w "$p %{http_code}\n" localhost:3100$p; done   # hepsi 200
  for p in /en/yetkinlikler /capabilities /yetkinlikler/mobile-app-development /yetkinlikler/yok; do curl -s -o /dev/null -w "$p %{http_code}\n" localhost:3100$p; done   # hepsi 404
  ```
- [ ] **Step 5: Tarayıcı doğrulaması:** 375px, 768px ve geniş ekranda `document.documentElement.scrollWidth <= innerWidth`; açık/koyu tema; mobil sayfasında dil değiştirici `/en/capabilities/mobile-app-development`'e gider; ai-dev sayfasında DeliveryLog; konsolda hata yok; tek H1.
- [ ] **Step 6: Commit** `feat(capabilities): add capability pages and listing`

---

### Task 7: İç bağlantılar

**Files:**
- Modify: `organisms/ServiceCard/index.tsx` (`service.capabilityId` varsa "Ayrıntılar →" bağlantısı; bağlantı adresi prop olarak gelir: `detailsHref?: string`)
- Modify: `organisms/Services/index.tsx` (prop `capabilityHrefs: Partial<Record<CapabilityId, string>>`, `allHref: string`, `allLabel: string`; bölüm altında "Tüm yetkinlikler →")
- Modify: `organisms/SiteFooter/index.tsx` (`services` yerine `capabilities: readonly { label: string; href: string }[]` ve liste sayfası bağlantısı)
- Modify: `templates/HomeTemplate`, `PortfolioTemplate`, `ProjectTemplate`, `CapabilityTemplate`, `CapabilitiesTemplate` (yeni prop'lar; ana sayfa dışında header'daki "Hizmetler" → `capabilitiesPath(locale)`)
- Modify: use-case'ler `GetHomePage`, `GetPortfolioPage`, `GetProjectPage` → okuma modeline `capabilities` (alt bilgi için) ve `GetProjectPage` → `primaryCapability: Capability | null`
- Modify: `organisms/ProjectCta` (isteğe bağlı `capability?: { label: string; href: string }` bağlantısı)
- Test: `get-project-page.test.ts` (izly-app → `primaryCapability.id === "web"`)

- [ ] **Step 1: Failing test** `GetProjectPage` için `primaryCapability`.
- [ ] **Step 2:** `bun test` → FAIL.
- [ ] **Step 3:** Use-case alanları ve bileşen değişiklikleri.
- [ ] **Step 4:** `bun test`, lint, typecheck, build temiz. Yerelde: ana sayfadaki dört kartın "Ayrıntılar" bağlantısı doğru sayfaya gider; alt bilgide altı bağlantı + liste; Hızır sayfasında `desktop` bağlantısı; portfolyo header'ında "Hizmetler" liste sayfasına gider.
- [ ] **Step 5: Commit** `feat(capabilities): link capability pages from home, footer and projects`

---

### Task 8: Paylaşım görselleri, deploy kontrolü, belgeler

**Files:**
- Create: `src/app/[locale]/yetkinlikler/opengraph-image.tsx`, `[slug]/opengraph-image.tsx`, `src/app/[locale]/capabilities/opengraph-image.tsx`, `[slug]/opengraph-image.tsx` (ortak çizim `src/app/[locale]/_capabilities/og.tsx`; mevcut proje OG düzeni: başlık, slogan, kanıt projenin ekranı ya da log çizimi; `alt` = `capability.hero.title`)
- Modify: `.github/workflows/deploy.yml` (`YOLLAR`'a `/yetkinlikler /en/capabilities /yetkinlikler/mobil-uygulama-gelistirme`)
- Modify: `README.md` (mimari ağacında yeni klasörler, `bun test`)

- [ ] **Step 1:** OG dosyaları; `src/proxy.ts` matcher'ı `.*opengraph-image` zaten hariç tutuyor, değişiklik gerekmez.
- [ ] **Step 2:** `bun run build`; standalone ile `curl -s -o /dev/null -w "%{http_code} %{content_type}"` → `/tr/yetkinlikler/opengraph-image` ve `/en/capabilities/ai-automation/opengraph-image` için `200 image/png`; sayfa HTML'inde `og:image` bu adresi gösterir.
- [ ] **Step 3:** Deploy iş akışındaki "Paket çalışıyor mu" adımını yerelde aynı komutlarla koştur (YOLLAR döngüsü) → hepsi 200.
- [ ] **Step 4: Commit** `feat(capabilities): add share images and deploy health checks`
