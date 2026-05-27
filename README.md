# Seymen Vanlı — Dil ve Konuşma Terapisti Web Sitesi

Uzman dil ve konuşma terapisti **Seymen Vanlı** için geliştirilmiş, modern, animasyonlu ve **akıllı sohbet botu** entegre edilmiş tek sayfalık (single‑page) tanıtım & randevu sitesi.

Site; hizmetleri tanıtmayı, güven oluşturmayı (sertifikalar, referanslar, süreç anlatımı) ve ziyaretçileri **chatbot üzerinden ön değerlendirme + WhatsApp randevu talebine** yönlendirmeyi amaçlar.

---

## İçindekiler

- [Teknoloji Yığını](#teknoloji-yığını)
- [Proje Yapısı](#proje-yapısı)
- [Kurulum & Çalıştırma](#kurulum--çalıştırma)
- [Sayfa Bölümleri (Sections)](#sayfa-bölümleri-sections)
- [Sertifikalar Sistemi](#sertifikalar-sistemi)
- [Akıllı Chatbot Sistemi](#akıllı-chatbot-sistemi)
  - [Genel Bakış](#genel-bakış)
  - [Mimari ve Dosya Yapısı](#mimari-ve-dosya-yapısı)
  - [Konuşma Akışı (State Machine)](#konuşma-akışı-state-machine)
  - [Niyet Tespiti (Intent Detection)](#niyet-tespiti-intent-detection)
  - [Bozukluk Sınıflandırma](#bozukluk-sınıflandırma)
  - [Lead Toplama & WhatsApp Entegrasyonu](#lead-toplama--whatsapp-entegrasyonu)
  - [Kalıcılık (LocalStorage)](#kalıcılık-localstorage)
  - [UX Detayları](#ux-detayları)
- [Floating Butonlar](#floating-butonlar)
- [Stil & Animasyonlar](#stil--animasyonlar)
- [Özelleştirme Notları](#özelleştirme-notları)
- [Deploy](#deploy)

---

## Teknoloji Yığını

- **Next.js 14** (App Router, `src/app`)
- **React 18** + **TypeScript 5**
- **Tailwind CSS 3** (utility‑first stil)
- **Framer Motion 12** (giriş animasyonları, sohbet baloncukları, hover efektleri)
- **Statik hosting uyumlu** — backend gerektirmez (Vercel, Netlify, GitHub Pages vb.)

---

## Proje Yapısı

```
seymen-vanlı/
├── data/
│   └── leads.json              # (placeholder; üretimde kullanılmıyor — bkz. Lead bölümü)
├── public/                     # statik varlıklar (resimler, favicon vb.)
├── src/
│   ├── app/
│   │   ├── layout.tsx          # kök layout, fontlar, metadata
│   │   ├── page.tsx            # ana sayfa — tüm section'ları sırayla render eder
│   │   ├── globals.css         # global Tailwind katmanları + özel sınıflar
│   │   └── fonts/              # local font dosyaları
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Process.tsx
│   │   ├── WhyMe.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── FloatingButtons.tsx     # WhatsApp / telefon kısayol butonları
│   │   ├── FloatingShapes.tsx      # arka plan dekoratif şekiller
│   │   ├── animations.tsx          # paylaşılan Framer Motion variantları
│   │   ├── certificates/
│   │   │   ├── CertificatesSection.tsx
│   │   │   ├── CertificateCard.tsx
│   │   │   └── CertificateModal.tsx
│   │   └── chatbot/
│   │       ├── ChatWidget.tsx      # ana orchestrator (state, akış, render)
│   │       ├── ChatBubble.tsx      # tek mesaj baloncuğu
│   │       ├── MessageList.tsx     # mesaj listesi + lead form yerleşimi
│   │       ├── QuickReplies.tsx    # hızlı yanıt çipleri
│   │       ├── LeadForm.tsx        # iletişim bilgileri formu (legacy yol)
│   │       ├── TypingIndicator.tsx # "..." yazıyor animasyonu
│   │       ├── chatLogic.ts        # senaryolar, validatorlar, sınıflandırma
│   │       └── types.ts            # ChatContext, Message, StepId vb. tipler
│   └── data/
│       └── certificates.ts         # sertifika listesi (API'ye geçiş yorumu mevcut)
├── tailwind.config.ts
├── next.config.mjs
├── tsconfig.json
└── package.json
```

---

## Kurulum & Çalıştırma

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # build çıktısını çalıştır
npm run lint
```

Node 18+ önerilir.

---

## Sayfa Bölümleri (Sections)

[src/app/page.tsx](src/app/page.tsx) tüm bölümleri sırayla render eder:

1. **Navbar** — sticky üst menü
2. **Hero** — büyük tanıtım, CTA
3. **About** — terapist hakkında kısa bilgi
4. **Services** — sunulan hizmetler
5. **Process** — çalışma süreci adımları
6. **WhyMe** — tercih nedenleri
7. **CertificatesSection** — sertifikalar grid + modal
8. **Testimonials** — danışan görüşleri
9. **Contact** — iletişim bilgileri
10. **Footer**
11. **FloatingButtons** — sağ alt sabit WhatsApp/telefon
12. **ChatWidget** — sağ alt sohbet botu

---

## Sertifikalar Sistemi

- Sertifika verisi: [src/data/certificates.ts](src/data/certificates.ts)
- Liste: [CertificatesSection.tsx](src/components/certificates/CertificatesSection.tsx)
- Tek kart: [CertificateCard.tsx](src/components/certificates/CertificateCard.tsx)
- Detay görüntüleme (büyütülmüş görsel): [CertificateModal.tsx](src/components/certificates/CertificateModal.tsx)

Veri kaynağı şimdilik statik bir TypeScript dosyasıdır; ileride bir admin paneli/REST endpoint'ine geçirilmesi planlanmıştır (kod içi NOT yorumlarında belirtilmiştir).

---

## Akıllı Chatbot Sistemi

### Genel Bakış

Site sağ alt köşedeki konuşma balonuyla açılan, **tamamen client‑side** çalışan bir asistan içerir. Amaç:

- Ziyaretçinin durumunu kısa sorularla anlamak,
- Olası **dil/konuşma bozukluğunu** ön‑sınıflandırmak ve bilgilendirici açıklama sunmak,
- Kullanıcıyı **randevu talebine** yönlendirmek,
- Topladığı bilgileri biçimlendirip **WhatsApp** üzerinden terapiste iletmek.

Bot **kural tabanlı** bir sonlu durum makinesidir (LLM çağrısı yapmaz) — bu sayede ücretsiz, hızlı ve gizlidir.

### Mimari ve Dosya Yapısı

| Dosya | Sorumluluk |
|---|---|
| [ChatWidget.tsx](src/components/chatbot/ChatWidget.tsx) | Tüm state (mesajlar, context, step), kalıcılık, akış geçişleri, gönderim |
| [chatLogic.ts](src/components/chatbot/chatLogic.ts) | `buildStep` (her adımda hangi mesaj/quick reply gösterilecek), `validators`, `detectIntent`, `classifyFromText`, `CONDITIONS` kataloğu |
| [types.ts](src/components/chatbot/types.ts) | `Message`, `QuickReply`, `StepId`, `ChatContext`, `ConditionKey`, `LeadPayload` |
| [MessageList.tsx](src/components/chatbot/MessageList.tsx) | Mesajları + opsiyonel inline lead form'u render eder |
| [ChatBubble.tsx](src/components/chatbot/ChatBubble.tsx) | Tek baloncuk görünümü |
| [QuickReplies.tsx](src/components/chatbot/QuickReplies.tsx) | Tıklanabilir hızlı yanıt çipleri |
| [TypingIndicator.tsx](src/components/chatbot/TypingIndicator.tsx) | Bot yazıyor animasyonu |
| [LeadForm.tsx](src/components/chatbot/LeadForm.tsx) | Eski yol — tek seferde iletişim formu (geriye dönük uyumluluk) |

### Konuşma Akışı (State Machine)

`StepId` tipinde tanımlı her adım, `buildStep(step, ctx)` fonksiyonundan **bot mesajı + quick reply'ler** üretir. Akış kabaca:

```
greeting
 ├─ track_speech   (yetişkin / kendisi)
 ├─ track_child    (çocuk için)
 └─ track_info     (genel bilgi: hizmetler / fiyat / online)
        │
        ▼
ask_age_group  →  ask_duration  →  ask_symptoms
        │
        ▼
classify   (CONDITIONS kataloğundan açıklama + öneri)
        │
        ▼
offer_appointment
        │
        ▼
collect_lead → ask_name → ask_phone → ask_email → ask_city
        → ask_appointment_when → ask_appointment_time
        → confirm_appointment
        ↓
submitting_lead → lead_success → end
```

Yan dallar:

- `info_services`, `info_pricing`, `info_online` — bilgi cevapları
- `fallback_expert` — kapsam dışı / belirsiz girdi durumunda uzmana yönlendirme

`LEAD_INPUT_STEPS` dizisi, sırasıyla doldurulan formu temsil eder; her birinin doğrulayıcısı `validators` map'indedir (telefon, e‑posta, vb.).

### Niyet Tespiti (Intent Detection)

`detectIntent(text)` — kullanıcının serbest yazdığı metni anahtar kelime eşleştirmesiyle aşağıdakilere yönlendirir:

- `appointment` → randevu akışına atlar
- `pricing` / `services` / `online` → bilgi adımlarına
- `expert` → uzmana yönlendirme
- aksi halde → mevcut adımda `symptoms`'a eklenir ve `classify`'a düşer

### Bozukluk Sınıflandırma

`chatLogic.ts` içindeki `CONDITIONS` kataloğu; her `ConditionKey` için **etiket, açıklama ve öneri** içerir. Şu an desteklenen kategoriler:

- Artikülasyon Bozukluğu
- Kekemelik (Akıcılık)
- Gecikmiş Dil ve Konuşma
- Konuşma Apraksisi
- Fonolojik Bozukluk
- Afazi
- Yutma Bozukluğu (Disfaji)
- Ses Bozukluğu
- Selektif Mutizm
- Dizartri
- Otizm Spektrumunda İletişim Desteği
- Serebral Palsi (iletişim/yutma)
- *(expert — uzmana yönlendir)*

`classifyFromText(text, ctx)` belirti metnindeki anahtar kelimelerden en olası `ConditionKey`'i seçer ve `ctx.detected` alanına yazar. `classify` adımında bot bu kategori için açıklama + tedavi yaklaşımı + randevu CTA'sı üretir.

### Lead Toplama & WhatsApp Entegrasyonu

Site **statik hosting dostudur** — ayrı bir backend yoktur. Bu nedenle randevu talebi şu şekilde işler:

1. Bot adım adım: ad, telefon, (opsiyonel) e‑posta, şehir, tercih edilen tarih/saat toplar.
2. Her giriş `validators` ile doğrulanır.
3. `confirm_appointment`'ta tüm alanlar özetlenir.
4. `submitLeadFromCtx(ctx)` çağrılır; bilgiler **biçimli bir WhatsApp mesajına** dönüştürülür:

   ```
   📅 Yeni Randevu Talebi

   👤 Ad Soyad: ...
   📞 Telefon: ...
   ✉️ E-posta: ...
   🌍 Şehir: ...
   📆 Tarih: ...
   ⏰ Zaman: ...
   🧩 Konu: ...
   📝 Belirtiler: ...
   ```

5. `https://wa.me/<numara>?text=<encoded>` URL'si yeni sekmede açılır → kullanıcı **Gönder**'e basarak terapiste ulaştırır.
6. Bot `lead_success` adımına geçer ve teşekkür mesajı gösterir.

> **Telefon numarası:** [ChatWidget.tsx](src/components/chatbot/ChatWidget.tsx) içindeki `wa.me/905000000000` kısmını gerçek numarayla değiştirin (iki yerde geçer: `submitLeadFromCtx` ve legacy `handleLeadSubmit`). Aynı şekilde [FloatingButtons.tsx](src/components/FloatingButtons.tsx) içinde de güncelleyin.

> `data/leads.json` yalnızca tarihsel bir placeholder'dır; ileride bir API route (`src/app/api/leads/route.ts`) eklenirse buraya yazılabilir.

### Kalıcılık (LocalStorage)

`STORAGE_KEY = "seymen_chat_state_v2"` anahtarıyla **tüm sohbet** (mesajlar, `ctx`, mevcut `step`, açık/kapalı durumu) tarayıcıda saklanır:

- Sayfa yenilense bile sohbet kaldığı yerden devam eder.
- Versiyon değişikliklerinde anahtarın `v2 → v3` olarak güncellenmesi yeterlidir.

### UX Detayları

- **Otomatik açılma:** İlk ziyarette `AUTO_OPEN_DELAY = 3000ms` sonra bot otomatik açılır (sadece bir kez).
- **Okunmamış sayacı:** Pencere kapalıyken gelen bot mesajları için kırmızı badge.
- **Typing indicator:** Bot mesajları yapay küçük gecikme ile gönderilir, gerçekçi his.
- **Quick replies:** Yanlış yazımı önlemek için kritik adımlarda buton tabanlı seçim.
- **Inline form:** Gerektiğinde mesaj akışı içinde kompakt form gösterilebilir.
- **Erişilebilirlik:** Klavye ile odaklanabilir, `aria` etiketli butonlar.
- **TOTAL_STEPS:** İlerleme göstergesi için adım sayısı (`8`).

---

## Floating Butonlar

[FloatingButtons.tsx](src/components/FloatingButtons.tsx) — sayfanın sağ alt köşesinde sabit duran WhatsApp / telefon kısayol butonları. ChatWidget ile çakışmayacak şekilde konumlanır.

---

## Stil & Animasyonlar

- **Tailwind** — `tailwind.config.ts` içinde renk paleti / font genişletmeleri.
- **globals.css** — gradient yardımcıları, scroll davranışı, özel utility'ler.
- **Framer Motion** — `animations.tsx` paylaşılan variantlar (fade‑up, stagger vb.). Hero, kartlar ve sohbet baloncukları bu variantları kullanır.
- **FloatingShapes** — arkada yumuşak hareket eden dekoratif SVG/şekiller.

---

## Özelleştirme Notları

| Yapılacak | Dosya |
|---|---|
| WhatsApp numarası | [ChatWidget.tsx](src/components/chatbot/ChatWidget.tsx), [FloatingButtons.tsx](src/components/FloatingButtons.tsx) |
| Bot karşılama mesajı / akış metinleri | [chatLogic.ts](src/components/chatbot/chatLogic.ts) — `buildStep` |
| Yeni bozukluk eklemek | `types.ts` → `ConditionKey`'e ekle + `chatLogic.ts` → `CONDITIONS` ve `classifyFromText` anahtar kelimeleri |
| Yeni adım eklemek | `types.ts` → `StepId` + `chatLogic.ts` → `buildStep` switch |
| Sertifikalar | [src/data/certificates.ts](src/data/certificates.ts) |
| Hizmetler / About / Hero metinleri | İlgili `src/components/*.tsx` dosyaları |
| Otomatik açılma süresi | `AUTO_OPEN_DELAY` — [ChatWidget.tsx](src/components/chatbot/ChatWidget.tsx) |
| LocalStorage sıfırlama | `STORAGE_KEY` versiyonunu artır (`v2` → `v3`) |

---

## Deploy

Backend gerektirmediği için hangi statik/SSR platformuna isterseniz deploy edebilirsiniz:

- **Vercel** (önerilen): repo'yu bağla → otomatik build.
- **Netlify**: `npm run build` → `.next` çıktısı.
- **Kendi sunucun**: `npm run build && npm start` (Node 18+).

Üretime almadan önce kontrol listesi:

- [ ] Tüm `wa.me/...` numaralarını gerçek numarayla değiştir.
- [ ] [layout.tsx](src/app/layout.tsx) içindeki `metadata` (title, description, OpenGraph) güncel mi?
- [ ] Favicon ve OG görselleri `public/` altında mı?
- [ ] Sertifika görselleri `public/` altında ve yolları [certificates.ts](src/data/certificates.ts) ile uyumlu mu?
- [ ] `npm run build` hatasız tamamlanıyor mu?

---

© Seymen Vanlı — Dil ve Konuşma Terapisti.
