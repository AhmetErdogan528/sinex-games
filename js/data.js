/* =========================================================
   data.js — Sitedeki tüm oyunların bilgisi
   Her oyun bir NESNE, tüm oyunlar da bir DİZİ içinde tutulur.
   Kartlar, filtreler ve detay sayfası bu diziden oluşturulur.
   ========================================================= */

const oyunlar = [
  {
    id: "boat-rush",
    slogan: "Saldan dev gemiye 18 tekne",
    ad: "Boat Rush",
    tur: "Koşu",
    durum: "Kapalı Test",
    ekran: "Dikey",
    yil: 2026,
    renk: "#1e88e5",
    ikon: "images/boat-rush/ikon.jpg",
    banner: "images/boat-rush/banner.jpg",
    ekranlar: ["images/boat-rush/ekran-1.jpg", "images/boat-rush/ekran-2.jpg", "images/boat-rush/ekran-3.jpg", "images/boat-rush/ekran-4.jpg", "images/boat-rush/ekran-5.jpg"],
    kisa: "Dereden okyanusa uzanan, engellerle dolu bir tekne yarışı.",
    aciklama:
      "Boat Rush'ta küçük bir salla başlayıp kargo gemisine kadar uzanan teknelerle akıntıya karşı yarışırsın. " +
      "Kayalardan, mayınlardan ve girdaplardan kaçar, hazine sandıklarını toplar, tekneni geliştirirsin. " +
      "Orman deresinden çöle, buzullardan okyanusa kadar 6 farklı bölge seni bekliyor.",
    ozellikler: [
      "6 farklı temalı bölge (her biri 5000 metre)",
      "Sal, yelkenli, demir gemi, jet ski ve kargo gemisi",
      "Turbo, rampa, hareketli kapılar ve girdaplar",
      "Görevler ve hazine sandıkları",
      "Tekne geliştirme sistemi"
    ]
  },
  {
    id: "gun-kick",
    slogan: "Geri tepmeyle uç, 20 silahı topla",
    ad: "Gun Kick",
    tur: "Aksiyon",
    durum: "Kapalı Test",
    ekran: "Yatay",
    yil: 2026,
    renk: "#e53935",
    ikon: "images/gun-kick/ikon.jpg",
    banner: "images/gun-kick/banner.jpg",
    ekranlar: ["images/gun-kick/ekran-1.jpg", "images/gun-kick/ekran-2.jpg", "images/gun-kick/ekran-3.jpg", "images/gun-kick/ekran-4.jpg", "images/gun-kick/ekran-5.jpg"],
    kisa: "Silahın geri tepmesiyle havada ilerlediğin bağımlılık yapan bir arcade oyunu.",
    aciklama:
      "Gun Kick'te silahını ateşlediğinde geri tepme seni ileri fırlatır. Doğru anda ateş ederek havada kal, " +
      "altınları topla, cephane kutularını kap ve bombalardan yararlan. " +
      "Kazandığın altınlarla yeni silahlar açıp güçlendirebilirsin.",
    ozellikler: [
      "Geri tepme (recoil) fiziğine dayalı oynanış",
      "20'den fazla farklı arka plan ve bölüm",
      "Sayısal özellikleri gösterilen silah menüsü",
      "Bombalar ve cephane kutuları",
      "Zorlaşan görevler"
    ]
  },
  {
    id: "planet-guardian",
    slogan: "Meteorları durdur, gezegeni koru",
    ad: "Planet Guardian",
    tur: "Arcade",
    durum: "Kapalı Test",
    ekran: "Dikey",
    yil: 2026,
    renk: "#7e57c2",
    ikon: "images/planet-guardian/ikon.jpg",
    banner: "images/planet-guardian/banner.jpg",
    ekranlar: ["images/planet-guardian/ekran-1.jpg", "images/planet-guardian/ekran-2.jpg", "images/planet-guardian/ekran-3.jpg", "images/planet-guardian/ekran-4.jpg", "images/planet-guardian/ekran-5.jpg"],
    kisa: "Gezegenini düşen meteorlardan koruduğun uzay temalı refleks oyunu.",
    aciklama:
      "Planet Guardian'da Dünya'ya yağan meteorları durdurmak senin elinde. Oyun ilerledikçe zorlaşır, " +
      "meteorlar hızlanır. Topladığın altınlarla yeni gezegenlerin kilidini açar, " +
      "hata yaptığında tekrar canlanabilirsin.",
    ozellikler: [
      "Zamanla zorlaşan oynanış",
      "Açılabilir gezegenler",
      "Tekrar canlanma (revive) sistemi",
      "Neon görünümlü uzay grafikleri"
    ]
  },
  {
    id: "animal-chase",
    slogan: "Kaç, büyü, avcı ol",
    ad: "AnimalChase",
    tur: "Aksiyon",
    durum: "Kapalı Test",
    ekran: "Dikey",
    yil: 2026,
    renk: "#43a047",
    ikon: "images/animal-chase/ikon.jpg",
    banner: "images/animal-chase/banner.jpg",
    ekranlar: ["images/animal-chase/ekran-1.jpg", "images/animal-chase/ekran-2.jpg", "images/animal-chase/ekran-3.jpg", "images/animal-chase/ekran-4.jpg", "images/animal-chase/ekran-5.jpg"],
    kisa: "Yırtıcılardan kaçan bir hayvanı yönettiğin açık dünya kaçış oyunu.",
    aciklama:
      "AnimalChase'te bir tavşan olarak başlar, peşindeki yırtıcılardan kaçarak evrimleşirsin. " +
      "Kara, deniz, hava ve kutup bölgelerini sırayla geçer; güçlendikçe sen de avlanmaya başlarsın. " +
      "Tüm bölgeleri tamamlayan oyuncuları dinozor bölgesi bekliyor.",
    ozellikler: [
      "Kara, deniz, hava ve kutup bölgeleri",
      "Hayvan evrimi (tavşandan kurda, balıktan köpekbalığına)",
      "Kaç ve avlan mekaniği",
      "Günlük ödüller ve görevler",
      "Zayıf cihazlarda bile akıcı oynanış"
    ]
  },
  {
    id: "goal-chaser",
    slogan: "Rakipleri geç, golü at",
    ad: "GoalChaser",
    tur: "Spor",
    durum: "Geliştiriliyor",
    ekran: "Dikey",
    yil: 2027,
    renk: "#fb8c00",
    ikon: null,      // henüz ikonu yok, "Yakında" gösterilir
    banner: null,
    ekranlar: [],
    kisa: "Rakipleri ve kalecileri geçip gole koştuğun engelli futbol oyunu.",
    aciklama:
      "GoalChaser'da topu sürerek rakip oyuncuları ve engelleri geçer, kaleciyi aşarak gol atarsın. " +
      "Topunu ve stadyumunu kişiselleştirebilir, farklı temalarda oynayabilirsin. " +
      "Oyun hâlâ geliştirme aşamasında.",
    ozellikler: [
      "Rakip oyuncular ve kaleciler",
      "Top rengi ve görünüm kişiselleştirme",
      "Farklı stadyum temaları",
      "Low-poly grafikler"
    ]
  }
];

// Türleri diziden otomatik çıkaran yardımcı fonksiyon (filtre butonları için)
function turleriGetir() {
  const turler = [];
  for (let i = 0; i < oyunlar.length; i++) {
    if (!turler.includes(oyunlar[i].tur)) {
      turler.push(oyunlar[i].tur);
    }
  }
  return turler;
}

// id'ye göre tek bir oyunu bulan fonksiyon (detay sayfası için)
function oyunBul(id) {
  return oyunlar.find(function (oyun) {
    return oyun.id === id;
  });
}
