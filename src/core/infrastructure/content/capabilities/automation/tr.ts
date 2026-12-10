import type { Capability } from "../../../../domain/entities";

const automation: Capability = {
  id: "automation",
  slug: "yapay-zeka-otomasyonu",
  shortTitle: "Yapay zeka otomasyonu",
  title: { lead: "Yapay zeka", accent: "Otomasyonu" },
  hero: {
    eyebrow: "Ajanlar, entegrasyonlar, MCP",
    title: "Yapay zeka otomasyonu ve ajan entegrasyonu",
    slogan: "Angaryayı ajan yapar, son sözü siz söylersiniz.",
    summary:
      "Tekrarlayan iş akışlarını yapay zeka ajanları ve entegrasyonlarla otomatikleştiriyorum. Ajan taslak hazırlar, sınıflandırır, raporlar; yayın, gönderim ya da ödeme gibi geri alınamayan adımlar her zaman insan onayından geçer.",
    visual: { kind: "project" },
  },
  deliverables: [
    {
      title: "Akış tabanlı otomasyonlar",
      text: "Bir tetikleyiciyle başlayan, koşullara göre dallanan ve CRM, e-posta, Slack ya da Telegram gibi araçlara iş dağıtan akışlar.",
    },
    {
      title: "Ürününüze bağlanan MCP sunucusu",
      text: "Claude ve benzeri ajanların ürününüzde yetkileri sınırlı araçlarla çalışmasını sağlayan, her çağrıyı kaydeden sunucular.",
    },
    {
      title: "Onay kuyruğu",
      text: "Ajanın hazırladığı her içerik ya da işlem, ekipten biri onaylayana kadar bekler; kimin neyi onayladığı kayıtlıdır.",
    },
    {
      title: "Yanıt taslakları ve raporlar",
      text: "Yorum ve mesajlara yapay zeka yanıt taslağı, verilerden düzenli rapor ve özet üretimi.",
    },
    {
      title: "Betik ve veri işleri",
      text: "Python ve n8n ile veri toplama, dönüştürme ve sistemler arası aktarım işleri.",
    },
  ],
  proof: [
    {
      projectSlug: "izly-app",
      note: "Sosyal medya panelinde akış tabanlı otomasyonlar, Telegram botu, yapay zeka yanıt taslakları ve raporları. 94 araçlı MCP sunucusu sayesinde ajanlar gönderi hazırlar, istatistik okur, yorum yanıtlar; hepsi onay kuyruğunda bekler.",
    },
  ],
  approach: [
    {
      title: "Önce süreci yazıya dökmek",
      text: "Otomasyondan önce mevcut iş akışı adım adım çıkarılır; hangi adımın ajana, hangisinin insana kalacağı birlikte belirlenir.",
    },
    {
      title: "En az yetki",
      text: "Ajan yalnız işi için gereken araçlara erişir; depolama anahtarlarını görmez, yüklemeler kısa ömürlü tek kullanımlık bağlantılarla yapılır.",
    },
    {
      title: "Denetim kaydı",
      text: "Her çağrı, yapan kişi ve kullanılan anahtarla birlikte kaydedilir; bir hatanın kaynağı sonradan bulunabilir.",
    },
    {
      title: "Ajanlarla birlikte tasarım",
      text: "Araçların adları ve açıklamaları onları kullanacak ajanlarla denenerek yazılır; ajan tahmin etmek zorunda kalmaz.",
    },
  ],
  stack: ["LLM ajanları", "MCP", "Claude · ChatGPT · Gemini", "n8n", "Python", "TypeScript", "PostgreSQL"],
  faqs: [
    {
      id: "what-to-automate",
      question: "Hangi işler otomatikleştirilmeye uygun?",
      answer:
        "Tekrarlayan, kuralı tarif edilebilen ve sonucu kontrol edilebilen işler: talepleri sınıflandırmak, yanıt taslağı hazırlamak, rapor çıkarmak, sistemler arasında veri taşımak.",
    },
    {
      id: "control",
      question: "Ajan yanlış bir şey yaparsa ne olur?",
      answer:
        "Geri alınamayan adımlar insan onayı olmadan çalışmaz. Ajan taslak hazırlar, onay kuyruğuna bırakır; her çağrı denetim kaydına yazılır.",
    },
    {
      id: "mcp",
      question: "MCP nedir, neden önemli?",
      answer:
        "Model Context Protocol, yapay zeka ajanlarının bir ürünün araçlarını standart bir yolla kullanmasını sağlar. Ürününüze bir MCP sunucusu eklendiğinde Claude gibi ajanlar onunla doğrudan çalışabilir.",
    },
    {
      id: "data",
      question: "Verilerimiz yapay zeka hizmetlerine gönderiliyor mu?",
      answer:
        "Yalnız işin gerektirdiği kadarı. Hangi verinin hangi modele gideceği tasarım aşamasında belirlenir; hassas alanlar maskelenir ya da yerel modellerle işlenir.",
    },
    {
      id: "tools",
      question: "Mevcut araçlarımızla çalışır mı?",
      answer:
        "Çoğunlukla evet. API'si ya da web kancası olan araçlar akışa bağlanır; olmayanlar için betik ya da ara katman yazılır.",
    },
  ],
  card: {
    text: "Akış otomasyonları, MCP sunucuları ve onay kuyruğuyla çalışan yapay zeka ajanları; geri alınamayan adımlar insanda.",
  },
  seo: {
    title: "Yapay Zeka Otomasyonu ve AI Ajanları · Emrah Atalay",
    description:
      "Yapay zeka ajanları, MCP sunucuları ve akış otomasyonlarıyla tekrarlayan işlerin otomasyonu. Onay kuyruğu, denetim kaydı ve en az yetkiyle güvenli kurulum.",
    keywords: [
      "yapay zeka otomasyonu",
      "AI ajanları",
      "MCP sunucusu geliştirme",
      "iş akışı otomasyonu",
      "n8n otomasyon",
      "LLM entegrasyonu",
    ],
  },
};

export default automation;
