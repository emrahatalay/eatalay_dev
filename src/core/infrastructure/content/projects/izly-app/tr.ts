import type { Project } from "../../../../domain/entities";
import { LISTING, PALETTE, PUBLISH_DUE_SOURCE, SCHEMA, SHOTS, SLUG, STACK, WEBSITE_URL } from "./shared";

const izlyAppTr: Project = {
  slug: SLUG,
  name: "izly app",
  ...LISTING,
  badges: ["Next.js · TypeScript", "Instagram · YouTube", "MCP · AI ajanları", "Türkçe · English"],
  link: { kind: "website", label: "app.izly.com.tr'yi aç", short: "izly app", url: WEBSITE_URL },
  labels: {
    nav: "Panel",
    galleryTitle: "Panelden kareler",
    galleryHint: "Örnek hesap ve gönderilerle kurulmuş bir demo çalışma alanında alındı. Kaydırarak gez.",
    mechanicsEyebrow: "Onu farklı kılan iki şey",
    rosterTitle: "İçinde ne var, ne işe yarar?",
  },
  palette: PALETTE,
  schema: SCHEMA,

  hero: {
    eyebrow: "Web uygulaması · SaaS · Yayında, erken erişim",
    title: "izly app",
    accent: "app.izly.com.tr",
    slogan: "İçerikleriniz kendiliğinden yayınlansın. Kontrol sizde kalsın.",
    summary:
      "Instagram ve YouTube içeriğini planlamak, yayınlamak ve analiz etmek için tek panel. Bir kez yükle, her hesaba planla; yanıt taslaklarını yapay zeka, tekrarlayan işleri otomasyonlar üstlensin. Yapay zeka ajanın MCP ile panele katılabilir; sen onaylamadan hiçbir şey yayınlanmaz.",
    phones: [
      { image: { ...SHOTS.tr.landing, alt: "izly app tanıtım sayfası: İçerikleriniz kendiliğinden yayınlansın, kontrol sizde kalsın" }, caption: "izly app" },
      { image: { ...SHOTS.tr.home, alt: "izly app anasayfası: kitle büyümesi, izlenme, etkileşim ve performans grafiği" }, caption: "Anasayfa" },
    ],
  },

  facts: [
    { value: "94", label: "MCP aracı: ajan planlar, taslak hazırlar, raporlar; hep onaydan geçer" },
    { value: "14", label: "Alan modülü, yayından Meta reklamlarına; her biri temiz katmanlarda" },
    { value: "4", label: "Görev başına seçilen AI sağlayıcısı: Claude, ChatGPT, Gemini ya da kendi servisin" },
    { value: "126K+", label: "Satır TypeScript, ajan ekibiyle bir ayda" },
  ],

  story: {
    headline: [
      { text: "Instagram, YouTube, yorumlar, reklamlar:", tone: "accent" },
      { text: "altı sekme yerine tek panel." },
      { text: "Ve yayından önce mutlaka bir onay.", tone: "muted" },
    ],
    paragraphs: [
      "Birkaç markanın sosyal medyasını yönetmek; aynı videoyu her hesaba elle yüklemek, takvimi bir tabloda tutmak, yorumları bir uygulamada, DM'leri başka birinde yanıtlamak ve reklam raporları için bir sekme daha açmak demek.",
      "izly app hepsini tek yerde toplar. Videoyu bir kez yükler, hesapları, günü ve saati seçersin; panel zamanı gelince yayınlar, sen uyurken bile. Yorumlar ve DM'ler yapay zeka yanıt taslaklarıyla tek gelen kutusuna düşer. Tekrarlayan işler bir kez akış olarak çizilir ve kendi kendine çalışır.",
      "Angarya işi yapay zeka yapar ama son sözü asla o söylemez. MCP ile bağlanan bir ajan bir haftalık gönderiyi hazırlayabilir; hepsi yine onay kuyruğunda bekler. Ekipler, roller ve denetim kaydı kimin ne yaptığını tutar.",
    ],
    punchline: { text: "Siz onaylamadan hiçbir şey yayınlanmaz.", caption: "Gönderiyi ister ekip arkadaşı, ister otomasyon, ister yapay zeka ajanı hazırlasın; geçerli kural bu." },
    screenshot: { image: { ...SHOTS.tr.schedule, alt: "Gönderiler hafta görünümü: hesaplar genelinde günlere göre planlı gönderiler" }, caption: "Bu haftanın gönderileri, tüm hesaplarda" },
  },

  gallery: [
    { image: { ...SHOTS.tr.landing, alt: "izly app tanıtım sayfası" }, caption: "Ürünün kendi sitesi, Türkçe ve İngilizce." },
    { image: { ...SHOTS.tr.home, alt: "Ölçümler ve performans grafiğiyle anasayfa" }, caption: "Kendi düzenlediğin widget'lardan bir anasayfa." },
    { image: { ...SHOTS.tr.newPost, alt: "Yeni gönderi: tür, hedef hesaplar, zamanlama ve açıklama" }, caption: "Bir kez yükle, birçok hesapta yayınla." },
    { image: { ...SHOTS.tr.schedule, alt: "Sıradaki gönderilerin haftalık görünümü" }, caption: "Hafta tek bakışta: sırada, onay bekliyor, hatalı." },
    { image: { ...SHOTS.tr.calendar, alt: "Saatlere göre erişim ısı haritasıyla planlama takvimi" }, caption: "Kitlen saat saat ne zaman çevrim içi." },
    { image: { ...SHOTS.tr.flow, alt: "Otomasyon düzenleyicisi: tetikleyici, koşul ve bildirim düğümleri" }, caption: "Akış olarak çizilen otomasyonlar, kuru çalıştırmayla." },
    { image: { ...SHOTS.tr.messages, alt: "Instagram konuşmalarıyla mesaj kutusu" }, caption: "Instagram DM'leri ve yorumlar tek kutuda." },
  ],

  mechanics: [
    {
      tag: "Önce onay",
      title: "Yapay zeka ajanın ekibe katılır, son söz sende kalır",
      text: "izly app'in kendi MCP sunucusu var. Claude Code, claude.ai ya da Claude masaüstü OAuth veya yetkileri sınırlı bir token ile bağlanır; istatistik okur, gönderi taslağı hazırlar, medya yükler, yorum yanıtlar. Hazırladığı her şey önce onay kuyruğuna düşer.",
      bullets: [
        "94 araç, her biri bir yetkinin arkasında: gönderiler, istatistikler, yorumlar, otomasyonlar, reklamlar, hesap hafızası.",
        "Yüklemeler 15 dakika geçerli tek kullanımlık bir bağlantıyla yapılır; ajan depolama anahtarlarını hiç görmez.",
        "Her çağrı, yapan üye ve token ile birlikte denetim kaydına yazılır.",
      ],
      codeName: "/api/mcp",
      screenshot: { image: { ...SHOTS.tr.schedule, alt: "Hafta görünümünde onay bekleyen gönderiler" }, caption: "Onay kuyruğu" },
    },
    {
      tag: "Zamanında yayın",
      title: "Gönderiler doğru saatte çıkar, sen uyurken bile",
      text: "Bir worker zamanı gelen gönderileri sahiplenir ve paralel yayınlar. Postgres satır kilitleri iki worker'ın aynı gönderiyi almasını engeller; yarıda kalan bir yayın iki kez yayınlanmak yerine hatalı olarak işaretlenir.",
      bullets: [
        "Tek yükleme, birden çok Instagram hesabı ve YouTube kanalı; Instagram için 1080p, YouTube için 4K'ya kadar.",
        "Kaldığı yerden süren parçalı yükleme, videodan kapak karesi, ilk yorum, günlük sınır ve en iyi saat önerisi.",
        "Otomasyon çalıştırmaları da aynı kuyruğu kullanır: ayrı bir kuyruk servisi yok, yalnızca Postgres.",
      ],
      codeName: "PublishDuePosts.ts",
      screenshot: { image: { ...SHOTS.tr.newPost, alt: "Yeni gönderi ekranı" }, caption: "Yeni gönderi" },
    },
  ],

  roster: [
    {
      id: "publishing",
      title: "Planla ve yayınla",
      items: [
        { name: "Çok hesaplı yayın", detail: "Reels, gönderi, hikâye ve YouTube videosu tek yüklemeden.", hint: "IG · YT" },
        { name: "Onay kuyruğu", detail: "Ekipten, otomasyondan ve ajanlardan gelen taslaklar bir evet bekler.", hint: "Onay" },
        { name: "Planlama takvimi", detail: "Hesap başına plan ve kitlenin çevrim içi olduğu saatler." },
        { name: "Şablon ve imza", detail: "Hesap başına açıklama, etiket ve imza." },
      ],
    },
    {
      id: "engagement",
      title: "Etkileşim ve analiz",
      items: [
        { name: "Yorum kutusu", detail: "Instagram ve YouTube yorumları, yapay zeka yanıt taslaklarıyla.", hint: "AI" },
        { name: "Instagram DM", detail: "Meta webhook'uyla canlı konuşmalar ve hızlı yanıtlar." },
        { name: "Raporlar", detail: "7, 30 ya da 90 günlük AI raporları ve YouTube Analytics.", hint: "AI" },
        { name: "Reel analizi", detail: "Bağlantı ya da kullanıcı adıyla kanca, senaryo ve içerik incelemesi." },
        { name: "Meta reklamları", detail: "Kampanya, bütçe ve reklam raporları aynı panelde." },
      ],
    },
    {
      id: "automation",
      title: "Otomatikleştir",
      items: [
        { name: "Akış düzenleyicisi", detail: "Tetikleyici, koşul, AI adımı, yorum ve DM, HTTP çağrısı.", hint: "Düğümler" },
        { name: "Kuru çalıştırma", detail: "Akışı yan etki olmadan çalıştır, her adımın sonucunu gör." },
        { name: "Telegram botu", detail: "Bildirim, tek dokunuşla onay ve asistan." },
        { name: "MCP sunucusu", detail: "Claude Code, claude.ai ve Claude masaüstü; OAuth ya da token.", hint: "MCP" },
        { name: "Ekipler", detail: "Çalışma alanları, roller, 2FA, davet ve denetim kaydı." },
      ],
    },
  ],

  architecture: {
    headline: [
      { text: "On dört modül,", tone: "accent" },
      { text: "her katman için tek kural." },
    ],
    intro:
      "izly app tek bir Next.js uygulaması ve bir worker'dan oluşur; alan modüllerine bölünmüştür: yayın, etkileşim, analiz, otomasyon, reklam, yapay zeka ve diğerleri. Her modülün kendi domain, application ve infrastructure katmanı var; bağlama tek bir kompozisyon kökünde yapılır, sınırları ESLint korur.",
    layers: [
      { name: "domain", role: "Her modülün kuralları: gönderi durumları, sınırlar, paketler, yetkiler. Framework yok, veritabanı yok.", dependsOn: [] },
      { name: "application", role: "Use-case'ler ve port'lar: yayınla, onayla, akışı çalıştır, yanıt taslağı hazırla.", dependsOn: ["domain"] },
      { name: "infrastructure", role: "Instagram, YouTube ve Meta API'leri, Drizzle ile PostgreSQL, R2 depolama, AI sağlayıcıları.", dependsOn: ["application"] },
      { name: "composition", role: "Somut sınıfları bilen tek yer; her rota ve worker use-case'lerini buradan alır.", dependsOn: ["infrastructure"] },
      { name: "web", role: "Next.js 16 panel ve tanıtım sitesi; rotalar yalnızca doğrular ve use-case çağırır.", dependsOn: ["composition"] },
      { name: "worker", role: "Bun worker: zamanı gelen gönderiler, otomasyon çalıştırmaları ve zamanlı işler Postgres'ten.", dependsOn: ["composition"] },
    ],
    principles: [
      { title: "Onay bir kural, düğme değil", text: "Ajan ve otomasyon gönderileri kuyruğu atlayamaz; kural arayüzde değil, domain'de yaşar." },
      { title: "Kuyruk olarak Postgres", text: "FOR UPDATE SKIP LOCKED sayesinde birden çok worker, ayrı bir kuyruk servisi olmadan işi paylaşır." },
      { title: "Yapay zeka bir port'un arkasında", text: "Claude, ChatGPT, Gemini ya da OpenAI uyumlu herhangi bir servis; görev ve hesap başına seçilir, kullanım kredi sistemiyle izlenir." },
      { title: "Kiracılar ayrı", text: "Her okuma ve yazma çalışma alanını taşır; bir ekip başka bir ekibin hesaplarını ve verisini asla görmez." },
      { title: "İlk günden iki dil", text: "Panel, e-postalar ve tanıtım sitesi Türkçe ve İngilizce; eksik bir mesaj derlemeyi düşürür." },
      { title: "Tek push'ta yayın", text: "main'e push yayına alır, sağlık kontrolü yapar, başarısız olursa kendiliğinden geri döner." },
    ],
    sample: {
      filename: "src/modules/publishing/application/system/publish-due-posts.ts",
      caption:
        "Zamanı gelen gönderileri yayınlayan worker adımı (kısaltıldı, yorumlar İngilizceye çevrildi). Satır kilidiyle sahiplenme sayesinde bir gönderi asla iki kez yayınlanmaz.",
      code: PUBLISH_DUE_SOURCE,
    },
    stack: STACK,
  },

  workflow: {
    headline: [
      { text: "Yapay zeka ajanlarıyla,", tone: "accent" },
      { text: "insan denetiminde üretildi." },
    ],
    intro:
      "izly app, yapay zeka ajanlarını bir ekip gibi yönettiğim üretim düzeninin en büyük ürünü: bir ayda 334 commit. Ürün kararları, mimari ve her yayın bende; ajanlar modül modül paralel üretir.",
    steps: [
      { title: "Ajanlar için bir kural kitabı", text: "Mimari, modül sorumlulukları, adlandırma ve marka kuralları depoda yazılı. Ajan tahmin etmek yerine ilgili bölümü okur." },
      { title: "Gerçeğe yakın veriyle görülür", text: "Örnek hesap ve gönderilerle ayrı bir demo veritabanı; her ekran yayından önce gerçek bir tarayıcıda denetlenir." },
      { title: "Ajanlar için, ajanlarla", text: "MCP sunucusu onu kullanan ajanlarla birlikte tasarlandı; araçlar tam olarak ne yaptıklarını söyler." },
      { title: "Güvenli yayın", text: "Her dalda tip denetimi, lint, mesaj denetimi ve migration testi; sağlık kontrolü düşerse yayın geri alınır." },
    ],
  },

  roadmap: {
    done: [
      "app.izly.com.tr yayında, erken erişim kaydıyla",
      "Instagram ve YouTube'a çok hesaplı yayın",
      "Onay kuyruğu, yorum kutusu, Instagram DM",
      "Akış tabanlı otomasyonlar ve Telegram botu",
      "AI ajanları için 94 araçlı MCP sunucusu",
      "AI raporları, reel analizi ve Meta reklamları",
    ],
    next: [
      "Aylık paketler için çevrim içi ödeme",
      "TikTok desteği",
      "Kritik akışlar için otomatik test takımı",
      "Erken erişimden sonra açık kayıt",
    ],
    note: "izly app kapalı kaynaklı bir SaaS; kod özel bir depoda. app.izly.com.tr'de 7 günlük deneme ve davetle erken erişimle yayında. Paketler aylık; çevrim içi ödeme henüz bağlı değil. Ekran görüntüleri örnek verili bir demo çalışma alanından.",
  },

  cta: {
    title: "Aklında bir SaaS fikri mi var?",
    text: "Yapay zeka özellikli, entegrasyonlu ve otomasyonlu çok kiracılı web uygulamalarını fikirden canlı ürüne kadar geliştiriyorum. Fikrini 15 dakikada konuşalım.",
  },

  teaser: {
    kicker: "Öne çıkan web uygulaması",
    text: "Instagram ve YouTube için sosyal medya paneli: planla, yayınla, yanıtla ve raporla, hepsi tek yerde; yapay zeka ajanları her zaman senin onayını bekler. app.izly.com.tr'de yayında.",
    ctaLabel: "Paneli incele",
    phones: [
      { image: { ...SHOTS.tr.home, alt: "izly app anasayfası" }, caption: "Anasayfa" },
      { image: { ...SHOTS.tr.flow, alt: "izly app otomasyon düzenleyicisi" }, caption: "Otomasyonlar" },
      { image: { ...SHOTS.tr.schedule, alt: "izly app gönderiler hafta görünümü" }, caption: "Gönderiler" },
    ],
  },

  seo: {
    title: "izly app: AI ajanları için onaylı yayınla Instagram ve YouTube paneli",
    description:
      "Instagram ve YouTube için sosyal medya paneli: çok hesaplı yayın, onay kuyruğu, yorum ve DM kutusu, akış otomasyonları, Meta reklamları ve AI raporları. MCP sunucusu sayesinde yapay zeka ajanları panelde çalışır, her zaman sizin onayınızla.",
    keywords: [
      "izly app",
      "sosyal medya paneli",
      "Instagram planlama",
      "YouTube planlama",
      "MCP sunucusu",
      "yapay zeka ajanı sosyal medya",
      "SaaS geliştirme",
      "Next.js SaaS",
    ],
  },
};

export default izlyAppTr;
