# "Yetkinlikler" sayfaları: tasarım

Tarih: 2026-12-11 · Durum: onay bekliyor

Kontrolden sonra benim verdiğim kararlar "Teknik tasarım" altında işaretli: hero görsel türü, iletişim metni, ana sayfa kartları ve alt bilgi, proje → alan bağlantısı, "bu site" kanıtı.

## Amaç ve neden

eatalay.dev şu an Google'da yalnız marka adıyla ve proje adlarıyla çıkıyor (`site:eatalay.dev`: ana sayfa, portfolyo, proje sayfaları). Bir alanda yetkin bir geliştirici arayan biri ("mobil uygulama geliştirici", "yapay zeka ile uygulama geliştirme", "Unity mobil oyun geliştirme") için gösterilecek bir sayfa yok; hizmetler yalnız ana sayfadaki dört kartta, ayrı adresleri yok.

Emrah bağımsız bir geliştirici. Bu sayfalar bir ajansın "yaptırma" sayfaları değil: her biri bir alanda ne üretebildiğini **kendi ürünleriyle** gösterir. Okuyan, gördüğünü beğenirse iş teklifiyle gelir.

**Kitle:** Türkiye'deki işletme sahipleri ve girişimciler, yazılım geliştirtmek isteyenler, yapay zekayla geliştirme yapmak isteyenler, oyun yapmak isteyenler. İngilizce sürüm aynı içeriğin karşılığıdır.

**Başarı:** her sayfa kendi alanındaki geliştirici aramalarında dizine girer ve gösterim alır (Search Console → Performans); okuyan iletişime geçer.

## Hedefler

- Altı alan sayfası ve bir liste sayfası, Türkçe ve İngilizce.
- Her sayfa kendi arama kalıbına göre yazılmış başlık, açıklama ve içerikle.
- Her sayfada en az bir gerçek proje kanıt olarak.
- Ana sayfa kartları, alt bilgi ve proje sayfalarından bu sayfalara iç bağlantı.
- Yapısal veri (Service, FAQPage, BreadcrumbList), site haritası, hreflang, paylaşım görseli.

## Hedef olmayanlar

- Fiyat, paket, "teklif al" formu. İletişim mevcut görüşme bölümüyle (Contact) olur.
- Blog/yazılar (ayrı iş).
- CMS. İçerik mevcut düzende, tipli statik dosyalarda.

## Kaçınılacaklar (çalışsa bile başarısızlık sayılır)

- Ajans ya da gündelik dil: "yaptırma", "uygun fiyat", "hemen teklif alın", sahte aciliyet; "neler yapıyorum" gibi konuşma dili başlıklar. Ton kurumsal ve sade.
- Uydurma kanıt: olmayan müşteri, rakam, yorum. Yalnız projelerin mevcut içeriğinde geçen olgular.
- Teknoloji listesi öne çıkarmak: konum "yapay zeka + insan onayı, kalite"; teknolojiler destekleyici satır olarak kalır.
- Aynı paragrafı altı sayfaya kopyalamak (ince/kopya içerik "tarandı ama dizine eklenmedi"ye düşer). Her sayfanın metni kendine özgü.

## Sayfalar ve adresler

| id | TR adresi | EN adresi | Ana arama kalıbı (TR) | Kanıt projeler |
|---|---|---|---|---|
| web | `/yetkinlikler/web-gelistirme` | `/en/capabilities/web-development` | web uygulaması / SaaS geliştirme, Next.js geliştirici | izly app (bu site metinde anılır) |
| mobile | `/yetkinlikler/mobil-uygulama-gelistirme` | `/en/capabilities/mobile-app-development` | mobil uygulama geliştirici, Expo React Native | Hatim App |
| game | `/yetkinlikler/mobil-oyun-gelistirme` | `/en/capabilities/mobile-game-development` | Unity mobil oyun geliştirme | Son Mesai |
| desktop | `/yetkinlikler/masaustu-yazilim-gelistirme` | `/en/capabilities/desktop-app-development` | masaüstü uygulama geliştirme, Rust Tauri | Hızır |
| automation | `/yetkinlikler/yapay-zeka-otomasyonu` | `/en/capabilities/ai-automation` | yapay zeka otomasyonu, AI ajanları, MCP | izly app |
| ai-dev | `/yetkinlikler/yapay-zeka-ile-yazilim-gelistirme` | `/en/capabilities/ai-assisted-development` | yapay zeka ile yazılım/uygulama geliştirme | dört projenin hepsi |

Liste sayfası: `/yetkinlikler` · `/en/capabilities`.

Sayfa adı/menü etiketi: TR "Yetkinlikler", EN "Capabilities".

## Yaklaşımlar

