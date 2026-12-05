import type { Project } from "../../../../domain/entities";
import { ADAPTIVE_SOURCE, LISTING, PALETTE, REPOSITORY_URL, SCHEMA, SHOTS, SLUG, STACK } from "./shared";

const hizirTr: Project = {
  slug: SLUG,
  name: "Hızır",
  ...LISTING,
  badges: ["Rust · Tauri 2", "Açık kaynak · MIT", "Windows · macOS · Linux", "Türkçe · English"],
  link: { kind: "source", label: "GitHub'da kaynak kod", short: "GitHub", url: REPOSITORY_URL },
  labels: {
    nav: "Uygulama",
    galleryTitle: "Uygulamadan kareler",
    galleryHint: "Hepsi uygulamanın kendi penceresinden, açık ve koyu temada alındı. Kaydırarak gez.",
    mechanicsEyebrow: "Onu farklı kılan iki şey",
    rosterTitle: "Ne yapar, nasıl yapar?",
  },
  palette: PALETTE,
  schema: SCHEMA,

  hero: {
    eyebrow: "Masaüstü · Açık kaynak · Ücretsiz",
    title: "Hızır",
    accent: "indirme yöneticisi",
    slogan: "Her bilgisayarda hızlı indirme.",
    summary:
      "Windows, macOS ve Linux için ücretsiz, açık kaynak indirme yöneticisi. Dosyayı birçok bağlantıya bölerek indirir, çökme sonrası kaldığı yerden devam eder, indirmeleri doğrudan tarayıcıdan yakalar; HLS, DASH ve YouTube videolarını kaydeder. Bellekte hafif: tepside 16 MB.",
    phones: [
      { image: { ...SHOTS.tr.main, alt: "Hızır ana penceresi: ilerleme çubukları, hızlar ve kategorilerle indirmeler" }, caption: "İndirmeler" },
      { image: { ...SHOTS.tr.progress, alt: "Hızır ilerleme penceresi: canlı hız grafiği ve 12 bağlantı" }, caption: "Canlı ilerleme" },
    ],
  },

  facts: [
    { value: "3", label: "Masaüstü platformu tek kod tabanından: Windows, macOS, Linux" },
    { value: "8×", label: "Kısıtlı sunucuda daha hızlı: tek bağlantıda 12,4 MiB/s, sekizde ~100" },
    { value: "16 MB", label: "Arka planda bellek; pencere açıkken 39 MB" },
    { value: "14K+", label: "Satır Rust; 107 test ve hata çıkaran sunucuda uçtan uca denemeler" },
  ],

  story: {
    headline: [
      { text: "Ücretsiz, açık ve hızlı", tone: "accent" },
      { text: "bir indirme yöneticisi." },
      { text: "Her işletim sisteminde.", tone: "muted" },
    ],
    paragraphs: [
      "İndirmeyi gerçekten hızlandıran yöneticiler ya ücretli, ya yalnızca Windows'ta çalışıyor, ya da çoktan terk edilmiş. macOS ve Linux'ta seçenek; bir terminal aracı ya da tarayıcının tek bağlantılı indirmesi.",
      "Hızır bu boşluğu dolduruyor. Dosyayı parçalara bölüp aynı anda birçok bağlantıdan indirir, her baytı birleştirme adımı olmadan doğrudan yerine yazar; çökme ya da elektrik kesintisinden sonra son kayıt noktasından devam eder. İndirmeleri tarayıcıdan çerezleriyle yakalar; giriş gerektiren bağlantılar da çalışır.",
      "Küçük ve sessizdir: Windows ve macOS kurulum dosyaları 8 MB altında, tepside 16 MB bellekle bekler; her sürüm yayından önce Windows, macOS ve Linux'ta denetlenir. Kod MIT lisansıyla açık.",
    ],
    punchline: { text: "1 → 8 bağlantı, 12 → 100 MiB/s", caption: "Her bağlantıyı 20 MB/s ile sınırlayan bir sunucuda ölçüldü: aynı dosya, sekiz kat hızlı." },
    screenshot: { image: { ...SHOTS.tr.links, alt: "Bağlantı seçici: sayfadaki tüm bağlantılar işaret kutularıyla, indirmeye hazır" }, caption: "Sayfadaki tüm bağlantıları indir" },
  },

  gallery: [
    { image: { ...SHOTS.tr.main, alt: "Koyu temada etkin indirmelerle ana pencere" }, caption: "İndirmeler, kategoriler ve kuyruklar tek pencerede." },
    { image: { ...SHOTS.tr.progress, alt: "Canlı hız grafiğiyle ilerleme penceresi" }, caption: "Dosya başına canlı hız grafiği ve bağlantı sayısı." },
    { image: { ...SHOTS.tr.confirm, alt: "Tarayıcıdan yakalanan indirmenin bilgi penceresi" }, caption: "Tarayıcıdan yakalandı: ad, klasör, kuyruk." },
    { image: { ...SHOTS.tr.links, alt: "Sayfadaki her bağlantıyı listeleyen bağlantı seçici" }, caption: "Sayfadaki bağlantıları seç, hepsini indir." },
    { image: { ...SHOTS.tr.add, alt: "Adres ve klasör soran yeni indirme penceresi" }, caption: "Bağlantıyı yapıştır, klasörü seç, bitti." },
    { image: { ...SHOTS.tr.scheduler, alt: "Kuyruklar ve çalışma saatleriyle zamanlayıcı" }, caption: "Kendi sınırı ve saatleri olan kuyruklar." },
    { image: { ...SHOTS.tr.settings, alt: "Ayarlar: tema, dil, hız sınırı, kota, bağlantılar" }, caption: "Hız sınırı, saatlik kota, uyarlanabilir bağlantı." },
    { image: { ...SHOTS.tr.mainLight, alt: "Açık temada ana pencere" }, caption: "Açık ve koyu tema, Türkçe ve İngilizce." },
  ],

  mechanics: [
    {
      tag: "Uyarlanabilir bağlantı",
      title: "Hız arttıkça bağlantı ekler, sunucu itiraz edince geri çekilir",
      text: "İndirme 4 bağlantıyla başlar. Motor her iki saniyede toplam hıza bakar: yeni bağlantılar en az %10 kazandırdıysa iki tane daha açar, en fazla 32'ye kadar. Sunucu 429 ya da 503 dönerse sayıyı yarıya indirir ve bunu tavan olarak tutar.",
      bullets: [
        "Parçalar anında yeniden bölünür: biri bitince kalanların en yavaşı ikiye ayrılır.",
        "Baytlar önceden ayrılmış dosyada doğrudan yerine yazılır; sonda birleştirme adımı yoktur.",
        "Her 250 ms'de tek SQLite işleminde kayıt noktası; bir çökme en fazla saniyenin bir kesrine mal olur.",
      ],
      codeName: "adaptive.rs",
      screenshot: { image: { ...SHOTS.tr.progress, alt: "12 bağlantılı ilerleme penceresi" }, caption: "12 bağlantı" },
    },
    {
      tag: "Tarayıcıdan uygulamaya",
      title: "İndirmeleri tarayıcıdan, çerezleriyle birlikte yakalar",
      text: "Tek eklenti Chrome, Edge, Brave, Firefox ve Zen'de çalışır. Bir indirmeye tıkladığında tarayıcının kendi paneli hiç açılmaz; bağlantı çerezi, referansı ve tarayıcı kimliğiyle Hızır'a gelir, giriş gerektiren dosyalar da iner.",
      bullets: [
        "Eklenti küçük bir yerel köprüyle konuşur; köprü uygulamaya 127.0.0.1 üzerinden 256 bitlik bir anahtarla ulaşır.",
        "HLS ve DASH yayınlarını Hızır'ın kendi parçalı motoru indirir; izler yeniden kodlanmadan ffmpeg ile birleştirilir.",
        "\"Tüm bağlantıları indir\" ve klasör dolusu dosya için site tarayıcı.",
      ],
      codeName: "hizir-native-host",
      screenshot: { image: { ...SHOTS.tr.confirm, alt: "Tarayıcıdan yakalanan indirme" }, caption: "Tarayıcıdan" },
    },
  ],

  roster: [
    {
      id: "engine",
      title: "İndirme motoru",
      items: [
        { name: "Çok bağlantı", detail: "Ölçülen hıza göre dosya başına 4 ile 32 bağlantı.", hint: "Uyarlanabilir" },
        { name: "Devam etme", detail: "Çökme, yeniden başlatma ya da kopan bağlantıdan sonra kaldığı yerden sürer.", hint: "Çökmeye dayanıklı" },
        { name: "Doğrulama", detail: "SHA-256 ya da MD5 indirme bittikten sonra değil, sürerken denetlenir." },
        { name: "Yansılar", detail: "Bir dosya için birden çok adres; parçalar aralarında paylaşılır." },
        { name: "Hız sınırı ve kota", detail: "Genel sınır, dosya başına sınır ve saatlik kota.", hint: "Token bucket" },
        { name: "Vekil sunucu", detail: "HTTP ve SOCKS5, site başına oturum bilgisiyle." },
      ],
    },
    {
      id: "media",
      title: "Tarayıcı ve video",
      items: [
        { name: "Tarayıcı eklentisi", detail: "Chromium tarayıcılar ve Firefox/Zen için tek eklenti.", hint: "MV3" },
        { name: "HLS ve DASH", detail: "Yayın parçaları paralel iner, yeniden kodlanmadan birleşir." },
        { name: "YouTube ve Instagram", detail: "yt-dlp yalnızca bağlantıyı çözer; indirmeyi Hızır'ın kendi motoru yapar." },
        { name: "Tüm bağlantıları indir", detail: "Sayfadaki her bağlantıyı listeler; işaretle ve indir.", hint: "Seçici" },
        { name: "Site tarayıcı", detail: "Bir siteyi gezer, dosyaları türüne göre toplar." },
      ],
    },
    {
      id: "app",
      title: "Masaüstü uygulaması",
      items: [
        { name: "Kuyruklar ve zamanlayıcı", detail: "Her kuyruğun kendi eşzamanlı sınırı ve gün/saat aralığı var.", hint: "Zamanlı" },
        { name: "Bitince", detail: "Aç, klasörde göster, ses çal ya da bilgisayarı kapat." },
        { name: "Virüs taraması", detail: "Her indirmeden sonra seçtiğin tarayıcıyı çalıştırır." },
        { name: "Tepsi modu", detail: "Oturum açılınca başlar, tepside sessizce bekler.", hint: "16 MB" },
        { name: "Otomatik güncelleme", detail: "İmzalı güncelleme paketleri, tek tıkla kurulur." },
        { name: "Komut satırı", detail: "hizir-cli penceresiz indirir; betikler ve sunucular için.", hint: "CLI" },
      ],
    },
  ],

  architecture: {
    headline: [
      { text: "G/Ç yapmayan bir motor,", tone: "accent" },
      { text: "çevresinde bağdaştırıcılar." },
    ],
    intro:
      "Hızır port ve bağdaştırıcı (hexagonal) mimariyle kuruldu. İndirme motoru her şeye karar verir (kaç bağlantı, hangi parça nereye, kayıt noktası ne zaman) ama ağa ya da diske dokunmaz; onlar port'lardan gelir. Bu yüzden motor sahte saat ve sahte sunucuyla test edilir; uygulamayı, komut satırını ve testleri aynı motor çalıştırır.",
    layers: [
      { name: "core", role: "Domain ve motor: planlayıcı, uyarlanabilir bağlantı, zamanlayıcı, kota. Saf Rust, G/Ç yok.", dependsOn: [] },
      { name: "infra", role: "Port uygulamaları: HTTP (reqwest + rustls), SQLite, dosya yazımı, HLS/DASH, yt-dlp, ffmpeg.", dependsOn: ["core"] },
      { name: "native-host", role: "Tarayıcı eklentisiyle uygulama arasındaki köprü.", dependsOn: ["core"] },
      { name: "cli", role: "hizir-cli: aynı motor, penceresiz.", dependsOn: ["core", "infra"] },
      { name: "app", role: "Tauri 2 + Svelte 5. Her şeyin bağlandığı tek yer.", dependsOn: ["core", "infra"] },
      { name: "extension", role: "Chromium ve Firefox/Zen için tek MV3 eklentisi.", dependsOn: ["native-host"] },
    ],
    principles: [
      { title: "Motor dünyayı bilmez", text: "Ağ, disk, saat ve veritabanı port'lardan gelir; motor sahtelerle milisaniyeler içinde test edilir." },
      { title: "Bilerek HTTP/1.1", text: "HTTP/2 her parçayı tek TCP bağlantısına koyar ve bölmenin anlamını yok eder; Hızır HTTP/1.1 ister." },
      { title: "Tek yazıcı", text: "Tek bir görev tüm parçaları önceden ayrılmış dosyaya konumlu yazımla ve havuzlanmış 128 KiB tamponlarla yazar." },
      { title: "Tipler tek kaynaktan", text: "Arayüzün TypeScript tipleri Rust tiplerinden ts-rs ile üretilir; iki taraf birbirinden kopamaz." },
      { title: "Düşmanca sunucuya karşı test", text: "Uçtan uca testler bilerek bağlantı koparan, yavaşlayan ve 429 dönen yerel bir sunucuda koşar." },
      { title: "Üç sistemde denetlenir", text: "Her değişiklik yayından önce Ubuntu, macOS ve Windows'ta biçim, Clippy ve testlerden geçer." },
    ],
    sample: {
      filename: "crates/core/src/app/adaptive.rs",
      caption:
        "Uyarlanabilir bağlantı sayısı: hız en az %10 arttıkça büyü, sunucu kısınca yarıya in ve tavan koy. G/Ç olmadığı için sahte saatle test edilir.",
      code: ADAPTIVE_SOURCE,
    },
    stack: STACK,
  },

  workflow: {
    headline: [
      { text: "Yapay zeka ajanlarıyla,", tone: "accent" },
      { text: "insan denetiminde üretildi." },
    ],
    intro:
      "Hızır, yapay zeka ajanlarını bir ekip gibi yönettiğim üretim düzenimin bir başka ürünü. Mimari, performans hedefleri ve her yayın kararı bende; ajanlar paralel olarak yazar, test eder ve ölçer.",
    steps: [
      { title: "Kararlar yazılıdır", text: "Kökteki karar tablosu, HTTP/1.1'den anahtar dosyasının izinlerine kadar her seçimin nedenini kaydeder. Ajan koda dokunmadan önce onu okur." },
      { title: "Varsayılmaz, ölçülür", text: "Hız ve bellek iddiaları ölçümden gelir: kısıtlı yerel sunucu, gerçek indirmeler, işletim sisteminden okunan bellek." },
      { title: "Eksikler açıkça yazılı", text: "Neyin elle denendiği, neyin yalnızca tarayıcı önizlemesinde denetlendiği depoda açıkça listelenir." },
      { title: "Tek etiket, dört derleme", text: "Bir sürüm etiketi Windows, macOS (Intel ve Apple Silicon) ve Linux derler, güncelleme paketlerini imzalar ve sürümü yayınlar." },
    ],
  },

  roadmap: {
    done: [
      "0.1.5 sürümü Windows, macOS ve Linux için yayında",
      "Çökmeye dayanıklı, uyarlanabilir çok bağlantılı motor",
      "Chromium tarayıcılar ve Firefox/Zen için eklenti",
      "HLS, DASH, YouTube ve Instagram indirme",
      "Kuyruklar, zamanlayıcı, kota, site tarayıcı, bağlantı seçici",
      "İmzalı otomatik güncelleme; macOS'ta denendi",
    ],
    next: [
      "Chrome Web Mağazası ve Firefox Eklentileri'nde yayın",
      "Windows ve macOS için imzalı kurulum dosyaları",
      "Video indirmelerinde altyazı",
      "Site şifreleri için sistem anahtar zinciri",
      "Çok dilli ses ve tüm DASH dönemleri",
    ],
    note: "Hızır MIT lisansıyla ücretsiz ve açık kaynak; kurulum dosyaları GitHub Releases'te. Kurulum dosyaları henüz kod imzalı değil, bu yüzden Windows ve macOS ilk açılışta uyarı gösterir. Bazı özellikler (kuyruklar, site tarayıcı, virüs taraması) testlerle ve tarayıcı önizlemesinde denetlendi, gerçek uygulamada henüz elle denenmedi.",
  },

  cta: {
    title: "Masaüstü uygulamasına mı ihtiyacın var?",
    text: "Windows, macOS ve Linux için hızlı ve hafif masaüstü uygulamalarını tek kod tabanından, motordan kurulum dosyasına kadar geliştiriyorum. Fikrini 15 dakikada konuşalım.",
  },

  teaser: {
    kicker: "Açık kaynak masaüstü uygulaması",
    text: "Windows, macOS ve Linux için ücretsiz, açık kaynak indirme yöneticisi: uyarlanabilir çok bağlantılı indirme, tarayıcı eklentisi ve video desteği. Rust ve Tauri ile, tepside 16 MB.",
    ctaLabel: "Uygulamayı incele",
    phones: [
      { image: { ...SHOTS.tr.main, alt: "Hızır ana penceresi" }, caption: "İndirmeler" },
      { image: { ...SHOTS.tr.progress, alt: "Hızır ilerleme penceresi" }, caption: "İlerleme" },
      { image: { ...SHOTS.tr.links, alt: "Hızır bağlantı seçici" }, caption: "Bağlantılar" },
    ],
  },

  seo: {
    title: "Hızır: Windows, macOS ve Linux için ücretsiz, açık kaynak indirme yöneticisi",
    description:
      "Rust ve Tauri ile geliştirilmiş açık kaynak indirme hızlandırıcı: uyarlanabilir çok bağlantılı indirme, çökmeye dayanıklı devam, Chrome ve Firefox eklentisi, HLS/DASH/YouTube video, zamanlayıcı ve site tarayıcı. Tepside 16 MB.",
    keywords: [
      "Hızır",
      "indirme yöneticisi",
      "açık kaynak indirme yöneticisi",
      "IDM alternatifi",
      "mac indirme yöneticisi",
      "linux indirme yöneticisi",
      "Rust Tauri uygulama",
      "masaüstü uygulama geliştirme",
    ],
  },
};

export default hizirTr;
