/* =========================================================
   oyunlar.js — Oyunlar sayfası
   Arama (input olayı), tür filtresi (click olayı), sıralama
   (change olayı) ve "sadece favoriler" seçeneği.
   ========================================================= */

// Seçili filtreleri tutan nesne
const filtre = {
  arama: "",
  tur: "Tümü",
  siralama: "varsayilan",
  sadeceFavori: false
};

// Türk alfabesine uygun küçük harfe çevirme (arama için)
function kucukHarf(metin) {
  return metin.toLocaleLowerCase("tr-TR");
}

// Filtre nesnesine göre oyun dizisini süzer ve sıralar
function oyunlariSuz() {
  const favoriler = favorileriGetir();
  const aranan = kucukHarf(filtre.arama.trim());

  let sonuc = oyunlar.filter(function (oyun) {
    const metindeVar = kucukHarf(oyun.ad + " " + oyun.kisa).includes(aranan);
    const turUyuyor = filtre.tur === "Tümü" || oyun.tur === filtre.tur;
    const favoriUyuyor = !filtre.sadeceFavori || favoriler.includes(oyun.id);
    return metindeVar && turUyuyor && favoriUyuyor;
  });

  // Orijinal diziyi bozmamak için kopyası üzerinde sıralama yapılır
  if (filtre.siralama === "ad-artan") {
    sonuc.sort(function (a, b) { return a.ad.localeCompare(b.ad, "tr"); });
  } else if (filtre.siralama === "ad-azalan") {
    sonuc.sort(function (a, b) { return b.ad.localeCompare(a.ad, "tr"); });
  } else if (filtre.siralama === "durum") {
    sonuc.sort(function (a, b) {
      return (a.durum === "Kapalı Test" ? 0 : 1) - (b.durum === "Kapalı Test" ? 0 : 1);
    });
  }
  return sonuc;
}

// Süzülmüş oyunları sayfaya çizer
function listeyiGuncelle() {
  const liste = document.getElementById("oyunListesi");
  const sonuc = oyunlariSuz();

  liste.innerHTML = "";
  sonuc.forEach(function (oyun) {
    liste.appendChild(kartOlustur(oyun));
  });

  document.getElementById("bosMesaj").hidden = sonuc.length > 0;
  document.getElementById("sonucBilgisi").textContent =
    oyunlar.length + " oyundan " + sonuc.length + " tanesi gösteriliyor";
}

// Türlere göre filtre butonlarını oluşturur
function turButonlariniOlustur() {
  const alan = document.getElementById("turButonlari");
  const turler = ["Tümü"].concat(turleriGetir());

  turler.forEach(function (tur) {
    const buton = document.createElement("button");
    buton.type = "button";
    buton.className = "tur-buton" + (tur === filtre.tur ? " aktif" : "");
    buton.textContent = tur;

    buton.addEventListener("click", function () {
      filtre.tur = tur;
      // Aktif butonu işaretle
      alan.querySelectorAll(".tur-buton").forEach(function (b) {
        b.classList.toggle("aktif", b === buton);
      });
      listeyiGuncelle();
    });
    alan.appendChild(buton);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  turButonlariniOlustur();

  // Her harf yazıldığında liste anında güncellenir
  document.getElementById("aramaKutusu").addEventListener("input", function (e) {
    filtre.arama = e.target.value;
    listeyiGuncelle();
  });

  document.getElementById("siralama").addEventListener("change", function (e) {
    filtre.siralama = e.target.value;
    listeyiGuncelle();
  });

  document.getElementById("sadeceFavori").addEventListener("change", function (e) {
    filtre.sadeceFavori = e.target.checked;
    listeyiGuncelle();
  });

  listeyiGuncelle();
});
