import type { Project } from "../../../../domain/entities";
import { FOLLOW_SOURCE, ITCH_URL, LISTING, PALETTE, PLAY_POSTER, PLAY_URL, REPOSITORY_URL, SCHEMA, SHOTS, SLUG, STACK } from "./shared";

const kervanTr: Project = {
  slug: SLUG,
  name: "Yıldızların Kervanı",
  ...LISTING,
  badges: ["Godot 4.8", "GDScript", "Android", "Türkçe"],
  link: { kind: "source", label: "GitHub'da kaynak kod", short: "GitHub", url: REPOSITORY_URL },
  play: {
    url: PLAY_URL,
    title: "Kervanı şimdi yola çıkar.",
    text: "Telefondaki sürümün aynısı, Godot'nun web çıktısıyla tarayıcıda çalışıyor. Fareyle ya da parmağınla kervanı yönlendir; ilerlemen bu tarayıcıda saklanır.",
    note: "Başlatınca yaklaşık 20 MB iner. Fare ve dokunmayla oynanır; telefonda tam ekran oynamak daha rahat. Oyun şimdilik yalnızca Türkçe.",
    poster: { ...PLAY_POSTER, alt: "Başlık ekranı: Yıldızların Kervanı logosu ve yıldızlı çöl" },
    elsewhere: [{ label: "itch.io sayfası", url: ITCH_URL }],
  },
  labels: {
    nav: "Oyun",
    galleryTitle: "Oyundan kareler",
    galleryHint: "Hepsi çalışan oyunun içinden, 20:9 yatay telefon ekranında alındı. Kaydırarak gez.",
    mechanicsEyebrow: "Oyunu farklı kılan iki şey",
    rosterTitle: "Yolda neler var?",
  },
  palette: PALETTE,
  schema: SCHEMA,

  hero: {
    eyebrow: "Mobil oyun · Yan kaydırmalı · Geliştiriliyor",
    title: "Yıldızların Kervanı",
    accent: "çölde bir yolculuk",
    slogan: "Yıldızlara bak, yolunu bul.",
    summary:
      "Şam'dan Mekke yoluna uzanan bir kervanı çölün içinden geçir. Parmağınla yönlendir; su, hurma ve yıldız topla; kum fırtınasından, yılandan ve haramilerden kaç. Gündüz güneşin, gece ayın ve fenerlerin altında beş şehir, on beş yıldız.",
    phones: [
      { image: { ...SHOTS.night, alt: "Gece bölümü: hilalin altında fenerli kervan, hurmalar ve bir kum fırtınası" }, caption: "Buhara, gece" },
      { image: { ...SHOTS.title, alt: "Başlık ekranı: Yıldızların Kervanı logosu, yıldızlı gökyüzü, uzakta bir şehir ve kervan" }, caption: "Başlık ekranı" },
    ],
  },

  facts: [
    { value: "5", label: "Şehir: Şam, Bağdat, Buhara, Semerkant, Mekke yolu" },
    { value: "15", label: "Yıldız: her şehirde puanla açılan üç eşik" },
    { value: "35 MB", label: "İmzalı Android APK; büyük görseller kayıplı WebP" },
    { value: "1,1K", label: "Satır GDScript, 21 sahne; hepsi editörde açılıp incelenebilir" },
  ],

  story: {
    headline: [
      { text: "Bir kervan, beş şehir", tone: "accent" },
      { text: "ve yol gösteren yıldızlar." },
      { text: "Sakin, sıcak, kısa oturumlu.", tone: "muted" },
    ],
    paragraphs: [
      "Yıldızların Kervanı, çölü geçen bir kervanın hikâyesi. Baş deve parmağının peşinden gider, yük develeri onun izinden yürür. Her şehir doksan saniyelik bir yolculuk: topladıkça puan artar, puan yıldızları açar, yıldızlar yeni şehirleri.",
      "İlk iki şehir gündüz, güneşin altında; sonraki üçü gece, hilalin ve fenerlerin ışığında. Şehirden şehre kervan hızlanır, engeller sıklaşır. Fenerler can yerine geçer: üç fener söndüğünde kervan yolda kalır.",
      "Oyun yatay, tek elle oynanır ve aile içinde rahatça oynanacak sakinlikte tasarlandı. Dünya ve karakterler yapay zekâyla üretildi; her görsel seçilip oyuna uyarlandı. Peygamber, melek ya da kutsal şahsiyet tasviri yoktur.",
    ],
    punchline: { text: "Mekke yolunu tamamladın!", caption: "Son şehre ulaşan oyuncunun gördüğü satır." },
    screenshot: { image: { ...SHOTS.map, alt: "Yolculuk Haritası: beş şehir kartı, kazanılan yıldızlar ve kilitli Mekke yolu" }, caption: "Yolculuk Haritası" },
  },

  gallery: [
    { image: { ...SHOTS.title, alt: "Başlık ekranı: logo, Yola Çık ve Çıkış düğmeleri" }, caption: "Canlı başlık ekranı: kayan yıldızlar, savrulan kum, titreyen fenerler." },
    { image: { ...SHOTS.map, alt: "Beş şehir kartlı Yolculuk Haritası" }, caption: "Yolculuk Haritası: kilitli şehirler yıldızla açılır." },
    { image: { ...SHOTS.day, alt: "Gündüz bölümü: güneşin altında Şam yolu ve su testileri" }, caption: "Şam: gündüz, güneşin altında." },
    { image: { ...SHOTS.night2, alt: "Gece bölümü: hilal, hurma dizisi ve kervan" }, caption: "Buhara: gece, hilal ve fenerlerle." },
    { image: { ...SHOTS.mecca, alt: "Mekke yolu: gece, kum fırtınası ve yılanlar arasında kervan" }, caption: "Mekke yolu: en hızlı, en kalabalık bölüm." },
    { image: { ...SHOTS.end, alt: "Bölüm sonu: kazanılan yıldızlar, puan ve Yeni rekor yazısı" }, caption: "Yıldızlar tek tek, yükselen bir sesle belirir." },
    { image: { ...SHOTS.pause, alt: "Mola paneli: Devam ve Harita düğmeleri" }, caption: "Mola: uygulama arka plana geçince kendiliğinden." },
    { image: { ...SHOTS.quit, alt: "Çıkış onayı: Yolculuğu bırakıyor musun?" }, caption: "Çıkış onaylı; Android geri tuşu da aynı paneli açar." },
    { image: { ...SHOTS.settings, alt: "Ayarlar: müzik ve efekt ses düzeyleri" }, caption: "Müzik ve efektler ayrı ayarlanır." },
  ],

  mechanics: [
    {
      tag: "Kervan",
      title: "Baş deve parmağı izler, yük develeri onun izini",
      text: "Kervanı ekranın herhangi bir yerinde parmağını sürükleyerek yönlendirirsin. Baş deve hedefe en fazla belli bir hızla yaklaşır; arkadaki yük develeri ise onun birkaç kare önceki yerini izler. Böylece kervan tek bir sıra gibi kıvrılır, tam bir kervan gibi.",
      bullets: [
        "Yolun üstündekiler uzakta, altındakiler yakında: develer yola göre küçülüp büyür.",
        "Darbeden sonra kısa bir dokunulmazlık; kervan yanıp sönerek bunu gösterir.",
        "Hareket kuralları saf fonksiyonlarda: aynı girdi, aynı sonuç.",
      ],
      codeName: "caravan.gd",
      screenshot: { image: { ...SHOTS.night2, alt: "Gece yolunda kıvrılan kervan" }, caption: "Kervan" },
    },
    {
      tag: "Gündüz ve gece",
      title: "Aynı çöl, iki ayrı atmosfer",
      text: "Her şehrin bir saati var. Gündüz güneşi, gece hilali ve yıldızları taşıyan katmanlı arka plan farklı hızlarda kayar; gece develerin renkleri soğur, fenerler yanar. Gökyüzü her ekran oranını kaplayacak şekilde ölçeklenir.",
      bullets: [
        "Katmanlı Parallax2D: gökyüzü, dağlar, kumullar, zemin ve ön plan farklı hızlarda kayar.",
        "Toplanan her şey kıvılcım, puan baloncuğu ve ses; çarpışmada kamera sarsılır.",
        "Bölüm dengesi tek tabloda: hız, engel oranı ve yıldız eşikleri.",
      ],
      codeName: "background.gd",
      screenshot: { image: { ...SHOTS.day, alt: "Gündüz Şam yolu" }, caption: "Gündüz" },
    },
  ],

  roster: [
    {
      id: "collect",
      title: "Toplanacaklar",
      items: [
        { name: "Su", detail: "Testiler halinde yolun üstüne dizilir.", hint: "+10" },
        { name: "Hurma", detail: "Salkım salkım; su gibi bazen düz ya da dalgalı bir dizi halinde gelir.", hint: "+10" },
        { name: "Yıldız", detail: "Daha seyrek, daha değerli. Yol gösteren ışık.", hint: "+25" },
      ],
    },
    {
      id: "avoid",
      title: "Kaçınılacaklar",
      items: [
        { name: "Kum fırtınası", detail: "Yerinde dönerek ilerleyen bir hortum.", hint: "−1 fener" },
        { name: "Yılan", detail: "Kumun üstünde kıvrılıp yolu bekler.", hint: "−1 fener" },
        { name: "Haramiler", detail: "Yol kenarında pusuya yatmış yol kesiciler.", hint: "−1 fener" },
      ],
    },
    {
      id: "cities",
      title: "Şehirler",
      items: [
        { name: "Şam", detail: "Gündüz. Yola alışmak için en sakin şehir.", hint: "Gündüz" },
        { name: "Bağdat", detail: "Gündüz. Kervan biraz hızlanır, engeller artar.", hint: "Gündüz" },
        { name: "Buhara", detail: "İlk gece: hilal, yıldızlar ve fenerler.", hint: "Gece" },
        { name: "Semerkant", detail: "Gece. Daha hızlı yol, daha sık engel.", hint: "Gece" },
        { name: "Mekke yolu", detail: "Son ve en zorlu yolculuk.", hint: "Gece" },
      ],
    },
  ],

  architecture: {
    headline: [
      { text: "Kurallar ayrı,", tone: "accent" },
      { text: "sahneler editörde." },
    ],
    intro:
      "Oyun kuralları (puan, yıldız, ne düşeceği, can, yönlendirme) sahneye bağlı olmayan küçük, saf GDScript sınıflarında durur. Sahneler kodla kurulmaz; hepsi Godot editöründe açılıp incelenebilen .tscn dosyalarıdır. Ekranlar arası geçiş, ses ve kayıt birer autoload.",
    layers: [
      { name: "core", role: "Saf kurallar: Levels, ScoreRules, SpawnTable, Health, Steering, Progress, SaveStore.", dependsOn: [] },
      { name: "game", role: "Kervan, öğeler, yerleştirici, arka plan, kamera ve HUD sahneleri.", dependsOn: ["core", "autoload"] },
      { name: "ui", role: "Ana menü, harita, bölüm sonu ve ayarlar; ortak tema ve canlı düğmeler.", dependsOn: ["core", "autoload"] },
      { name: "autoload", role: "GameState, Audio ve Transition: sahne geçişi, ses ve ilerleme.", dependsOn: ["core"] },
      { name: "assets", role: "Sprite sayfaları, parallax katmanları, efekt dokuları, müzik ve sesler.", dependsOn: [] },
    ],
    principles: [
      { title: "Denge tek tabloda", text: "Beş şehrin hızı, süresi, engel oranı ve yıldız eşikleri tek bir sözlükte; dengeyi ayarlamak için başka dosyaya dokunulmaz." },
      { title: "Sahneler görünür", text: "Hiçbir sahne çalışırken kodla kurulmaz. Her düğüm, animasyon ve sinyal bağlantısı editörde görünür." },
      { title: "Miras alınan öğeler", text: "Su, hurma ve yıldız tek bir toplanabilir sahneden, engeller tek bir öğe sahnesinden türetilir." },
      { title: "Mobil önce", text: "Mobile renderer, ETC2/ASTC dokular, tam ekran, Android geri tuşu ve arka plana geçince kendiliğinden mola." },
    ],
    sample: {
      filename: "scripts/game/caravan.gd",
      caption:
        "Yük develeri baş devenin birkaç kare önceki yüksekliğini izler; geçmiş, deve sayısı kadar kısa tutulur. Kervanın tek sıra halinde kıvrılması bu birkaç satırdan gelir.",
      code: FOLLOW_SOURCE,
    },
    stack: STACK,
  },

  workflow: {
    headline: [
      { text: "Yapay zeka ajanlarıyla,", tone: "accent" },
      { text: "insan denetiminde üretildi." },
    ],
    intro:
      "Yıldızların Kervanı, yapay zeka ajanlarını bir ekip gibi yönettiğim üretim düzeninin Godot'daki ilk örneği. Tasarım, zevk ve her yayın kararı bende; tekrar eden iş ajanlarda.",
    steps: [
      { title: "Görseller üretilir, elle seçilir", text: "Sprite sayfaları, parallax katmanları ve arayüz parçaları Nano Banana ile üretilir; bir Python hattı yeşil perdeyi temizler, kareleri böler ve ölçekler." },
      { title: "Sesler ve müzik", text: "Ortam müziği ve efekt sesleri ElevenLabs ile üretildi; seviyeleri oyunun içinde dinlenerek ayarlandı." },
      { title: "Editör ajanla sürülür", text: "Ajan Godot editörünü çalıştırır, oyunu oynatır, ekran görüntüsü alır ve kayıtları okur. Bir iş, çalıştığı görülmeden bitmiş sayılmaz." },
      { title: "Gerçek cihazda denenir", text: "Her sürüm Android emülatöründe ve gerçek bir telefonda kurulup açılır; geri tuşu gibi sorunlar orada yakalanır." },
    ],
  },

  roadmap: {
    done: [
      "Yatay, yan kaydırmalı oynanış; parmakla yönlendirilen kervan",
      "5 şehir, gündüz ve gece atmosferi, 15 yıldız",
      "Animasyonlu ana menü, Yolculuk Haritası, bölüm sonu ve ayarlar",
      "Müzik, efekt sesleri, parçacıklar ve kamera sarsıntısı",
      "İmzalı Android APK; emülatörde ve gerçek telefonda denendi",
    ],
    next: [
      "Google Play için AAB paketi ve mağaza sayfası",
      "İngilizce dil desteği",
      "Yeni şehirler ve engeller",
      "Günlük yolculuk ve başarımlar",
    ],
    note: "Oyun geliştirme aşamasında ve henüz mağazada değil. Android'de emülatörde ve bir Galaxy A54'te denendi; iOS sürümü yok. Arayüz şimdilik yalnızca Türkçe.",
  },

  cta: {
    title: "Bir oyun fikrin mi var?",
    text: "Kısa oturumlu, sıcak ve özenli mobil oyunları prototipten mağazaya kadar geliştiriyorum: oynanış, görseller, ses ve yayın. Fikrini 15 dakikada konuşalım.",
  },

  teaser: {
    kicker: "Godot ile mobil oyun",
    text: "Çölü geçen bir kervanın yan kaydırmalı oyunu: parmakla yönlendir, su, hurma ve yıldız topla, beş şehre ulaş. Gündüz güneşin, gece ayın ve fenerlerin altında.",
    ctaLabel: "Oyunu incele",
    phones: [
      { image: { ...SHOTS.night, alt: "Gece bölümünde kervan" }, caption: "Gece" },
      { image: { ...SHOTS.title, alt: "Başlık ekranı" }, caption: "Başlık" },
      { image: { ...SHOTS.map, alt: "Yolculuk Haritası" }, caption: "Harita" },
    ],
  },

  seo: {
    title: "Yıldızların Kervanı: Godot ile yapılmış yan kaydırmalı mobil kervan oyunu",
    description:
      "Çölü geçen bir kervanın Android oyunu: parmakla yönlendir, su, hurma ve yıldız topla; kum fırtınası, yılan ve haramilerden kaç. Beş şehir, gündüz ve gece, on beş yıldız. Godot 4 ve GDScript ile, açık kaynak.",
    keywords: [
      "Yıldızların Kervanı",
      "kervan oyunu",
      "Godot mobil oyun",
      "GDScript",
      "Android oyun",
      "yan kaydırmalı oyun",
      "aile oyunu",
      "mobil oyun geliştirme",
    ],
  },
};

export default kervanTr;
