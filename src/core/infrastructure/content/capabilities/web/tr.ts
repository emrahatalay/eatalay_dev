import type { Capability } from "../../../../domain/entities";

const web: Capability = {
  id: "web",
  slug: "web-gelistirme",
  shortTitle: "Web geliştirme",
  title: { lead: "Web", accent: "Geliştirme" },
  hero: {
    eyebrow: "Web uygulaması ve SaaS geliştirme",
    title: "Web uygulaması ve SaaS geliştirme",
    slogan: "Fikirden canlı ürüne, tek elden.",
    summary:
      "Kurumsal siteler, yönetim panelleri ve çok kiracılı SaaS ürünleri geliştiriyorum. Yapay zeka ajanları paralel üretir; mimari, güvenlik ve yayın kararı bende kalır. Sonuç hızlı açılan, arama motorlarında bulunan ve bakımı kolay bir ürün.",
    visual: { kind: "project" },
  },
  deliverables: [
    {
      title: "SaaS ve web uygulamaları",
      text: "Ekipler, roller, izinler ve denetim kaydıyla çok kiracılı uygulamalar; ödeme, e-posta ve dış servis entegrasyonları dahil.",
    },
    {
      title: "Yönetim panelleri",
      text: "Veriyi tek ekranda toplayan, işi kuyruklarla arka planda yürüten ve kimin ne yaptığını kaydeden iç araçlar.",
    },
    {
      title: "Kurumsal ve tanıtım siteleri",
      text: "Sayfaları önceden oluşturulan, iki dilli, açık ve koyu temalı siteler. Bu site de aynı yöntemle geliştirildi.",
    },
    {
      title: "Arama motoru uyumu",
      text: "Site haritası, dil karşılıkları, yapısal veri ve paylaşım görselleri ilk sürümden itibaren ürünün parçası.",
    },
    {
      title: "Yapay zeka özellikleri",
      text: "Yanıt taslakları, raporlar ve ajanların ürüne bağlanabildiği MCP sunucusu gibi, insan onayıyla çalışan yapay zeka katmanları.",
    },
  ],
  proof: [
    {
      projectSlug: "izly-app",
      note: "Instagram ve YouTube için çok kiracılı sosyal medya paneli: onay kuyruğu, zamanlanmış yayın, yorum ve DM kutusu, akış otomasyonları ve Meta reklamları. Tek Next.js uygulaması ve bir worker; app.izly.com.tr'de yayında.",
    },
  ],
  approach: [
    {
      title: "Alan modüllerine bölünmüş mimari",
      text: "Her modülün kendi domain, uygulama ve altyapı katmanı olur; yeni bir özellik ötekileri bozmadan eklenir.",
    },
    {
      title: "Ayrı kuyruk servisi gerektirmeyen arka plan işleri",
      text: "Zamanlanmış işler veritabanı satır kilitleriyle sahiplenilir; bir gönderi asla iki kez yayınlanmaz.",
    },
    {
      title: "Ajan yazar, insan onaylar",
      text: "Ajanlar modülleri proje kural belgesine göre paralel yazar ve test eder; her ekran örnek verilerle gerçek tarayıcıda denenir, onayım olmadan birleşmez.",
    },
    {
      title: "Geri alınabilen yayın",
      text: "Her dalda tip denetimi, lint ve migration testi çalışır; sağlık kontrolü düşerse önceki sürüme dönülür.",
    },
  ],
  stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Drizzle", "Tailwind", "Bun", "MCP"],
  faqs: [
    {
      id: "scope",
      question: "Ne tür web projeleri geliştiriyorsun?",
      answer:
        "Kurumsal siteler, yönetim panelleri ve SaaS ürünleri. En verimli olduğum alan, kullanıcı hesapları, roller, entegrasyonlar ve otomasyonlar içeren uygulamalar.",
    },
    {
      id: "mvp",
      question: "Bir SaaS ürününün ilk sürümü ne kadar sürer?",
      answer:
        "Kapsama bağlı. Fikir netse, temel akışları içeren ve gerçek kullanıcıya açılabilen bir ilk sürüm haftalar içinde çıkar; sonraki özellikler aynı mimarinin üzerine eklenir.",
    },
    {
      id: "seo",
      question: "Site arama motorlarında bulunur mu?",
      answer:
        "Evet. Sayfalar önceden oluşturulur ve hızlı açılır; site haritası, dil karşılıkları, yapısal veri ve paylaşım görselleri ilk sürümde hazırdır.",
    },
    {
      id: "hosting",
      question: "Uygulama nerede çalışır, kimin hesabında olur?",
      answer:
        "Sizin sunucunuzda ya da tercih ettiğiniz bulut hizmetinde. Kaynak kod, alan adı ve altyapı hesapları sizin adınıza kurulur ve belgeleriyle devredilir.",
    },
    {
      id: "existing",
      question: "Var olan bir projeyi devralıyor musun?",
      answer:
        "Evet. Önce kodu ve altyapıyı inceler, riskleri ve öncelikleri yazılı olarak paylaşırım; geliştirmeye ondan sonra başlanır.",
    },
  ],
  card: {
    text: "SaaS ürünleri, yönetim panelleri ve kurumsal siteler; ekipler, roller, entegrasyonlar ve arama motoru uyumuyla.",
  },
  seo: {
    title: "Web Uygulaması ve SaaS Geliştirme · Emrah Atalay",
    description:
      "Next.js ve TypeScript ile SaaS, yönetim paneli ve kurumsal site geliştirme. Yapay zeka destekli üretim, insan onaylı kod, yayında örnek: izly app.",
    keywords: [
      "web uygulaması geliştirme",
      "SaaS geliştirme",
      "Next.js geliştirici",
      "yönetim paneli geliştirme",
      "kurumsal web sitesi",
      "TypeScript geliştirici",
      "bağımsız web geliştirici",
    ],
  },
};

export default web;
