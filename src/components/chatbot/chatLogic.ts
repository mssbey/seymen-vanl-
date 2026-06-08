import type { ChatContext, ConditionKey, Message, QuickReply, StepId } from "./types";

const id = () => Math.random().toString(36).slice(2);
const m = (
  text: string,
  quickReplies?: QuickReply[],
  extra: Partial<Message> = {}
): Message => ({
  id: id(),
  sender: "bot",
  text,
  timestamp: Date.now(),
  quickReplies,
  ...extra,
});

// ──────────────────────────────────────────────────────────────────────
// Condition catalogue
// ──────────────────────────────────────────────────────────────────────
export const CONDITIONS: Record<
  ConditionKey,
  { label: string; explanation: string; recommendation: string }
> = {
  artikulasyon: {
    label: "Artikülasyon Bozukluğu",
    explanation:
      "Belirli seslerin doğru üretilememesi durumudur (örn. 'r', 's' sesleri).",
    recommendation:
      "Doğru ses üretimi için bireyselleştirilmiş artikülasyon terapisi ile genellikle hızlı ilerleme sağlanır.",
  },
  kekemelik: {
    label: "Kekemelik (Akıcılık Bozukluğu)",
    explanation:
      "Konuşma akışında tekrarlar, uzatmalar veya bloklar görülür.",
    recommendation:
      "Kanıta dayalı akıcılık terapisi ve psikososyal destekle belirgin iyileşme mümkündür.",
  },
  gecikmis_dil: {
    label: "Gecikmiş Dil ve Konuşma",
    explanation:
      "Yaşına uygun dil/konuşma becerilerinin geride kalmasıdır. Erken müdahale çok önemlidir.",
    recommendation:
      "Erken yaşta başlayan oyun temelli ve aile odaklı terapi ile çocuklar yaşıtlarını yakalayabilir.",
  },
  apraksi: {
    label: "Konuşma Apraksisi",
    explanation:
      "Konuşma için gereken motor planlamada güçlük yaşanır; sesler tutarsız üretilir.",
    recommendation:
      "Yoğun motor planlama egzersizleri içeren bireysel terapi önerilir.",
  },
  fonolojik: {
    label: "Fonolojik Bozukluk",
    explanation:
      "Ses örüntülerinin sistematik olarak hatalı kullanılmasıdır (örn. 'k' yerine 't').",
    recommendation:
      "Fonolojik süreçleri hedefleyen yapılandırılmış terapi ile etkili sonuç alınır.",
  },
  afazi: {
    label: "Afazi",
    explanation:
      "İnme veya beyin hasarı sonrası dil ve iletişim becerilerinde kayıp.",
    recommendation:
      "Bireye özel rehabilitasyon programıyla iletişim becerileri yeniden kazandırılabilir.",
  },
  yutma: {
    label: "Yutma Bozukluğu (Disfaji)",
    explanation:
      "Sıvı/katı yiyecekleri yutmada zorluk veya güvenli olmayan yutma görülür.",
    recommendation:
      "Klinik değerlendirme ve güvenli beslenme stratejileri ile yutma terapisi gerekir.",
  },
  ses: {
    label: "Ses Bozukluğu",
    explanation:
      "Ses kısıklığı, ses kalitesinde değişiklik veya ses yorgunluğu yaşanır.",
    recommendation:
      "Ses hijyeni ve hedefe yönelik ses terapisi ile iyileşme sağlanır.",
  },
  selektif_mutizm: {
    label: "Selektif Mutizm",
    explanation:
      "Çocuğun belirli ortamlarda (örn. okul) konuşmaması durumudur. Anksiyete ile ilişkilidir.",
    recommendation:
      "Kademeli maruz bırakma ve aile-okul iş birliği içeren çok yönlü terapi etkilidir.",
  },
  dizartri: {
    label: "Dizartri",
    explanation:
      "Konuşmayı sağlayan kasların güçsüzlüğüne bağlı konuşma bozukluğudur.",
    recommendation:
      "Kas gücü ve koordinasyonu artıran motor konuşma terapisi uygulanır.",
  },
  otizm: {
    label: "Otizm Spektrumunda İletişim Desteği",
    explanation:
      "Sosyal iletişim ve dil becerilerinde farklılıklar görülebilir.",
    recommendation:
      "DIR/Floortime gibi gelişimsel ve aile katılımlı yaklaşımlar etkili sonuç verir.",
  },
  serebral_palsi: {
    label: "Serebral Palsi Kaynaklı Konuşma",
    explanation:
      "Nörolojik nedenlerle konuşma motor kontrolünde güçlük görülür.",
    recommendation:
      "Multidisipliner ekiple yürütülen bireyselleştirilmiş terapi planı önerilir.",
  },
  expert: {
    label: "Uzman Değerlendirmesi",
    explanation:
      "Belirttiğiniz durum birden fazla alanı içerebilir.",
    recommendation:
      "Detaylı değerlendirme için uzmanımızla bir görüşme planlamanızı öneriyoruz.",
  },
};

