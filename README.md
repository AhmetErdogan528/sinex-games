# Sinex Games — Mobil Oyun Stüdyosu Vitrini

Sinex Games, Google Play'de yayınlanmaya hazırlanan mobil oyunlarımı tanıtan, çok sayfalı ve mobil uyumlu bir web sitesidir.
Web Programlama (MBLP213) dersi dönem sonu projesi olarak hazırlanmıştır.

🔗 **Canlı site:** https://ahmeterdogan528.github.io/sinex-games/

## Amaç

Bağımsız bir geliştirici olarak oyunlarımı tek bir yerde tanıtmak, Google Play kapalı testi için **beta tester toplamak**
ve Google Play'in istediği **gizlilik politikası** sayfasını yayınlamak.

## Sayfalar

| Sayfa | Dosya | Ne işe yarar? |
|---|---|---|
| Ana Sayfa | `index.html` | Banner slider, istatistikler, oyun kartları, kayan ekran görüntüsü şeridi |
| Oyunlar | `oyunlar.html` | Tüm oyunlar; arama, tür filtresi, sıralama, favoriler |
| Oyun Detayı | `oyun.html?id=...` | Oyunun bilgileri, ekran görüntüsü galerisi ve büyük görüntüleyici |
| Beta Tester Ol | `beta.html` | Doğrulamalı başvuru formu, kayıtlı başvurular |
| Gizlilik | `gizlilik.html` | Oyunların gizlilik politikası |

## Kullanılan teknolojiler

- **HTML5**: semantik etiketler (header, nav, main, section, article, aside, footer)
- **CSS3**: harici `css/style.css`, Flexbox, CSS Grid, değişkenler, geçiş ve animasyonlar, 3 media query (960px, 720px, 400px)
- **JavaScript**: oyun verisi nesne dizisinde (`js/data.js`); fonksiyonlar, döngüler, koşullar; click / input / change / submit olayları
- **localStorage**: karanlık tema, favori oyunlar ve beta başvuruları sayfa yenilense de kaybolmaz
- Yazı tipi: Google Fonts (Rubik). Başka kütüphane veya framework kullanılmamıştır.

## Özellikler

- Otomatik geçen banner slider (oklar, noktalar, klavye ve parmakla kaydırma)
- Ekran görüntüsü galerisi ve tam ekran görüntüleyici (Esc ile kapanır)
- Koyu / açık tema
- Mobilde açılır menü (hamburger)
- Anlık arama, tür filtresi, sıralama, "sadece favoriler"
- Form doğrulama: boş alan, ad-soyad biçimi, e-posta biçimi, Gmail zorunluluğu, aynı başvurunun tekrarı
- Erişilebilirlik: görsellerde alt metni, klavye odak çizgisi, `aria` etiketleri

## Ekran görüntüleri

| Ana sayfa (masaüstü) | Ana sayfa (mobil) |
|---|---|
| ![Ana sayfa masaüstü](images/ekran/ana-sayfa-masaustu.jpg) | ![Ana sayfa mobil](images/ekran/ana-sayfa-mobil.jpg) |

| Oyun detay sayfası | Form doğrulama (mobil) |
|---|---|
| ![Oyun detayı](images/ekran/oyun-detay-masaustu.jpg) | ![Form doğrulama](images/ekran/form-dogrulama-mobil.jpg) |

## Klasör yapısı

```
sinex-games/
├── index.html, oyunlar.html, oyun.html, beta.html, gizlilik.html
├── css/style.css
├── js/data.js, main.js, index.js, oyunlar.js, oyun.js, beta.js
└── images/ (logo.png, her oyun için ayrı klasör: ikon, banner, ekran görüntüleri)
```

## Ne yapmak istedim, nelerle karşılaştım?

- **Amaç:** Oyunlarım için gerçekten kullanabileceğim bir site yapmak.
- **Zorluk:** Oyun detay sayfası için her oyuna ayrı HTML yazmak gerekiyordu.
  **Çözüm:** Tek bir `oyun.html` yaptım; adresteki `?id=` değerini `URLSearchParams` ile okuyup oyunu diziden buluyorum.
- **Zorluk:** Türkçe karakterli aramada "İ/ı" harfleri eşleşmiyordu.
  **Çözüm:** `toLocaleLowerCase("tr-TR")` kullandım.

## Kaynaklar

- Logo, oyun ikonları, tanıtım görselleri ve ekran görüntüleri kendi oyunlarıma aittir (Google Play mağaza görselleri).
- Yazı tipi: Rubik (Google Fonts).
- Kod yazımında yapay zekâ asistanı (Claude) yardımı alınmıştır; tüm kodlar incelenip açıklanabilir durumdadır.
