/* =========================================================
   oyun.js — Oyun detay sayfası
   Adresteki ?id= değerini okur, oyunu diziden bulur ve
   sayfayı doldurur. Ekran görüntüleri yatay kayan bir galeride
   gösterilir; tıklanınca büyük görüntüleyici (lightbox) açılır.
   ========================================================= */

let aktifOyun = null;   // sayfadaki oyun
let buyukSira = 0;      // lightbox'ta gösterilen resmin sırası

/* ---------- ÜST BÖLÜM ---------- */
function detayiGoster(oyun) {
  document.title = oyun.ad + " | Sinex Games";
  document.getElementById("detayHero").style.setProperty("--oyun-rengi", oyun.renk);
  if (oyun.banner) {
    document.getElementById("detayArka").style.backgroundImage = "url('" + oyun.banner + "')";
  }

  const durumSinifi = oyun.durum === "Geliştiriliyor" ? "etiket-gelistirme" : "etiket-test";
  document.getElementById("oyunDetay").innerHTML = `
    <div class="detay-ust">
      ${ikonHTML(oyun, "detay-ikon")}
      <div>
        <p class="kucuk-baslik">${oyun.tur} oyunu</p>
        <h1>${oyun.ad}</h1>
        <p class="detay-kisa">${oyun.slogan}</p>
        <div class="etiketler">
          <span class="etiket ${durumSinifi}">${oyun.durum}</span>
          <span class="etiket">${oyun.ekran} ekran</span>
          <span class="etiket">Android</span>
          <span class="etiket">${oyun.yil}</span>
        </div>
        <div class="buton-grubu">
          <a href="beta.html?oyun=${oyun.id}" class="buton">Bu oyunu test et</a>
          <button id="detayFavori" class="buton buton-ikincil" type="button"></button>
        </div>
      </div>
    </div>
    ${oyun.banner ? `<img class="detay-banner" src="${oyun.banner}" alt="${oyun.ad} tanıtım görseli" width="1024" height="500">` : ""}`;

  // Özellikler dizisini <li> listesine çevir
  let ozellikListesi = "";
  for (let i = 0; i < oyun.ozellikler.length; i++) {
    ozellikListesi += "<li>" + oyun.ozellikler[i] + "</li>";
  }
  document.getElementById("detayBilgi").innerHTML = `
    <section class="bilgi-kutu">
      <h2>Oyun hakkında</h2>
      <p>${oyun.aciklama}</p>
    </section>
    <section class="bilgi-kutu">
      <h2>Özellikler</h2>
      <ul class="ozellik-listesi">${ozellikListesi}</ul>
    </section>`;

  // Favori butonu: yazısı duruma göre değişir
  const favoriButon = document.getElementById("detayFavori");
  function favoriYazisi() {
    favoriButon.textContent = favoriMi(oyun.id) ? "★ Favorilerde" : "☆ Favorilere ekle";
  }
  favoriYazisi();
  favoriButon.addEventListener("click", function () {
    favoriDegistir(oyun.id);
    favoriYazisi();
  });
}

/* ---------- GALERİ ---------- */
function galeriyiOlustur(oyun) {
  const galeri = document.getElementById("galeri");

  // Ekran görüntüsü yoksa galeri bölümünü gizle
  if (oyun.ekranlar.length === 0) {
    document.getElementById("galeriBolumu").hidden = true;
    return;
  }
  galeri.classList.toggle("yatay", oyun.ekran === "Yatay");

  oyun.ekranlar.forEach(function (resim, i) {
    const buton = document.createElement("button");
    buton.type = "button";
    buton.className = "galeri-kare";
    buton.setAttribute("aria-label", (i + 1) + ". ekran görüntüsünü büyüt");
    buton.innerHTML = `<img src="${resim}" alt="${oyun.ad} ekran görüntüsü ${i + 1}" loading="lazy">`;
    buton.addEventListener("click", function () { lightboxAc(i); });
    galeri.appendChild(buton);
  });

  // Oklar galeriyi bir ekran genişliği kadar kaydırır
  document.getElementById("galeriIleri").addEventListener("click", function () {
    galeri.scrollBy({ left: galeri.clientWidth * 0.8, behavior: "smooth" });
  });
  document.getElementById("galeriGeri").addEventListener("click", function () {
    galeri.scrollBy({ left: -galeri.clientWidth * 0.8, behavior: "smooth" });
  });
}

/* ---------- LIGHTBOX (büyük görüntüleyici) ---------- */
function lightboxGoster() {
  const resimler = aktifOyun.ekranlar;
  buyukSira = (buyukSira + resimler.length) % resimler.length;
  const resim = document.getElementById("lightboxResim");
  resim.src = resimler[buyukSira];
  resim.alt = aktifOyun.ad + " ekran görüntüsü " + (buyukSira + 1);
  document.getElementById("lightboxSayac").textContent = (buyukSira + 1) + " / " + resimler.length;
}

function lightboxAc(sira) {
  buyukSira = sira;
  lightboxGoster();
  document.getElementById("lightbox").hidden = false;
  document.body.classList.add("kaydirma-yok");
  document.getElementById("lightboxKapat").focus();
}

function lightboxKapat() {
  document.getElementById("lightbox").hidden = true;
  document.body.classList.remove("kaydirma-yok");
}

function lightboxOlaylari() {
  const kutu = document.getElementById("lightbox");
  document.getElementById("lightboxKapat").addEventListener("click", lightboxKapat);
  document.getElementById("lightboxIleri").addEventListener("click", function () { buyukSira++; lightboxGoster(); });
  document.getElementById("lightboxGeri").addEventListener("click", function () { buyukSira--; lightboxGoster(); });

  // Siyah boşluğa tıklayınca kapat
  kutu.addEventListener("click", function (e) {
    if (e.target === kutu) lightboxKapat();
  });

  // Klavye: Esc kapatır, oklar resim değiştirir
  document.addEventListener("keydown", function (e) {
    if (kutu.hidden) return;
    if (e.key === "Escape") lightboxKapat();
    if (e.key === "ArrowRight") { buyukSira++; lightboxGoster(); }
    if (e.key === "ArrowLeft") { buyukSira--; lightboxGoster(); }
  });
}

/* ---------- DİĞER OYUNLAR ---------- */
function digerOyunlariGoster(id) {
  const alan = document.getElementById("digerOyunlar");
  oyunlar
    .filter(function (o) { return o.id !== id; })
    .slice(0, 3)
    .forEach(function (o) { alan.appendChild(kartOlustur(o)); });
}

document.addEventListener("DOMContentLoaded", function () {
  const id = new URLSearchParams(window.location.search).get("id");
  aktifOyun = oyunBul(id);

  if (aktifOyun) {
    detayiGoster(aktifOyun);
    galeriyiOlustur(aktifOyun);
    lightboxOlaylari();
    digerOyunlariGoster(aktifOyun.id);
  } else {
    // Hatalı veya eksik id: kullanıcıya mesaj ver
    document.getElementById("oyunDetay").innerHTML =
      '<h1>Oyun bulunamadı</h1><p class="detay-kisa">Aradığın oyun mevcut değil. <a href="oyunlar.html">Tüm oyunlara göz at</a>.</p>';
    document.getElementById("galeriBolumu").hidden = true;
    digerOyunlariGoster(null);
  }
});
