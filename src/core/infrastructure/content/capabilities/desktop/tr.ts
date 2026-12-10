import type { Capability } from "../../../../domain/entities";

const desktop: Capability = {
  id: "desktop",
  slug: "masaustu-yazilim-gelistirme",
  shortTitle: "Masaüstü yazılım",
  title: { lead: "Masaüstü", accent: "Yazılım" },
  hero: {
    eyebrow: "Windows, macOS ve Linux",
    title: "Masaüstü yazılım geliştirme",
    slogan: "Hafif, hızlı, üç işletim sisteminde.",
    summary:
      "Windows, macOS ve Linux'ta çalışan, hafif masaüstü uygulamaları geliştiriyorum. Yapay zeka ajanları paralel yazar, test eder ve ölçer; mimari, performans hedefleri ve yayın onayı bende kalır. Kurulum dosyası küçük, bellek kullanımı düşük, güncellemeler imzalıdır.",
    visual: { kind: "project" },
  },
  deliverables: [
    {
      title: "Üç işletim sistemi, tek kod tabanı",
      text: "Windows, macOS (Intel ve Apple Silicon) ve Linux derlemeleri tek bir sürüm etiketinden çıkar.",
    },
    {
      title: "Performans gerektiren motorlar",
      text: "Ağ, disk ve eşzamanlılık yoğun işler Rust ile yazılır; çökme sonrası kaldığı yerden devam edecek şekilde kurulur.",
    },
    {
      title: "Tarayıcı eklentisi ve sistem entegrasyonu",
      text: "Uygulamayla güvenli yerel köprü üzerinden konuşan eklentiler, sistem tepsisi ve işletim sistemi bildirimleri.",
    },
    {
      title: "Kurulum ve otomatik güncelleme",
      text: "Küçük kurulum dosyaları ve imzalı güncelleme paketleri; kullanıcı yeni sürümü uygulamadan alır.",
    },
  ],
  proof: [
    {
      projectSlug: "hizir",
      note: "Windows, macOS ve Linux için açık kaynak indirme yöneticisi: uyarlanabilir çok bağlantılı motor, çökmeye dayanıklı devam, Chrome ve Firefox eklentisi, HLS ve DASH video. Kurulum dosyası 8 MB altında, tepside 16 MB bellek.",
    },
  ],
  approach: [
    {
      title: "Port ve bağdaştırıcı mimarisi",
      text: "Motor her kararı verir ama ağa ya da diske doğrudan dokunmaz; bu yüzden sahte saat ve sahte ağla test edilebilir.",
    },
    {
      title: "Ölçülen iddialar",
      text: "Hız ve bellek hedefleri kısıtlı yerel sunucu, gerçek indirmeler ve işletim sisteminden okunan değerlerle ölçülür.",
    },
    {
      title: "Ajanlar paralel, kararlar insanda",
      text: "Ajanlar paralel yazar, test eder ve ölçer; performans hedefleri, mimari ve yayın kararı bende. Her kararın nedeni depoda yazılıdır.",
    },
    {
      title: "Her sürüm üç sistemde denetlenir",
      text: "Yayından önce Windows, macOS ve Linux'ta kurulum, güncelleme ve temel akışlar kontrol edilir.",
    },
  ],
  stack: ["Rust", "Tokio", "Tauri 2", "Svelte", "TypeScript", "SQLite", "Vite", "Vitest"],
  faqs: [
    {
      id: "why-tauri",
      question: "Neden Electron yerine Tauri?",
      answer:
        "Tauri işletim sisteminin kendi web görünümünü kullanır; tarayıcıyı uygulamayla birlikte taşımaz. Kurulum dosyası ve bellek kullanımı bu yüzden çok daha küçük kalır.",
    },
    {
      id: "platforms",
      question: "Uygulama Apple Silicon Mac'lerde çalışır mı?",
      answer: "Evet. macOS için Intel ve Apple Silicon derlemeleri ayrı çıkar; Windows ve Linux sürümleriyle aynı etiketten üretilir.",
    },
    {
      id: "signing",
      question: "Kurulum dosyaları imzalanıyor mu?",
      answer:
        "Güncelleme paketleri imzalıdır. Windows ve macOS kurulum dosyalarının imzası için sertifikalar sizin adınıza alınır ve derleme hattına eklenir.",
    },
    {
      id: "existing-tool",
      question: "Var olan bir iç aracı masaüstü uygulamasına dönüştürebilir misin?",
      answer:
        "Evet. Komut satırı araçları, betikler ya da web panelleri, motoru korunarak arayüzlü bir masaüstü uygulamasına taşınabilir.",
    },
  ],
  card: {
    text: "Rust ve Tauri ile Windows, macOS ve Linux; küçük kurulum, düşük bellek, imzalı otomatik güncelleme.",
  },
  seo: {
    title: "Masaüstü Yazılım Geliştirme: Rust ve Tauri · Emrah Atalay",
    description:
      "Rust ve Tauri ile Windows, macOS ve Linux için masaüstü uygulama geliştirme: hafif kurulum, düşük bellek, imzalı güncelleme. Açık kaynak örnek: Hızır.",
    keywords: [
      "masaüstü uygulama geliştirme",
      "masaüstü yazılım geliştirme",
      "Rust Tauri uygulama",
      "Windows macOS Linux uygulama",
      "Rust geliştirici",
    ],
  },
};

export default desktop;
