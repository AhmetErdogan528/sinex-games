/* =========================================================
   beta.js — Beta tester başvuru formu
   Submit olayında tüm alanlar kontrol edilir. Boş veya hatalı
   alanların altında kırmızı mesaj gösterilir. Geçerli başvuru
   localStorage'a kaydedilir ve sağdaki listede görünür.
   ========================================================= */

const BASVURU_ANAHTARI = "sinex-basvurular";

// Bir alanın altına hata mesajı yazar (mesaj boşsa hatayı temizler)
function hataGoster(alanId, mesaj) {
  const alan = document.getElementById(alanId);
  document.getElementById(alanId + "Hata").textContent = mesaj;
  alan.classList.toggle("hatali", mesaj !== "");
  alan.setAttribute("aria-invalid", mesaj !== "");
}

// Formdaki tüm kuralları kontrol eder, hata varsa false döner
function formuDogrula(veri) {
  let gecerli = true;

  // Ad soyad: boş olamaz, en az 2 kelime, rakam içeremez
  if (veri.adSoyad === "") {
    hataGoster("adSoyad", "Ad soyad boş bırakılamaz.");
    gecerli = false;
  } else if (veri.adSoyad.split(" ").filter(Boolean).length < 2 || /\d/.test(veri.adSoyad)) {
    hataGoster("adSoyad", "Lütfen adınızı ve soyadınızı (rakamsız) yazın.");
    gecerli = false;
  } else {
    hataGoster("adSoyad", "");
  }

  // E-posta: boş olamaz, geçerli biçimde ve Gmail olmalı
  const epostaDeseni = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (veri.eposta === "") {
    hataGoster("eposta", "E-posta adresi boş bırakılamaz.");
    gecerli = false;
  } else if (!epostaDeseni.test(veri.eposta)) {
    hataGoster("eposta", "Geçerli bir e-posta adresi girin (ornek@gmail.com).");
    gecerli = false;
  } else if (!veri.eposta.toLowerCase().endsWith("@gmail.com")) {
    hataGoster("eposta", "Google Play testi için Gmail adresi gereklidir.");
    gecerli = false;
  } else if (basvurulariGetir().some(function (b) { return b.eposta === veri.eposta && b.oyun === veri.oyun; })) {
    hataGoster("eposta", "Bu e-posta ile bu oyuna zaten başvurdunuz.");
    gecerli = false;
  } else {
    hataGoster("eposta", "");
  }

  // Seçim kutuları
  if (veri.oyun === "") {
    hataGoster("oyunSecimi", "Lütfen bir oyun seçin.");
    gecerli = false;
  } else {
    hataGoster("oyunSecimi", "");
  }

  if (veri.cihaz.length < 2) {
    hataGoster("cihaz", "Telefon modelinizi yazın.");
    gecerli = false;
  } else {
    hataGoster("cihaz", "");
  }

  if (veri.android === "") {
    hataGoster("android", "Android sürümünüzü seçin.");
    gecerli = false;
  } else {
    hataGoster("android", "");
  }

  if (!veri.onay) {
    hataGoster("onay", "Devam etmek için onay kutusunu işaretleyin.");
    gecerli = false;
  } else {
    hataGoster("onay", "");
  }

  return gecerli;
}

/* ---------- localStorage işlemleri ---------- */
function basvurulariGetir() {
  const kayit = localStorage.getItem(BASVURU_ANAHTARI);
  return kayit ? JSON.parse(kayit) : [];
}

function basvuruKaydet(basvuru) {
  const liste = basvurulariGetir();
  liste.push(basvuru);
  localStorage.setItem(BASVURU_ANAHTARI, JSON.stringify(liste));
}

// Kayıtlı başvuruları sağdaki listeye yazar
function basvurulariListele() {
  const liste = basvurulariGetir();
  const ul = document.getElementById("basvuruListesi");
  ul.innerHTML = "";

  if (liste.length === 0) {
    ul.innerHTML = '<li class="bos">Henüz başvuru yok.</li>';
  }
  liste.forEach(function (b) {
    const li = document.createElement("li");
    const oyun = oyunBul(b.oyun);
    li.innerHTML = "<strong>" + (oyun ? oyun.ad : b.oyun) + "</strong><span>" +
      b.eposta + " · " + b.tarih + "</span>";
    ul.appendChild(li);
  });
  document.getElementById("basvurulariTemizle").hidden = liste.length === 0;
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("betaFormu");
  const secim = document.getElementById("oyunSecimi");

  // Oyun seçeneklerini diziden doldur
  oyunlar.forEach(function (oyun) {
    const secenek = document.createElement("option");
    secenek.value = oyun.id;
    secenek.textContent = oyun.ad + " (" + oyun.durum + ")";
    secim.appendChild(secenek);
  });

  // Detay sayfasından ?oyun=... ile gelindiyse o oyunu seçili yap
  const gelenOyun = new URLSearchParams(window.location.search).get("oyun");
  if (gelenOyun && oyunBul(gelenOyun)) secim.value = gelenOyun;

  // Mesaj kutusu karakter sayacı (input olayı)
  const mesaj = document.getElementById("mesaj");
  mesaj.addEventListener("input", function () {
    document.getElementById("karakterSayisi").textContent = mesaj.value.length;
  });

  // Form gönderilince (submit olayı)
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // sayfanın yenilenmesini engelle

    // Form verilerini bir nesnede topla
    const veri = {
      adSoyad: form.adSoyad.value.trim(),
      eposta: form.eposta.value.trim(),
      oyun: secim.value,
      cihaz: form.cihaz.value.trim(),
      android: form.android.value,
      onay: document.getElementById("onay").checked
    };

    const sonuc = document.getElementById("formSonuc");
    if (!formuDogrula(veri)) {
      sonuc.textContent = "Lütfen kırmızı ile işaretlenen alanları düzeltin.";
      sonuc.className = "form-sonuc hata-kutusu";
      sonuc.hidden = false;
      form.querySelector(".hatali").focus(); // ilk hatalı alana git
      return;
    }

    basvuruKaydet({
      eposta: veri.eposta,
      oyun: veri.oyun,
      tarih: new Date().toLocaleDateString("tr-TR")
    });
    sonuc.textContent = "Teşekkürler " + veri.adSoyad.split(" ")[0] +
      "! Başvurun alındı. Seni test listesine ekleyince Gmail adresine davet gelecek.";
    sonuc.className = "form-sonuc basari-kutusu";
    sonuc.hidden = false;

    form.reset();
    document.getElementById("karakterSayisi").textContent = "0";
    basvurulariListele();
  });

  document.getElementById("basvurulariTemizle").addEventListener("click", function () {
    localStorage.removeItem(BASVURU_ANAHTARI);
    basvurulariListele();
  });

  basvurulariListele();
});
