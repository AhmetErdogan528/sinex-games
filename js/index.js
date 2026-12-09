/* =========================================================
   index.js — Ana sayfa
   1) Banner slider: otomatik geçiş, oklar, noktalar, klavye
      ve parmakla kaydırma (touch) desteği
   2) İstatistikler (dizi üzerinde döngüyle hesaplanır)
   3) Oyun kartları ve kayan ekran görüntüsü şeridi
   ========================================================= */

/* ---------- 1) SLIDER ---------- */
const slider = {
  sira: 0,            // şu an gösterilen slaytın sırası
  sure: 5000,         // otomatik geçiş süresi (ms)
  zamanlayici: null,
  oyunlar: []         // sadece banner görseli olan oyunlar
};

// Slaytları ve noktaları oyun dizisinden oluşturur
function sliderOlustur() {
  slider.oyunlar = oyunlar.filter(function (oyun) { return oyun.banner; });
  const kutu = document.getElementById("slaytlar");
  const noktalar = document.getElementById("noktalar");

  slider.oyunlar.forEach(function (oyun, i) {
    const slayt = document.createElement("div");
    slayt.className = "slayt";
    slayt.setAttribute("role", "group");
    slayt.setAttribute("aria-label", (i + 1) + " / " + slider.oyunlar.length + ": " + oyun.ad);
    slayt.innerHTML = `
      <div class="slayt-metin">
        <div class="slayt-ust">
          <img src="${oyun.ikon}" alt="" width="64" height="64">
          <span class="etiket etiket-test">${oyun.durum}</span>
        </div>
        <h1>${oyun.ad}</h1>
        <p class="slayt-slogan">${oyun.slogan}</p>
        <p class="slayt-aciklama">${oyun.kisa}</p>
        <div class="buton-grubu">
          <a href="oyun.html?id=${oyun.id}" class="buton">Oyunu incele</a>
          <a href="beta.html?oyun=${oyun.id}" class="buton buton-ikincil">Test et</a>
        </div>
      </div>
      <a class="slayt-gorsel" href="oyun.html?id=${oyun.id}" tabindex="-1">
        <img src="${oyun.banner}" alt="${oyun.ad} tanıtım görseli" width="1024" height="500"${i > 0 ? ' loading="lazy"' : ""}>
      </a>`;
    kutu.appendChild(slayt);

    const nokta = document.createElement("button");
    nokta.className = "nokta";
    nokta.type = "button";
    nokta.setAttribute("role", "tab");
    nokta.setAttribute("aria-label", oyun.ad + " slaytına git");
    nokta.addEventListener("click", function () {
      slaytaGit(i);
      otomatikBaslat(); // elle geçişten sonra süreyi sıfırla
    });
    noktalar.appendChild(nokta);
  });

  slaytaGit(0);
}

// İstenen slaytı gösterir (diğerlerini gizler)
function slaytaGit(yeniSira) {
  const adet = slider.oyunlar.length;
  // Baştan sona / sondan başa dönmesi için mod alma
  slider.sira = (yeniSira + adet) % adet;

  const slaytlar = document.querySelectorAll(".slayt");
  const noktalar = document.querySelectorAll(".nokta");
  for (let i = 0; i < slaytlar.length; i++) {
    const aktif = i === slider.sira;
    slaytlar[i].classList.toggle("aktif", aktif);
    slaytlar[i].setAttribute("aria-hidden", !aktif);
    noktalar[i].classList.toggle("aktif", aktif);
    noktalar[i].setAttribute("aria-selected", aktif);
  }

  // Arka plandaki bulanık görsel ve renk de oyuna göre değişir
  const oyun = slider.oyunlar[slider.sira];
  const arka = document.getElementById("sliderArka");
  arka.style.backgroundImage = "url('" + oyun.banner + "')";
  document.querySelector(".slider").style.setProperty("--oyun-rengi", oyun.renk);
}

