/* =========================================================
   main.js — Tüm sayfalarda ortak çalışan kodlar
   - Karanlık / aydınlık tema (localStorage'da saklanır)
   - Mobil menü (hamburger) aç/kapa
   - Favori oyunlar (localStorage)
   - Oyun kartı oluşturma fonksiyonu
   ========================================================= */

/* ---------- 1) TEMA ---------- */
const TEMA_ANAHTARI = "sinex-tema";

// Kayıtlı temayı sayfaya uygular
function temayiUygula(tema) {
  document.body.classList.toggle("aydinlik", tema === "aydinlik");
  const buton = document.getElementById("temaButonu");
  if (buton) {
    buton.textContent = tema === "karanlik" ? "☀" : "☾";
    buton.setAttribute("aria-label", tema === "karanlik" ? "Aydınlık temaya geç" : "Karanlık temaya geç");
  }
}

// Butona basılınca temayı değiştirir ve kaydeder
function temayiDegistir() {
  const yeniTema = document.body.classList.contains("aydinlik") ? "karanlik" : "aydinlik";
  localStorage.setItem(TEMA_ANAHTARI, yeniTema);
  temayiUygula(yeniTema);
}

/* ---------- 2) FAVORİLER ---------- */
const FAVORI_ANAHTARI = "sinex-favoriler";

// Favori oyun id'lerini dizi olarak döndürür
function favorileriGetir() {
  const kayit = localStorage.getItem(FAVORI_ANAHTARI);
  return kayit ? JSON.parse(kayit) : [];
}

function favoriMi(id) {
  return favorileriGetir().includes(id);
}

// Oyun favorideyse çıkarır, değilse ekler
function favoriDegistir(id) {
  let favoriler = favorileriGetir();
  if (favoriler.includes(id)) {
    favoriler = favoriler.filter(function (f) { return f !== id; });
  } else {
    favoriler.push(id);
  }
  localStorage.setItem(FAVORI_ANAHTARI, JSON.stringify(favoriler));
  return favoriler.includes(id);
}

/* ---------- 3) OYUN KARTI ---------- */
// Oyunun ikonu yoksa (henüz geliştiriliyor) yerine baş harfli bir kutu gösterilir
function ikonHTML(oyun, sinif) {
  if (oyun.ikon) {
    return `<img class="${sinif}" src="${oyun.ikon}" alt="${oyun.ad} ikonu" width="72" height="72" loading="lazy">`;
  }
  return `<span class="${sinif} ikon-yok" aria-hidden="true">${oyun.ad.charAt(0)}</span>`;
}

// Bir oyun nesnesinden HTML kart (article) oluşturur
function kartOlustur(oyun) {
  const kart = document.createElement("article");
  kart.className = "oyun-karti";
  kart.style.setProperty("--oyun-rengi", oyun.renk);

  const favori = favoriMi(oyun.id);
  const durumSinifi = oyun.durum === "Geliştiriliyor" ? "etiket-gelistirme" : "etiket-test";

  // Banner görseli varsa göster, yoksa "Yakında" alanı
  const ust = oyun.banner
    ? `<img src="${oyun.banner}" alt="${oyun.ad} tanıtım görseli" loading="lazy" width="1024" height="500">`
    : `<div class="yakinda"><img src="images/logo.png" alt="" width="64" height="64"><span>Yakında</span></div>`;

  kart.innerHTML = `
    <a class="kart-banner" href="oyun.html?id=${oyun.id}" tabindex="-1" aria-hidden="true">${ust}</a>
    <div class="kart-govde">
      ${ikonHTML(oyun, "kart-ikon")}
      <div class="kart-metin">
        <h3><a href="oyun.html?id=${oyun.id}">${oyun.ad}</a></h3>
        <p>${oyun.kisa}</p>
      </div>
      <button class="favori-buton${favori ? " aktif" : ""}" type="button"
              aria-pressed="${favori}" aria-label="${oyun.ad} favorilere ekle">${favori ? "★" : "☆"}</button>
    </div>
    <div class="etiketler">
      <span class="etiket">${oyun.tur}</span>
      <span class="etiket ${durumSinifi}">${oyun.durum}</span>
      <span class="etiket">${oyun.ekran}</span>
    </div>`;

  // Favori yıldızına tıklanınca (click olayı) kart güncellenir
  const yildiz = kart.querySelector(".favori-buton");
  yildiz.addEventListener("click", function () {
    const aktif = favoriDegistir(oyun.id);
    yildiz.textContent = aktif ? "★" : "☆";
    yildiz.classList.toggle("aktif", aktif);
    yildiz.setAttribute("aria-pressed", aktif);
    // Oyunlar sayfasındaki "sadece favoriler" filtresi açıksa listeyi yenile
    if (typeof listeyiGuncelle === "function") listeyiGuncelle();
  });

  return kart;
}

/* ---------- 4) SAYFA AÇILINCA ---------- */
document.addEventListener("DOMContentLoaded", function () {
  // Kayıtlı temayı uygula
  temayiUygula(localStorage.getItem(TEMA_ANAHTARI) || "karanlik"); // varsayılan: karanlık
  document.getElementById("temaButonu").addEventListener("click", temayiDegistir);

  // Sayfa kaydırılınca üst menüye gölge ekle (scroll olayı)
  const ust = document.querySelector(".site-ust");
  window.addEventListener("scroll", function () {
    ust.classList.toggle("kaydirildi", window.scrollY > 10);
  });

  // Mobil menü
  const menuButonu = document.getElementById("menuButonu");
  const menu = document.getElementById("anaMenu");
  menuButonu.addEventListener("click", function () {
    const acik = menu.classList.toggle("acik");
    menuButonu.setAttribute("aria-expanded", acik);
  });

  // Alt bilgideki yıl
  document.getElementById("yil").textContent = new Date().getFullYear();
});
