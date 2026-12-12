import type { Capability } from "../../../../domain/entities";

const aiDev: Capability = {
  id: "ai-dev",
  slug: "yapay-zeka-ile-yazilim-gelistirme",
  shortTitle: "Yapay zeka ile geliştirme",
  title: { lead: "Yapay zeka ile", accent: "Geliştirme" },
  hero: {
    eyebrow: "Ajan ekibi, insan onayı",
    title: "Yapay zeka ile yazılım geliştirme",
    slogan: "Yapay zeka hızında, insan kalitesinde.",
    summary:
      "Yapay zeka ajanlarından oluşan bir ekibi yönetiyorum. Araştırma, kod, test ve belge işleri paralel ilerler; mimari, güvenlik, kod incelemesi ve yayın kararı bende kalır. Böylece tek kişilik bir stüdyo, ekip ölçeğinde ürün çıkarabilir.",
    visual: { kind: "log" },
  },
  deliverables: [
    {
      title: "Paralel üretim",
      text: "Birden çok ajan aynı anda farklı modüller üzerinde çalışır; bir özellik yazılırken bir başkasının testleri koşar.",
    },
    {
      title: "Ajanlar için yazılmış proje belgeleri",
      text: "Mimari, adlandırma ve ürün kuralları depoda yazılıdır; ajan tahmin etmek yerine ilgili belgeyi okur.",
    },
    {
      title: "Her değişiklikte insan onayı",
      text: "Ajanın ürettiği kod incelenmeden birleşmez; mimari ve güvenlik kararları ajana bırakılmaz.",
    },
    {
      title: "Ekranda doğrulanmış iş",
      text: "Bir iş tarayıcıda, simülatörde ya da oyun motorunda çalıştığı görülmeden bitmiş sayılmaz.",
    },
  ],
  proof: [
    {
      projectSlug: "izly-app",
      note: "Ajan ekibiyle geliştirilen en büyük ürün: bir ayda 334 commit. Ürün kararları, mimari ve her yayın insanda; ajanlar modül modül paralel üretti.",
    },
    {
      projectSlug: "hizir",
      note: "Ajanlar paralel olarak yazdı, test etti ve ölçtü; performans hedefleri ve yayın kararları insanda kaldı. Her teknik kararın nedeni depoda kayıtlı.",
    },
    {
      projectSlug: "out-of-office",
      note: "Unity editörü komut satırından sürüldü; 3B modeller üretildi, içerik koddan kuruldu, ses efektleri sentezlendi. Claude Code ve Codex aynı kurallarla çalıştı.",
    },
    {
      projectSlug: "hatim-app",
      note: "Her paketin kendi kural belgesi var: mimari, dini ve görsel kurallar. Ajan projeyi baştan taramaz, ilgili belgeyi okur; her ekran simülatörde doğrulanır.",
    },
    {
      projectSlug: "yildizlarin-kervani",
      note: "Görseller Nano Banana ile üretildi, sesler ElevenLabs ile; ajan Godot editörünü sürdü, oyunu oynattı ve ekran görüntüleriyle doğruladı. Her sürüm gerçek bir Android telefonda denendi.",
    },
  ],
  approach: [
    {
      title: "Kapsam ve mimari önce",
      text: "Kod yazılmadan önce sorun, veri modeli ve katmanlar belirlenir; ajanlar bu çerçevenin içinde çalışır.",
    },
    {
      title: "İşin bölünmesi",
      text: "İş, birbirini beklemeyen küçük parçalara ayrılır ve her parça ayrı bir ajana verilir.",
    },
    {
      title: "Test ve inceleme",
      text: "Her parça testlerle gelir; ayrı bir inceleme ajanı ve ardından insan incelemesi değişikliği okur.",
    },
    {
      title: "Ölçülü yayın",
      text: "Yayın otomatik denetimlerden ve sağlık kontrolünden geçer; sorun çıkarsa önceki sürüme dönülür.",
    },
  ],
  stack: ["Claude Code", "Codex", "MCP", "Git", "Otomatik test", "CI/CD"],
  faqs: [
    {
      id: "quality",
      question: "Yapay zekayla yazılan kod güvenilir mi?",
      answer:
        "Kod tek başına ajana bırakılmaz. Her değişiklik testlerle gelir, otomatik denetimlerden geçer ve insan tarafından incelenmeden birleşmez. Mimari ve güvenlik kararları her zaman insanda kalır.",
    },
    {
      id: "speed",
      question: "Yapay zeka geliştirmeyi ne kadar hızlandırır?",
      answer:
        "En çok, birbirini beklemeyen işlerde: araştırma, test, refaktör ve belgeler aynı anda ilerler. Kapsamı belirlemek, ürün kararı vermek ve incelemek yine insan zamanı gerektirir.",
    },
    {
      id: "ownership",
      question: "Kodun sahibi kim olur?",
      answer: "Siz. Kaynak kod, depolar ve altyapı sizin adınıza kurulur; ajanların kullandığı kural belgeleri de teslimin parçasıdır.",
    },
    {
      id: "projects",
      question: "Bu yöntemle hangi ürünler geliştirildi?",
      answer:
        "Bu sayfada kanıt olarak gösterilen beş ürün: izly app (SaaS), Hızır (masaüstü), Son Mesai (Unity oyunu), Hatim App (mobil ve web) ve Yıldızların Kervanı (Godot oyunu). Her birinin vaka çalışmasında iş akışı ayrıca anlatılıyor.",
    },
  ],
  card: {
    text: "Ajan ekibiyle paralel üretim; mimari, inceleme ve yayın kararı insanda. Beş ürünün ortak yöntemi.",
  },
  seo: {
    title: "Yapay Zeka ile Yazılım Geliştirme · Emrah Atalay",
    description:
      "Yapay zeka ajanlarıyla paralel yazılım geliştirme: araştırma, kod, test ve belge ajanlarda, mimari ve onay insanda. Beş üründe kanıtlanmış yöntem.",
    keywords: [
      "yapay zeka ile yazılım geliştirme",
      "yapay zeka ile uygulama geliştirme",
      "AI destekli geliştirme",
      "Claude Code",
      "AI ajanlarıyla kodlama",
      "yapay zeka geliştirici",
    ],
  },
};

export default aiDev;
