# SMARTMEBO

Ağıllı, transformasiya olunan mebellər üçün sayt maketi. Statik HTML, CSS və JS, heç bir kitabxana və build addımı yoxdur.

## Quruluş

```
index.html     ana səhifə
css/style.css  üslublar
js/main.js     karusel, interaktiv otaq, konfiqurator
img/           şəkillər (WebP)
  logo.png, wood.webp   loqo və taxta teksturası
  logo-vector/          loqonun 4 SVG hissəsi
  intro/                açılış animasiyaları üçün otaq və mebel şəkilləri
intro-animasiyalar.html   50 açılış animasiyasının nümayişi (yalnız baxış üçün)
```

## Açmaq

`index.html` faylını brauzerdə açın, ya da qovluqda:

```
python -m http.server 8000
```

və http://localhost:8000 ünvanına daxil olun.

## GitHub Pages ilə yayımlamaq

Repo Settings → Pages → Source: `main` branch, `/ (root)`. Sayt `https://<istifadəçi>.github.io/<repo>/` ünvanında açılır.

## Qeydlər

- Şəkillər süni intellektlə yaradılmış nümunələrdir, real foto ilə əvəz olunmalıdır.
- Qiymət, telefon və real məzmun hələ əlavə olunmayıb.
- Konfiqurator tonları hazır şəkillərlə işləyir (`img/*-qoz|qehveyi|krem.webp`).
- Şriftlər Google Fonts-dan yüklənir.
