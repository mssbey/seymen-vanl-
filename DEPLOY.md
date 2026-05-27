# Production Deploy Kilavuzu

## Mimari

Bu proje **saf Next.js 14** uygulamasidir.
Ayri bir backend yoktur — API route'lari Next.js icinde calisir.

```
Browser
  └─▶ Vercel (Next.js — frontend + /api/* + /admin)
          └─▶ Neon PostgreSQL (veritabani)
```

**Hostinger kullanilmaya devam eder:** Domain DNS'i Vercel'e yonlendirir.

---

## ADIM 1 — Neon PostgreSQL Veritabani Olustur (UCRETSIZ)

1. https://neon.tech adresine git → GitHub ile giris yap
2. "New Project" → bolge: **eu-central-1 (Frankfurt)**
3. Proje olusturulduktan sonra "Connection Details" ekranina git
4. **"Pooled connection"** sekmesini sec → connection string'i kopyala → `DATABASE_URL` olarak kaydet
5. **"Direct connection"** sekmesini sec → connection string'i kopyala → `DIRECT_URL` olarak kaydet

> Her iki string de `postgresql://USER:PASS@HOST/DBNAME?sslmode=require` formatindadir.
> Pooled stringin sonuna `&pgbouncer=true&connect_timeout=10` ekle.

---

## ADIM 2 — GitHub'a Push Et

```bash
cd "seymen vanli"

git init
git branch -M main
git add .
git commit -m "Production ready: PostgreSQL + Vercel deploy"

# GitHub'da yeni repo olustur (private onerilen), sonra:
git remote add origin https://github.com/KULLANICI_ADIN/REPO_ISMI.git
git push -u origin main
```

---

## ADIM 3 — Vercel'e Deploy

1. https://vercel.com → "Add New Project"
2. GitHub repo'yu sec → "Import"
3. Framework: **Next.js** (otomatik algilanir)
4. Root Directory: bos birak (zaten kok dizin)

### Environment Variables (Vercel Dashboard > Settings > Environment Variables)

Asagidakileri **Production** ortami icin gir:

```
DATABASE_URL    = postgresql://...?sslmode=require&pgbouncer=true&connect_timeout=10
DIRECT_URL      = postgresql://...?sslmode=require
ADMIN_USER      = admin
ADMIN_PASSWORD  = COK-GUCLU-BIR-SIFRE-GIR
NEXT_PUBLIC_WA_NUMBER = 905XXXXXXXXX
```

> `NEXT_PUBLIC_WA_NUMBER` WhatsApp numarasi: ulke kodu dahil, + isaretisiz. Ornek: `905321234567`

5. "Deploy" tikla — ilk deploy ~3 dakika surer.

---

## ADIM 4 — Hostinger DNS Ayarlari

Hostinger paneline gir → **DNS Zone Editor**.

### Ana Domain (peachpuff-jaguar-195852.hostingersite.com)

Vercel, deploy tamamlandiktan sonra sana bir `.vercel.app` URL verir (orn: `seymen-vanli.vercel.app`).
O URL'yi Vercel > Project > Settings > Domains'e ekle, sonra DNS'i ayarla:

```
TYPE : CNAME
NAME : @  (veya bos birak — bazi panellerde "peachpuff-jaguar-195852" yazman gerekir)
VALUE: cname.vercel-dns.com
TTL  : 3600
```

> Not: Kok domain (@) icin bazi DNS saglayicilari CNAME desteklemez. Bu durumda
> Vercel'in verdigi IP'yi A kaydina gir: Vercel Dashboard > Domains > DNS Records.

### www subdomain

```
TYPE : CNAME
NAME : www
VALUE: cname.vercel-dns.com
TTL  : 3600
```

### Admin Subdomain (admin.peachpuff-jaguar-195852.hostingersite.com)

Admin paneli `/admin` path'indedir. Subdomain'i oraya yonlendir:

```
TYPE : URL Redirect (301)
NAME : admin
VALUE: https://peachpuff-jaguar-195852.hostingersite.com/admin
```

> Hostinger URL Redirect'i desteklemiyorsa CNAME ile Vercel'e bagla,
> sonra Vercel'de bu domain'i de ekle. Vercel ayni app'i serve eder,
> kullanici otomatik /admin'e erismis olur.

### API Subdomain

API route'lari Next.js icinde (`/api/...`) oldugu icin ayri bir sunucu gerekmez.
`api.` subdomain'i gerekli degil — siteye eklenmesine gerek yok.

---

## ADIM 5 — Vercel'e Custom Domain Ekle

1. Vercel > Project > Settings > Domains
2. `peachpuff-jaguar-195852.hostingersite.com` ekle
3. `www.peachpuff-jaguar-195852.hostingersite.com` ekle
4. SSL otomatik aktif olur (~1-2 dakika)

---

## Deploy Sonrasi Kontrol Listesi

- [ ] https://peachpuff-jaguar-195852.hostingersite.com aciliyor mu?
- [ ] Chatbot calisiyor ve veritabanina kayit yapiyor mu?
- [ ] https://peachpuff-jaguar-195852.hostingersite.com/admin/login aciliyor mu?
- [ ] Admin giris yapilabiliyor mu?
- [ ] Yeni musteri olusturulunca /admin/leads'te gorunuyor mu?
- [ ] HTTPS aktif mi? (Kilit ikonu var mi?)
- [ ] Sayfa yenilenince 404 vermiyor mu?

---

## Yeni Deploy (Kod Degisikligi)

```bash
git add .
git commit -m "Degisiklik aciklamasi"
git push
```

Vercel otomatik olarak yeni deploy tetikler (~2 dakika).

---

## Sorun Giderme

### "Error: DATABASE_URL must start with postgresql://"
Vercel env vars'a `DATABASE_URL` eklenip eklenmedigini kontrol et.

### "PrismaClientKnownRequestError: Can't reach database server"
- Neon veritabani URL'sinin dogru oldugunu kontrol et
- Neon projesinin aktif oldugunu kontrol et (uyku moduna girebilir, ilk istek ~1sn gec gelebilir)

### Admin giris calismiyorsa
`ADMIN_PASSWORD` bos birakilmis olabilir — Vercel env vars'i kontrol et.

### Build hatasi "prisma migrate deploy"
`DIRECT_URL` env var'ini gir — migration'lar icin direkt baglanti gerekir.
