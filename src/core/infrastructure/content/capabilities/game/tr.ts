import type { Capability } from "../../../../domain/entities";

const game: Capability = {
  id: "game",
  slug: "mobil-oyun-gelistirme",
  shortTitle: "Mobil oyun",
  title: { lead: "Mobil", accent: "Oyun" },
  hero: {
    eyebrow: "Unity ile mobil oyun",
    title: "Unity ile mobil oyun geliştirme",
    slogan: "Prototipten mağazaya.",
    summary:
      "Mobil oyunu prototipten mağazaya taşıyorum: oyun döngüsü, zorluk ve ekonomi dengesi, içerik üretimi. Yapay zeka ajanları kodu, içeriği ve sesleri üretir; oyunun hissi ve denge kararları bende kalır. Mimari, yeni içerik için kod yazmayı gerektirmez.",
    visual: { kind: "project" },
  },
  deliverables: [
    {
      title: "Oynanabilir prototip",
      text: "Fikrin eğlenceli olup olmadığını erken görmek için çekirdek oyun döngüsü, kontroller ve ilk bölüm.",
    },
    {
      title: "Oyun döngüsü ve zorluk",
      text: "Artan zorluk, oyuncunun alışkanlığından öğrenen ama hep adil kalan engel sistemleri ve görevler.",
    },
    {
      title: "Ekonomi ve kalıcı ilerleme",
      text: "Para birimi, mağaza, kilit açma, günlük görevler ve oyunu bırakmaya değmeyecek kadar dengeli bedeller.",
    },
    {
      title: "İçerik hattı",
      text: "3B modellerin üretimi, düzenlenmesi ve oyuna aktarımı; karakter, engel ve güçlendirmelerin tanım dosyalarıyla eklenmesi.",
    },
    {
      title: "Ses, arayüz ve yerelleştirme",
      text: "UI Toolkit ile menüler, sentezlenmiş ses efektleri, Türkçe ve İngilizce arayüz.",
    },
  ],
  proof: [
    {
      projectSlug: "out-of-office",
      note: "İK robotundan kaçan son insan çalışanın sonsuz koşu oyunu: beş dünya, oyuncunun alışkanlıklarını öğrenen engel yönetmeni, meslek otomasyonu, günlük görevler ve açık kaynak, katmanlı C# mimarisi.",
    },
    {
      projectSlug: "yildizlarin-kervani",
      note: "Çölü geçen bir kervanın yan kaydırmalı Android oyunu: beş şehir, gündüz ve gece atmosferi, animasyonlu menüler ve imzalı APK. Godot 4 ve GDScript ile, açık kaynak.",
    },
  ],
  approach: [
    {
      title: "Tek yöne akan bağımlılık",
      text: "Her klasör ayrı bir assembly; sistemler birbirini tanımaz, tipli bir sinyal yoluyla haberleşir.",
    },
    {
      title: "Koddan kurulan içerik",
      text: "Editör araçları prefab'ları, tanım dosyalarını, çeviri tablosunu ve sahneyi baştan üretir; elle kurulan sahne kalmaz.",
    },
    {
      title: "Ajanlar oynatır, karar bende",
      text: "Ajanlar Unity'yi komut satırından sürer: derler, Play modunda dener, ekran görüntüsü alır. Oyunun hissi ve denge ayarı insan kararıyla kesinleşir.",
    },
    {
      title: "Adil zorluk kuralı",
      text: "Her engel dizisinde en az bir şerit açık kalır; zorluk artar ama oyuncu kaçınılmaz bir duvara çarpmaz.",
    },
  ],
  stack: ["Unity 6", "C#", "URP", "UI Toolkit", "VContainer", "Addressables", "Unity Localization", "IL2CPP · ARM64"],
  faqs: [
    {
      id: "genre",
      question: "Hangi tür oyunlar geliştiriyorsun?",
      answer:
        "Kısa oturumlu mobil oyunlar: sonsuz koşu gibi refleks ağırlıklı casual türler. Çekirdek döngüsü net olan bir fikir hızla prototiplenebilir.",
    },
    {
      id: "prototype",
      question: "Bir oyun fikrini denemek için nereden başlanır?",
      answer:
        "Oynanabilir bir prototipten. Kontroller ve çekirdek döngü çalıştığında oyunun eğlenceli olup olmadığı görülür; içerik ve ekonomi ondan sonra büyütülür.",
    },
    {
      id: "monetization",
      question: "Reklam ve uygulama içi satın alma ekleniyor mu?",
      answer:
        "Evet. Ödüllü ve geçiş reklamları, uygulama içi satın alma ve bunların oyun ekonomisiyle dengesi oyunun tasarımına göre kurulur.",
    },
    {
      id: "art",
      question: "Görseller ve 3B modeller nereden gelir?",
      answer:
        "Yapay zeka araçlarıyla üretilip Blender betikleriyle düzenlenen modeller ya da sizin sanatçınızın çizimleri. Aktarım hattı ikisini de destekler.",
    },
    {
      id: "source",
      question: "Kaynak kod ve proje dosyaları kimin olur?",
      answer: "Tamamı sizin. Unity projesi, varlıklar ve mağaza hesapları sizin adınıza kurulur ve belgeleriyle teslim edilir.",
    },
  ],
  card: {
    text: "Unity 6 ve C# ile prototipten mağazaya: oyun döngüsü, zorluk ve ekonomi dengesi, içerik hattı.",
  },
  seo: {
    title: "Unity ile Mobil Oyun Geliştirme · Emrah Atalay",
    description:
      "Unity 6 ve C# ile mobil oyun geliştirme: prototip, oyun döngüsü, zorluk ve ekonomi dengesi, içerik hattı ve mağaza hazırlığı. Örnek oyun: Son Mesai.",
    keywords: [
      "mobil oyun geliştirme",
      "Unity mobil oyun",
      "Unity geliştirici",
      "Unity C# oyun geliştirme",
      "oyun prototipi",
      "yapay zeka ile oyun geliştirme",
    ],
  },
};

export default game;