1. **Arama niyetine göre 6 sayfa + liste (seçilen).** Her sayfa bir arama kalıbına karşılık gelir; dört kitlenin her biri için bir giriş kapısı.
2. Mevcut 4 hizmet kartını sayfaya açmak. Daha az iş, ama masaüstü ve "yapay zekayla geliştirme" arayan karşılıksız kalır.
3. Sayfa yerine blog. Sıralama aylar sürer, bir alanı tanıtan sayfanın yerini tutmaz; sonradan eklenebilir.

İlk taslaktaki "yaptırma" adresleri ve ardından önerilen "neler yapıyorum" adı profesyonel bulunmadı; Emrah'ın yönlendirmesiyle ad "Yetkinlikler" oldu.

## Sayfa içeriği (her alan sayfası)

Yukarıdan aşağı:

1. **Üst bölüm (hero):** alanın adı (H1, arama kalıbını içerir), tek cümlelik söz, 2-3 cümle özet, bir görsel ve "Konuşalım" düğmesi. Görsel iki türden biri: `project` (ilk kanıt projenin ekranları, cihaz çerçevesinde, yanında "Projeyi incele") ya da `log` (mevcut DeliveryLog: ajanlar üretir, insan onaylar). ai-dev sayfası `log` kullanır, diğerleri `project`.
2. **Kapsam:** 4-6 madde (başlık + kısa metin). Örn. mobil: tek kod tabanından iOS/Android/web, mağaza yayını, çevrimdışı çalışma, bildirim…
3. **Kanıt:** bu alandaki projelerin kartları (mevcut ProjectCard) ve her biri için bu alanla ilgili 1-2 cümle "bu projede yapılanlar".
4. **Yaklaşım:** bu alana özgü 4-5 adım; ajanların ve insan onayının yeri. Ortak süreç bileşeni (ProcessVisual) varsa yeniden kullanılır.
5. **Teknolojiler:** etiket listesi (destekleyici, tek satır).
6. **Sık sorulan sorular:** alana özgü 4-6 soru (mevcut Faq bileşeni). FAQPage yapısal verisi bunlardan.
7. **Diğer alanlar:** öteki beş sayfaya bağlantı (iç bağlantı).
8. **İletişim:** mevcut Contact bölümü (15 dk görüşme), metin "fikrin ya da iş teklifin varsa konuşalım" tonunda.

**İletişim metni:** Contact bileşeni içeriği prop olarak alır; alan sayfaları kendi `contact` metnini (liste sayfası sözlüğünden) verir. Ana sayfanın onaylı metni değişmez.

**Liste sayfası:** kısa giriş (bağımsız geliştirici, yapay zeka + insan onayı), altı alanın kartı (başlık, bir cümle, kanıt projenin küçük görseli, bağlantı), ortak süreç, iletişim.

Metinler TR ve EN ayrı yazılır (çeviri kokusu olmadan); olgular yalnız mevcut proje içeriğinden alınır.

## Teknik tasarım

Mevcut Clean Architecture ve Atomic Design düzenine uyar.

**Domain** (`src/core/domain/entities/capability.ts`): `Capability` varlığı — `id`, `slug` (yerel), `shortTitle`, `title {lead, accent}`, `hero {eyebrow, title, slogan, summary}`, `deliverables: Point[]`, `proof: {projectSlug, note}[]`, `approach: Point[]`, `stack: string[]`, `faqs: FaqItem[]`, `card {text}` (liste sayfası için), `seo: SeoContent`. `CapabilityId` birleşimi altı id'yi tutar; yerel slug'lar id'den türetilmez, içerikte durur.

**Port:** `CapabilityRepository.getCapabilities(locale)`. `StaticContentRepository` uygular; `LocaleDictionary`'ye `capabilities` ve `capabilitiesPage` (liste sayfası metni) eklenir.

**İçerik:** `src/core/infrastructure/content/capabilities/<id>/{tr,en}.ts`, projelerdeki düzen gibi.

**Use-case'ler:** `GetCapabilityPage(locale, slug)` → profil, sayfa içeriği, hizmetler (alt bilgi), alan, kanıt projeleri (slug → Project), öteki alanlar. `GetCapabilitiesPage(locale)` → liste. `ListCapabilitySlugs(locale)`. Container'da `cache()` ile sarılır.

**Hizmet kartı bağlantısı:** `Service`'e isteğe bağlı `capabilityId` eklenir; ana sayfadaki dört kartta ilgili sayfaya "Ayrıntılar →" bağlantısı. Ana sayfada kart sayısı dört kalır (yeni görsel türü ve düzen değişikliği yok); masaüstü ve ai-dev sayfalarına bağlantı alt bilgiden ve liste sayfasından gelir.