// ──────────────────────────────────────────────────────────────────────
// Symptom → condition keyword classifier
// ──────────────────────────────────────────────────────────────────────
const SYMPTOM_KEYWORDS: Array<{ keywords: string[]; condition: ConditionKey }> = [
  { keywords: ["kekel", "tekrar", "takıl", "blok"], condition: "kekemelik" },
  { keywords: ["r diyemi", "harf", "ses çıkar", "yanlış telaffuz", "söyleyemiyor", "söyleyemi", "telaffuz"], condition: "artikulasyon" },
  { keywords: ["konuşmuyor", "hiç konuşm", "geç konuş", "kelime yok", "az kelime", "geri kalmış"], condition: "gecikmis_dil" },
  { keywords: ["okulda konuşm", "sadece evde", "yabancı yan", "selektif"], condition: "selektif_mutizm" },
  { keywords: ["yutma", "boğul", "yutkun"], condition: "yutma" },
  { keywords: ["ses kıs", "ses yorul", "ses kal", "kısıklık"], condition: "ses" },
  { keywords: ["inme", "felç", "afazi", "konuşamıyor yetişkin"], condition: "afazi" },
  { keywords: ["otizm", "göz teması", "sosyal", "tekrarlayıcı"], condition: "otizm" },
  { keywords: ["serebral", "cp", "kas"], condition: "serebral_palsi" },
  { keywords: ["motor planlama", "tutarsız ses", "apraksi"], condition: "apraksi" },
  { keywords: ["k yerine t", "fonolojik", "ses örüntü"], condition: "fonolojik" },
  { keywords: ["dizartri", "kas zayıf"], condition: "dizartri" },
];

export function classifyFromText(text: string, ctx: ChatContext): ConditionKey {
  const t = text.toLocaleLowerCase("tr-TR");
  let best: { condition: ConditionKey; score: number } | null = null;
  for (const rule of SYMPTOM_KEYWORDS) {
    const score = rule.keywords.reduce((s, kw) => (t.includes(kw) ? s + 1 : s), 0);
    if (score > 0 && (!best || score > best.score)) {
      best = { condition: rule.condition, score };
    }
  }
  if (best) return best.condition;

  const hay = ctx.symptoms.join(" ").toLocaleLowerCase("tr-TR");
  for (const rule of SYMPTOM_KEYWORDS) {
    if (rule.keywords.some((kw) => hay.includes(kw))) return rule.condition;
  }

  if (ctx.age_group === "0-3" || ctx.age_group === "3-6") return "gecikmis_dil";
  if (ctx.age_group === "yasli") return "afazi";

  return "expert";
}

// ──────────────────────────────────────────────────────────────────────
// Intent detection on free text — used by widget BEFORE classify fallback
// ──────────────────────────────────────────────────────────────────────
export type Intent = "booking" | "pricing" | "info" | null;

export function detectIntent(text: string): Intent {
  const t = text.toLocaleLowerCase("tr-TR").trim();
  if (/\b(randevu|rezervasyon|görüşme|seans al|appointment|book)\b/.test(t)) return "booking";
  if (/\b(fiyat|ücret|kaç para|ne kadar|maliyet|price)\b/.test(t)) return "pricing";
  if (/\b(bilgi|hakkında|nedir|nasıl çalış|öğren)\b/.test(t)) return "info";
  return null;
}

