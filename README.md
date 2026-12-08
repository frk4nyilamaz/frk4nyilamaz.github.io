# Furkan Yılmaz · Portföy / Portfolio

GitHub Pages için iki dilli, statik mühendislik portföyü. Türkçe sayfalar depo kökünde, İngilizce karşılıkları `en/` altında bulunur.

## İçerik düzenleme

- Profil, staj, iletişim ve ortak arayüz metinleri `_source/site.mjs` dosyasındadır.
- Vitrin projeleri `_source/featured/` altında, ağ koleksiyonu `_source/network.mjs` ve diğer proje metinleri `_source/other.mjs` içindedir.
- Ortak stil `assets/common.css` dosyasındadır.
- İçerik veya CSS güncellemesinden sonra `node _source/build.mjs` çalıştırın. Üretilen HTML dosyalarını ve `sitemap.xml` dosyasını kaynak değişiklikleriyle birlikte commit’e alın.

## Yerel önizleme ve yayın

`python -m http.server 8000` komutuyla [yerel önizlemeyi](http://localhost:8000/) açabilirsiniz. Üretilen HTML dosyaları kendi başına çalışır. GitHub Pages yayınında Node.js derlemesi ya da ek servis gerekmez. Dil geçişi aynı sayfanın diğer dildeki adresini açar.

## Yerel ve kamuya açık dosyalar

`Project Readme files/` yerel kaynak arşividir ve Git ile Pages kapsamı dışındadır. Kamuya açık e-posta doğrulandıktan sonra `site.email` alanına eklenebilir. Kamuya açık CV için beklenen yol `assets/cv-public.pdf`. Yalnızca yayına uygunluğu incelenmiş ayrı PDF’yi bu yola yerleştirin ve `site.publicCv` alanında etkinleştirin. Özgün CV’yi çalışma dizini dışında saklayın.