**Alt bilgi:** "Hizmetler" sütunu altı alan sayfasını ve liste sayfasını listeler (hizmet kartları yerine `Capability` listesinden). Her sayfada alt bilgi olduğu için altı sayfanın hepsi sitenin her yerinden bağlanır.

**Proje → alan bağlantısı:** `Project`'e alan eklenmez. Bir projenin ana alanı, kanıt listesinde o projeyi ilk sırada taşıyan ilk alan (ai-dev hariç) olarak use-case'te türetilir; proje sayfasının CTA bölümünde o alana tek bağlantı.

**"Bu site" kanıtı:** eatalay.dev bir proje olmadığı için kart olarak gösterilmez; web sayfasının "Kapsam" metninde anılır. Yeni proje sayfası yazılmaz.

**Rotalar:** yerelleştirilmiş klasör adları için iki rota klasörü, tek şablon:
- `src/app/[locale]/yetkinlikler/page.tsx` ve `[slug]/page.tsx` — `generateStaticParams` yalnız `tr`.
- `src/app/[locale]/capabilities/page.tsx` ve `[slug]/page.tsx` — yalnız `en`.
- Her ikisi `dynamicParams = false`; böylece `/en/yetkinlikler` ve `/capabilities` 404 olur. Sayfa gövdesi ortak bir modülden gelir (tekrar yok). next-intl `pathnames` kullanılmaz (bağlantılar zaten kendi yol yardımcılarımızla düz `<a>`).
- `site.ts`'e `capabilitiesPath(locale)` ve `capabilityPath(locale, slug)`; hreflang için id → her dilin slug'ı eşlemesi.

**Sunum:** `CapabilityTemplate` ve `CapabilitiesTemplate` (templates); yeni organizmalar `CapabilityHero`, `CapabilityDeliverables`, `CapabilityProof`, `CapabilityApproach`, `CapabilityLinks` (öteki alanlar), `CapabilityGrid` (liste). Yeniden kullanılanlar: `SiteHeader`, `SiteFooter`, `Faq`, `Contact`, `ProjectCard`, `DeviceFrame`, `Tag`, `Chip`, `DisplayHeading`, `SerifAccent`, `ButtonLink`, animasyon yardımcıları. Görsel dil mevcut sayfalarla aynı; yeni marka rengi yok.

**Gezinme:** ana sayfa dışındaki sayfalarda "Hizmetler" bağlantısı liste sayfasına gider; ana sayfada `#services` kalır ve bölümün altına "Tüm alanlar →" bağlantısı eklenir. Alt bilgide "Hizmetler" sütunu alan sayfalarına bağlanır. Proje sayfalarına ilgili alan sayfasına bir bağlantı eklenir.

**SEO:**
- `buildCapabilityMetadata` / `buildCapabilitiesMetadata`: başlık, açıklama, canonical, hreflang (TR↔EN slug eşlemesiyle), OG/Twitter.
- JSON-LD: alan sayfasında `Service` (`serviceType`, `provider` → Person `@id`, `areaServed` TR + uzaktan, `availableChannel` iletişim), `FAQPage`, `BreadcrumbList` (Ana sayfa → Yetkinlikler → alan). Liste sayfasında `CollectionPage` + `ItemList` + `BreadcrumbList`.
- `opengraph-image` her alan sayfası ve liste için (mevcut proje OG çizim düzeni).
- `sitemap.ts`'e yedi × iki adres.
- Deploy sağlık kontrolüne (`YOLLAR`) liste sayfaları eklenir.

**Performans/kurallar:** sayfalar statik (SSG); okumalar `Promise.all` + `cache()`. Mevcut rotalarda `loading.tsx` yok ve sayfalar önceden oluşturuluyor; yeni rotalar da aynı düzende kalır. 375px'ten geniş ekrana taşma yok, dokunma hedefleri ≥ 44px, açık/koyu tema.

## Kararlaştırılanlar (Emrah)

- Kitle: Türkiye'deki işletme sahipleri, girişimciler, yazılım geliştirtmek, yapay zekayla geliştirmek ve oyun yapmak isteyenler.
- Ton: bağımsız geliştirici kendi işlerini sergiliyor; teklif gelebilir. "Yaptırma" dili yok.
- Sayfa listesi: yukarıdaki altı alan.
- Ad ve adres: "Yetkinlikler", `/yetkinlikler` (EN `/en/capabilities`). Emrah "yetenekler gibi bir şey" dedi; kurumsal karşılığı olan "yetkinlikler" seçildi.

## Builder'a bırakılanlar

- Organizmaların iç düzeni ve CSS ayrıntıları, mevcut görsel dile uyarak.
- Metinlerin son hali (olgular proje içeriğinden; Emrah okuyup düzeltecek).
- OG görselinin çizimi.