function otomatikBaslat() {
  clearInterval(slider.zamanlayici);
  // Kullanıcı hareket azaltmayı seçtiyse otomatik geçiş yapma
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  slider.zamanlayici = setInterval(function () {
    slaytaGit(slider.sira + 1);
  }, slider.sure);
}

function otomatikDurdur() {
  clearInterval(slider.zamanlayici);
}

// Slider düğmeleri, fare, klavye ve dokunmatik olayları
function sliderOlaylari() {
  const alan = document.querySelector(".slider");

  document.getElementById("oncekiSlayt").addEventListener("click", function () {
    slaytaGit(slider.sira - 1); otomatikBaslat();
  });
  document.getElementById("sonrakiSlayt").addEventListener("click", function () {
    slaytaGit(slider.sira + 1); otomatikBaslat();
  });

  // Fare üzerindeyken dur, çıkınca devam et
  alan.addEventListener("mouseenter", otomatikDurdur);
  alan.addEventListener("mouseleave", otomatikBaslat);

  // Klavyede sol/sağ ok tuşları
  alan.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { slaytaGit(slider.sira - 1); otomatikBaslat(); }
    if (e.key === "ArrowRight") { slaytaGit(slider.sira + 1); otomatikBaslat(); }
  });

  // Telefonda parmakla sağa/sola kaydırma
  let baslangicX = 0;
  alan.addEventListener("touchstart", function (e) {
    baslangicX = e.touches[0].clientX;
  }, { passive: true });
  alan.addEventListener("touchend", function (e) {
    const fark = e.changedTouches[0].clientX - baslangicX;
    if (Math.abs(fark) > 50) {
      slaytaGit(fark < 0 ? slider.sira + 1 : slider.sira - 1);
      otomatikBaslat();
    }
  });
}

/* ---------- 2) İSTATİSTİKLER ---------- */
// Sayıyı 0'dan hedefe kadar artırarak gösteren küçük animasyon
function sayacCalistir(elementId, hedef) {
  const element = document.getElementById(elementId);
  let sayi = 0;
  const adim = Math.max(1, Math.ceil(hedef / 15));
  const zamanlayici = setInterval(function () {
    sayi = Math.min(sayi + adim, hedef);
    element.textContent = sayi;
    if (sayi >= hedef) clearInterval(zamanlayici);
  }, 60);
}

function istatistikleriGoster() {
  let testteki = 0;
  let ekranSayisi = 0;
  for (const oyun of oyunlar) {
    if (oyun.durum === "Kapalı Test") testteki++;
    ekranSayisi += oyun.ekranlar.length;
  }
  sayacCalistir("toplamOyun", oyunlar.length);
  sayacCalistir("testteki", testteki);
  sayacCalistir("ekranSayisi", ekranSayisi);
  document.getElementById("favoriSayisi").textContent = favorileriGetir().length;
}

/* ---------- 3) KARTLAR VE ŞERİT ---------- */
function kartlariGoster() {
  const alan = document.getElementById("oneCikanlar");
  oyunlar.forEach(function (oyun) {
    alan.appendChild(kartOlustur(oyun));
  });
}

// Her oyundan dikey ekran görüntülerini alıp kayan şeride ekler
function seridiOlustur() {
  const serit = document.getElementById("serit");
  let html = "";
  oyunlar.forEach(function (oyun) {
    if (oyun.ekran !== "Dikey") return; // yatay oyunlar şeritte farklı boyda durur
    oyun.ekranlar.slice(0, 3).forEach(function (resim) {
      html += `<a href="oyun.html?id=${oyun.id}" class="serit-kare">
                 <img src="${resim}" alt="${oyun.ad} ekran görüntüsü" loading="lazy" width="506" height="900">
               </a>`;
    });
  });
  // Sonsuz kayma efekti için içerik iki kez eklenir
  serit.innerHTML = '<div class="serit-ic">' + html + html + "</div>";
}

document.addEventListener("DOMContentLoaded", function () {
  sliderOlustur();
  sliderOlaylari();
  otomatikBaslat();
  istatistikleriGoster();
  kartlariGoster();
  seridiOlustur();
});
