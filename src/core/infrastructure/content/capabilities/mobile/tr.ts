import type { Capability } from "../../../../domain/entities";

const mobile: Capability = {
  id: "mobile",
  slug: "mobil-uygulama-gelistirme",
  shortTitle: "Mobil uygulama",
  title: { lead: "Mobil", accent: "Uygulama" },
  hero: {
    eyebrow: "iOS, Android ve web",
    title: "Mobil uygulama geliştirme",
    slogan: "Tek çekirdekten iOS, Android ve web.",
    summary:
      "iOS ve Android uygulamaları geliştiriyorum; aynı çekirdek web sürümünü de besler. Yapay zeka ajanları ekranları ve iş kurallarını paralel üretir, mimari ve her yayının onayı bende kalır. İş kuralları bir kez yazılır, üç platform aynı davranır.",
    visual: { kind: "project" },
  },
  deliverables: [
    {
      title: "Tek kod tabanından üç platform",
      text: "iOS, Android ve web sürümü aynı iş kurallarını paylaşır; bir düzeltme her platforma birlikte gider.",
    },
    {
      title: "Canlı güncellenen ekranlar",
      text: "Bir kullanıcının yaptığı değişiklik gruptaki herkesin ekranına kendiliğinden yansır; aynı anda yapılan dokunuşlar çakışmaz.",
    },
    {
      title: "Bildirimler",
      text: "FCM, Web Push ve zamanlanmış günlük hatırlatmalar; gerçek cihazda denenmiş bildirim akışları.",
    },
    {
      title: "Herkesin kullanabileceği arayüz",
      text: "Büyük dokunma hedefleri, ayarlanabilir yazı boyutu, sade dil ve açık ile koyu tema.",
    },
    {
      title: "Mağaza yayını ve uygulama içi güncelleme",
      text: "EAS derlemeleri, Google Play ve App Store süreçleri, mağazaya uğramadan gelen hızlı güncellemeler.",
    },
  ],
  proof: [
    {
      projectSlug: "hatim-app",
      note: "Kur'an'ı birlikte hatmetmek için grup uygulaması: canlı güncellenen cüz paylaşımı, kitap gibi sayfa çeviren okuyucu, meal ve tilâvet. Web sürümü hatim.app'te yayında, Android sürümü Google Play kapalı testinde.",
    },
  ],
  approach: [
    {
      title: "Kural önce, ekran sonra",
      text: "İş kuralı saf fonksiyonlar olarak ortak pakette yazılır; mobil, web ve sunucu aynı kuralı kullanır.",
    },
    {
      title: "Çift dokunuşa dayanıklı sunucu",
      text: "Satır kilidi, koşullu güncelleme ve tekrar anahtarı sayesinde aynı işlem iki kez gelse de veri bozulmaz.",
    },
    {
      title: "Ajan üretir, ekranı ben onaylarım",
      text: "Ajanlar her paketin kural belgesini okuyarak çalışır; her ekran simülatörde görüntüyle doğrulanır, bildirimler gerçek cihazda denenir ve birleştirme kararı bende.",
    },
    {
      title: "Tek gönderimle yayın",
      text: "Test, derleme, sunucu yayını ve sağlık kontrolü otomatik çalışır; sorun çıkarsa önceki sürüme dönülür.",
    },
  ],
  stack: ["Expo", "React Native", "Reanimated", "Next.js", "TypeScript", "Hono", "PostgreSQL", "Swift · Kotlin · Flutter"],
  faqs: [
    {
      id: "native",
      question: "Uygulama yerel (native) gibi hissettirir mi?",
      answer:
        "Evet. Expo ve React Native yerel bileşenlerle çalışır; animasyonlar Reanimated ile cihazın kendi iş parçacığında akar. Gerektiğinde Swift ya da Kotlin ile yerel modül yazılır.",
    },
    {
      id: "web-version",
      question: "Aynı uygulamanın web sürümü de olur mu?",
      answer:
        "Olur. İş kuralları ortak pakette durduğu için web sürümü Next.js ile aynı çekirdeği kullanır; iki ayrı ürün yönetmeniz gerekmez.",
    },
    {
      id: "stores",
      question: "Mağaza yayınını da sen mi yürütüyorsun?",
      answer:
        "Evet. Derleme, mağaza kayıtları, ekran görüntüleri, kapalı test ve inceleme süreci dahil. Geliştirici hesapları sizin adınıza açılır.",
    },
    {
      id: "offline",
      question: "Uygulama internet yokken çalışır mı?",
      answer:
        "Gerektiği ölçüde. Okuma ve sık kullanılan veriler cihazda saklanır; bağlantı gelince değişiklikler sunucuyla eşitlenir.",
    },
    {
      id: "maintenance",
      question: "Yayından sonra güncellemeler nasıl gelir?",
      answer:
        "Kod değişiklikleri mağaza incelemesi beklemeden uygulama içi güncellemeyle, yerel değişiklikler yeni mağaza sürümüyle gelir. Aylık bakım seçeneği vardır.",
    },
  ],
  card: {
    text: "Expo ve React Native ile iOS ve Android; aynı çekirdekten web sürümü, bildirimler ve mağaza yayını.",
  },
  seo: {
    title: "Mobil Uygulama Geliştirme: iOS, Android, Web · Emrah Atalay",
    description:
      "Expo ve React Native ile iOS ve Android uygulama geliştirme; aynı çekirdekten web sürümü. Bildirimler, mağaza yayını ve insan onaylı kod. Örnek: Hatim App.",
    keywords: [
      "mobil uygulama geliştirme",
      "mobil uygulama geliştirici",
      "React Native geliştirici",
      "Expo uygulama geliştirme",
      "iOS Android uygulama",
      "freelance mobil geliştirici",
    ],
  },
};

export default mobile;
