# İsim aramalarında görünürlük

## İncelemede doğrulananlar

- Canlı ana sayfa HTTP 200 dönüyor; yanıtında `X-Robots-Tag` engeli yok.
- `robots.txt` taramaya izin veriyor ve çalışan `/sitemap.xml` dosyasını gösteriyor.
- Sitemap, ana sayfa dahil 10 içerik URL’sini içeriyor; 404 sayfası dahil değil.
- Canonical adresler canlı alan adına işaret ediyor.
- Arama sonuçlarında aynı isimde başka avukatlar bulunuyor. İsim, şehir ve mevcut
  LinkedIn profilinin tutarlılığı kişinin ayırt edilmesi açısından önemli.
- Search Console verilerine erişilmedi; indeks durumu veya sıralama kaybının
  kesin nedeni yalnızca dışarıdan yapılan aramayla belirlenemez.

## Yapılan değişiklikler

- Ana sayfa başlığı: “Avukat Bengisu Arslan | Ankara”.
- Ana sayfa girişinde isim ve meslek açıkça belirtildi; animasyonlu H1 içindeki
  ad ve soyadın metin olarak birleşmesi düzeltildi.
- Hakkımda sayfası kişi adıyla başlıklandırıldı.
- Yapılandırılmış veride WebSite, WebPage, ProfilePage, ContactPage, Person ve
  mevcut avukatlık bürosu birbirine kalıcı kimliklerle bağlandı. Eğitim bilgisi
  sitedeki mevcut özgeçmişten alındı.
- Ortam değişkeni eksik olduğunda `example.com` ile build alınması önlendi.
- İsteğe bağlı Search Console HTML etiketi doğrulama desteği eklendi.

## Site sahibinin tamamlaması gerekenler

1. [Google Search Console](https://search.google.com/search-console/) içinde
   `bengisuarslan.com` Domain mülkünü DNS TXT kaydıyla doğrulayın. Alternatif:
   `https://av.bengisuarslan.com/` URL öneki mülkünü ekleyin; HTML etiketindeki
   yalnızca `content` değerini GitHub → Settings → Secrets and variables →
   Actions → Variables altında `PUBLIC_GOOGLE_SITE_VERIFICATION` olarak
   kaydedip Deploy to GitHub Pages işini yeniden çalıştırın.
2. Sitemap olarak `https://av.bengisuarslan.com/sitemap.xml` gönderin.
3. URL Denetimi’nde ana sayfa ve `/hakkimda/` için canlı URL testi yapın,
   Google’ın seçtiği canonical adresi kontrol edin ve dizine ekleme isteyin.
   “Keşfedildi/tarandı, şu anda dizine eklenmiş değil” gibi durumların nedenini
   ilgili rapordan değerlendirin.
4. Mevcut LinkedIn profilinin web sitesi alanına bu alan adını ekleyin.
   Doğrulanmış baro profilinde web sitesi alanı varsa aynı URL’yi kullanın.
5. Uygun bir Google İşletme Profili varsa sahipliğini doğrulayın; gerçek işletme
   adı, telefon, web sitesi ve doğrulanmış adres bilgilerini tutarlı tutun.
   Sitede açık ofis adresi olmadığı için yeni adres veya çalışma saati eklenmedi.

## Sonucu izleme

Search Console Performans raporunda “bengisu arslan”, “avukat bengisu arslan” ve
“av. bengisu arslan” sorgularını filtreleyin; gösterim, tıklama, ortalama konum ve
görünen sayfayı haftalık izleyin. Önce indekslenme ve doğru canonical seçimini,
ardından isim sorgularında gösterim değişimini değerlendirin. Birkaç hafta
boyunca gösterim oluşmazsa indeksleme raporunu ve dış profil bağlantılarını
yeniden inceleyin. Kod değişiklikleri anında indekslenme veya belirli bir sıra
garantisi vermez.
