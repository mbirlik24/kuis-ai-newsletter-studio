# KUIS AI Bülten Stüdyosu

**Canlı Web Uygulaması (Vercel):** https://kuis-ai-newsletter-studio.vercel.app

Koç Üniversitesi İş Bankası Yapay Zekâ Araştırma Merkezi (**KUIS AI**) için **CDN'e yüklenmeye hazır tek dosya `.html` bülten** üreten, kurulumsuz web aracıdır.

---

## 1. Hızlı Kullanım (Kurulum Gerekmez)

1. **`index.html`** dosyasına çift tıklayıp tarayıcıda açın (sunucu veya `npm install` gerekmez).
2. **Kapak:** İki aylık dönemi (`Kasım – Aralık` vb.), yılı, sayı numarasını ve kapak görselini/başlığını seçin. Görseli tıklayıp seçebilir ya da bilgisayarınızdan sürükleyip görsel alanına bırakabilirsiniz.
3. **İçerikler:** Haber/araştırma/yayın kartlarını ekleyin veya düzenleyin. Her kartın içinde iki net sekme vardır:
   - **`1. Bülten Kartı`** → Ana bülten sayfasında görünen kart (görsel, düzen, kategori, başlık, özet).
   - **`2. Açılan Sayfa`** → Okuyucu `Devamı` düğmesine tıkladığında açılan Marka Kitine uygun tam içerik sayfası.
4. **Etkinlikler & Ayarlar:** Yaklaşan `KUIS AI Talks` etkinliklerini düzenleyin; **Ayarlar → Göster / Gizle** bölümünden *Abonelikten çık, Arşiv, Sayı rozeti, TR/EN, Sosyal medya* gibi öğeleri tek tıkla açıp kapatın.
   - Listede kartları ve etkinlikleri sürükleyerek de sıralayabilirsiniz (oklar da çalışır).
5. Sağ üstten **`HTML İndir`** butonuna tıklayın. İngilizcesi boş bırakılmış alan varsa indirmeden önce liste hâlinde uyarı çıkar. İndirilen tek `.html` dosyasını doğrudan IT ekibine CDN yayımı için gönderebilirsiniz.

### Eski Bir Bülteni Tekrar Düzenleme
Bu araçla üretilen her `.html` dosyası kendi düzenleme verisini içinde taşır. Daha sonra değişiklik yapmak için sağ üstteki **`Dosya ▾ → Eski HTML / Taslak Yükle`** menüsünden o `.html` dosyasını seçmeniz yeterlidir.

---

## 2. Geliştirme & Tasarım Kuralları (Üzerinde Çalışacak Ekip Arkadaşları İçin)

Bu proje üzerinde değişiklik yaparken aşağıdaki kurallar **vazgeçilmezdir**:

### A. Çıktı Tasarımından Ödün Vermek Yok
- Çıktı HTML'in tek referansı **`reference/newsletter_tasarim.html`** ve **`reference/marka-kiti.html` (v1.3)** dosyalarıdır.
- Renk paleti (3 renk kuralı: Lacivert `#081430 / #0c1b3e / #102857`, KUIS Mavisi `#2068b0`, Koç Kırmızısı `#a6192e`, Etkinlik Yeşili `#0f7a6e`), **920px** ızgara, **72px** masaüstü / **60px** mobil masthead, doğal **Poppins** tipografisi (yapay `scaleX` ve 300 altı ince font yasaktır) ve `#dark` koyu tema desteği bozulmamalıdır.
- Açılan detay sayfalarında da Marka Kiti kuralları geçerlidir: havada kalan boşluklu başlıklar eklenmez; kategori etiketi başlığın hemen üstünde, sola hizalı ve kompakt durur.

### B. Editör Arayüzü Her Zaman Sade ve Göz Yormayan Kalacak
- **Gereksiz açıklama metni, yardım paragrafı veya üst üste yığılmış form duvarları eklemeyin.** Kullanıcı ekranı açtığında nefes alan, temiz bir arayüz görmelidir.
- **Yeni özellik eklerken karmaşıklık yaratmayın:** Nadir kullanılan ayarları her zaman **`+ Ek Alan` çipleri (chips)**, **`Göster / Gizle` anahtarları** veya açılır **`<details class="quiet">`** blokları içine yerleştirin; temel akışta yalnızca görsel, başlık, özet ve metin alanları önde kalsın.
- `İçerikler` ve `Etkinlikler` her zaman **Sade Liste → Odaklı Tek Öğe Düzenleyici** yapısında kalmalıdır.
- Sağ taraftaki telefon önizlemesi daima gerçek **`9:19.5` (`390 × 844`)** oranını koruyarak orantılı ölçeklenmelidir.

### C. Tek Dosya CDN & İkon Standartları
- **Sıfır dış bağımlılık:** Üretilen `.html` dosyası CDN'e tek dosya olarak yükleneceği için tüm logolar ve yüklenen görseller base64 olarak gömülür (detay sayfası kart görselini tekrar kopyalamaz, `data-reuse-asset` ile paylaşır). Harici JS/CSS/font linki eklemeyin. **Poppins** fontu (SIL OFL 1.1) `fonts-data.js` içinde base64 olarak durur ve hem çıktıya hem stüdyo arayüzüne gömülür; Google Fonts'a istek atılmaz.
- **Ok ve arayüz ikonları:** Düz metin Unicode okları (`→`, `←`, `‹`, `›`, `↑`, `↓`) yerine **Lucide Icons (MIT)** inline SVG ikonları kullanılır (`stroke-width="2.25"`, `stroke-linecap="round"`, `stroke-linejoin="round"`).
- **Bağlantı güvenliği:** Kullanıcıdan alınan tüm URL'ler `generator.js` içindeki `safeUrl()` fonksiyonundan geçirilmelidir (`https://` unutulursa otomatik tamamlar, güvensiz protokolleri engeller).
- **`file://` uyumluluğu:** Araç yerel dosyadan çift tıklanarak çalıştığı için `fetch()` ile yerel dosya okuyan yapılar eklemeyin (CORS hatası verir).

---

## 3. Dosya Yapısı

```text
kuis-ai-newsletter-studio/
├── index.html          # Stüdyo arayüzü (doğrudan tarayıcıda açılır)
├── styles.css          # Sade editör ve 9:19.5 telefon önizleme stilleri
├── app.js              # Editör akışı, görsel sıkıştırma, içe/dışa aktarma
├── generator.js        # newsletter_tasarim.html uyumlu tek-dosya HTML üretici
├── assets-data.js      # Resmi KUIS AI & KU logoları ve örnek görseller (base64)
├── fonts-data.js       # Gömülü Poppins fontu (latin + latin-ext, base64)
├── verify.mjs          # Otomatik doğrulama testi
├── README.md           # Kullanım ve ekip kuralları
└── reference/
    ├── newsletter_tasarim.html   # Ana tasarım referansı
    └── marka-kiti.html           # KUIS AI Marka Kiti v1.3
```

---

## 4. Değişiklik Sonrası Doğrulama

Kodda herhangi bir değişiklik yaptıktan sonra mutlaka doğrulama testini çalıştırın:

```bash
node verify.mjs
```

Ayrıca `index.html` dosyasını tarayıcıda açıp hem **Masaüstü** hem **Telefon** önizlemesinde `1. Bülten Kartı`, `2. Açılan Sayfa`, `TR / EN`, `Açık / Koyu` ve `HTML İndir → Eski HTML Yükle` akışını kontrol edin.