// ──────────────────────────────────────────────────────────────────────
// Validators for sequential lead capture
// ──────────────────────────────────────────────────────────────────────
export const validators = {
  name: (v: string) => /^[\p{L}][\p{L}\s'’.-]{1,}\s+[\p{L}][\p{L}\s'’.-]{1,}$/u.test(v.trim()),
  phone: (v: string) => /^[+0-9\s()-]{10,}$/.test(v.trim()) && v.replace(/\D/g, "").length >= 10,
  email: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  city: (v: string) => v.trim().length >= 2,
};

// Steps that should capture free-text input and store it on context
export const LEAD_INPUT_STEPS: StepId[] = [
  "ask_name",
  "ask_phone",
  "ask_email",
  "ask_city",
];

// ──────────────────────────────────────────────────────────────────────
// Step graph
// ──────────────────────────────────────────────────────────────────────
export function buildStep(step: StepId, ctx: ChatContext): Message[] {
  switch (step) {
    case "greeting":
      return [
        m("Merhaba 👋 Ben Kişisel Asistan."),
        m("Size en doğru şekilde yardımcı olabilmem için birkaç kısa sorum olacak. Nasıl yardımcı olabilirim?", [
          { label: "Hemen randevu almak istiyorum", next: "ask_name", set: { key: "track", value: "booking" }, icon: "📅" },
          { label: "Konuşma problemi yaşıyorum", next: "ask_age_group", set: { key: "track", value: "speech" }, icon: "💬" },
          { label: "Çocuğum için destek arıyorum", next: "ask_age_group", set: { key: "track", value: "child" }, icon: "👶" },
          { label: "Bilgi almak istiyorum", next: "track_info", set: { key: "track", value: "info" }, icon: "ℹ️" },
        ]),
      ];

    case "track_info":
      return [
        m("Tabii, hangi konuda bilgi almak istersiniz?", [
          { label: "Hizmetler hakkında", next: "info_services", icon: "🩺" },
          { label: "Online terapi", next: "info_online", icon: "💻" },
          { label: "Fiyatlar", next: "info_pricing", icon: "💳" },
          { label: "Randevu oluştur", next: "ask_name", set: { key: "track", value: "booking" }, icon: "📅" },
        ]),
      ];

    case "info_services":
      return [
        m(
          "Artikülasyon, kekemelik, gecikmiş dil, afazi, ses, yutma ve otizm gibi pek çok alanda bireyselleştirilmiş terapi sunuyoruz."
        ),
        m("Bir değerlendirme randevusu oluşturmak ister misiniz?", [
          { label: "Evet, randevu al", next: "ask_name", set: { key: "track", value: "booking" }, icon: "✅" },
          { label: "Önce sorularım var", next: "ask_age_group", set: { key: "track", value: "speech" }, icon: "❓" },
        ]),
      ];

    case "info_online":
      return [
        m("Online terapi seansları, yüz yüze terapi kadar etkili olabilir ve esnek saatlerde planlanır. 💻"),
        m("Sizin için bir randevu oluşturalım mı?", [
          { label: "Evet, devam et", next: "ask_name", set: { key: "track", value: "booking" }, icon: "📅" },
          { label: "WhatsApp'tan yazayım", next: "end", icon: "💬" },
        ]),
      ];

    case "info_pricing":
      return [
        m("Fiyatlar; seans tipine, süresine ve danışan ihtiyacına göre değişmektedir. 💳"),
        m("Sizi en doğru şekilde yönlendirebilmem için kısa bir randevu oluşturmamı ister misiniz? Uzmanımız size detayları net olarak iletecek."),
        m("Devam edelim mi?", [
          { label: "Evet, randevu oluştur", next: "ask_name", set: { key: "track", value: "booking" }, icon: "✅" },
          { label: "WhatsApp'tan yazayım", next: "end", icon: "💬" },
        ]),
      ];

    case "ask_age_group":
      return [
        m(
          ctx.track === "child"
            ? "Çocuğunuz hangi yaş grubunda? 👶"
            : "Hangi yaş grubu için soruyorsunuz?",
          [
            { label: "0–3 yaş", next: "ask_duration", set: { key: "age_group", value: "0-3" } },
            { label: "3–6 yaş", next: "ask_duration", set: { key: "age_group", value: "3-6" } },
            { label: "6–12 yaş", next: "ask_duration", set: { key: "age_group", value: "6-12" } },
            { label: "12–18 yaş", next: "ask_duration", set: { key: "age_group", value: "12-18" } },
            { label: "Yetişkin", next: "ask_duration", set: { key: "age_group", value: "yetiskin" } },
            { label: "65+ yaş", next: "ask_duration", set: { key: "age_group", value: "yasli" } },
          ]
        ),
      ];

    case "ask_duration":
      return [
        m("Anladım. Bu durum ne zamandır var? ⏳", [
          { label: "Yeni fark ettim", next: "ask_symptoms", set: { key: "duration", value: "yeni" } },
          { label: "Birkaç aydır", next: "ask_symptoms", set: { key: "duration", value: "aylar" } },
          { label: "Yıllardır", next: "ask_symptoms", set: { key: "duration", value: "yillar" } },
        ]),
      ];

    case "ask_symptoms":
      return [
        m(
          "Aşağıdakilerden size en yakın olanı seçebilir veya kendi sözcüklerinizle yazabilirsiniz. ✍️",
          [
            { label: "Anlaşılmada zorlanma", next: "classify", icon: "🗣️" },
            { label: "Kekemelik / ses tekrarı", next: "classify", icon: "🔁" },
            { label: "Belirli sesleri söyleyemiyor", next: "classify", icon: "🔤" },
            { label: "Hiç konuşmuyor", next: "classify", icon: "🤐" },
            { label: "Sadece bazı ortamlarda konuşmuyor", next: "classify", icon: "🏫" },
            { label: "Yutmada güçlük", next: "classify", icon: "🥄" },
            { label: "Ses kısıklığı / yorgunluğu", next: "classify", icon: "🎤" },
            { label: "İnme sonrası konuşma kaybı", next: "classify", icon: "🧠" },
          ]
        ),
      ];

    case "classify": {
      const condition = ctx.detected ?? classifyFromText(ctx.symptoms.join(" "), ctx);
      const c = CONDITIONS[condition];
      return [
        m(`Anladım. Bu durum **${c.label}** ile ilişkili olabilir.`),
        m(c.explanation),
        m(`💡 ${c.recommendation}`),
        m("Endişelenmeyin — doğru destekle çok güzel sonuçlar alıyoruz. Size uygun bir değerlendirme randevusu oluşturalım mı? 📅", [
          { label: "Evet, randevu al", next: "ask_name", set: { key: "track", value: "booking" }, icon: "✅" },
          { label: "Önce başka soru sorayım", next: "ask_symptoms", icon: "❓" },
          { label: "WhatsApp'tan iletişim", next: "end", icon: "💬" },
        ]),
      ];
    }

    // ── Sequential lead capture ──────────────────────────────────────
    case "ask_name":
      return [
        m("Harika! 🌿 Sizinle randevu sürecini başlatalım."),
        m("Öncelikle adınızı ve soyadınızı yazar mısınız?"),
      ];

    case "ask_phone":
      return [
        m(`Teşekkürler ${firstName(ctx.name)} 🙌`),
        m("Şimdi size ulaşabileceğimiz bir telefon numarası alabilir miyim?"),
      ];

    case "ask_email":
      return [
        m("Mükemmel ✅"),
        m("İsterseniz e-posta adresinizi de paylaşabilirsiniz. (Bu adım isteğe bağlıdır — geçmek için “geç” yazmanız yeterli.)"),
      ];

    case "ask_city":
      return [
        m("Hangi şehirde yaşıyorsunuz? 🌍"),
      ];

    case "ask_appointment_when":
      return [
        m("Şimdi sizin için uygun bir tarih belirleyelim. 📅", [
          { label: "Bugün", next: "ask_appointment_time", set: { key: "appointment_date", value: today(0) } },
          { label: "Yarın", next: "ask_appointment_time", set: { key: "appointment_date", value: today(1) } },
          { label: "Bu hafta içi", next: "ask_appointment_time", set: { key: "appointment_date", value: nextWeekday() } },
          { label: "Önümüzdeki hafta", next: "ask_appointment_time", set: { key: "appointment_date", value: today(7) } },
        ]),
      ];

    case "ask_appointment_time":
      return [
        m("Hangi zaman dilimi sizin için uygun olur? ⏰", [
          { label: "Sabah (09:00 – 12:00)", next: "confirm_appointment", set: { key: "appointment_time", value: "Sabah" }, icon: "🌅" },
          { label: "Öğleden sonra (13:00 – 17:00)", next: "confirm_appointment", set: { key: "appointment_time", value: "Öğleden sonra" }, icon: "☀️" },
          { label: "Akşam (17:00 – 20:00)", next: "confirm_appointment", set: { key: "appointment_time", value: "Akşam" }, icon: "🌙" },
        ]),
      ];

    case "confirm_appointment":
      return [
        m(
          [
            "Bilgilerinizi özetliyorum 📋",
            ``,
            `👤 **${ctx.name ?? "-"}**`,
            `📞 ${ctx.phone ?? "-"}`,
            ctx.email ? `✉️ ${ctx.email}` : null,
            ctx.city ? `🌍 ${ctx.city}` : null,
            `📅 ${formatDate(ctx.appointment_date)} · ${ctx.appointment_time ?? "-"}`,
          ]
            .filter(Boolean)
            .join("\n")
        ),
        m("Randevunuzu oluşturuyorum, doğru mu? ✅", [
          { label: "Evet, onaylıyorum", next: "submitting_lead", icon: "✅" },
          { label: "Tarihi değiştir", next: "ask_appointment_when", icon: "📅" },
          { label: "Bilgileri düzenle", next: "ask_name", icon: "✏️" },
        ]),
      ];

    case "submitting_lead":
      return [m("Randevunuz oluşturuluyor… ⏳")];

    case "lead_success":
      return [
        m("Talebiniz alındı! ✅"),
        m(
          `Teşekkürler ${firstName(ctx.name)}. Uzmanımız en kısa sürede ${ctx.phone ?? "verdiğiniz numaradan"} sizinle iletişime geçecek. 🙌`
        ),
        m("Acil durumlar için WhatsApp'tan da yazabilirsiniz.", [
          { label: "Yeni bir soru", next: "greeting", icon: "🔄" },
          { label: "WhatsApp'tan yaz", next: "end", icon: "💬" },
          { label: "Görüşürüz 👋", next: "end" },
        ]),
      ];

    case "fallback_expert":
      return [
        m("Belirttiğiniz durum birden fazla alanı içerebilir."),
        m("Detaylı değerlendirme için uzmanımızla bir görüşme planlamanızı öneririz. 🩺", [
          { label: "Randevu oluştur", next: "ask_name", set: { key: "track", value: "booking" }, icon: "📅" },
        ]),
      ];

    case "end":
      return [m("Görüşmek üzere! İyi günler dileriz 🌿")];

    default:
      return [];
  }
}

// ──────────────────────────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────────────────────────
function firstName(full?: string): string {
  if (!full) return "";
  return full.trim().split(/\s+/)[0];
}

function today(offset = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

function nextWeekday(): string {
  const d = new Date();
  let i = 1;
  while (i < 8) {
    const t = new Date(d);
    t.setDate(d.getDate() + i);
    const day = t.getDay();
    if (day !== 0 && day !== 6) return t.toISOString().slice(0, 10);
    i++;
  }
  return today(1);
}

function formatDate(iso?: string): string {
  if (!iso) return "-";
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("tr-TR", { day: "2-digit", month: "long", year: "numeric", weekday: "long" });
  } catch {
    return iso;
  }
}
