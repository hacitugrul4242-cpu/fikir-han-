# Fikir Hanı V4 görsel envanteri

Mimari sahneler ve oda görselleri bu proje için ImageGen ile üretildi. Sahne adları ve dosya taban yolları `src/story.js` içindedir. Masaüstü ana sahneler 1600 × 900 WebP’dir. `-640` eki mobil seçim eşiğini ifade eder. Türkçe karakter kapsamı için yazı tiplerinin Latin ve Latin Extended alt kümeleri yerelde sunulur.

## Mimari sahneler

| Sahne | Dosyalar ve boyut | Kompozisyon ve katmanlar | Yeniden üretim tarifi |
| --- | --- | --- | --- |
| Yolculuk | `journey-1600.webp` 1600 × 900, `journey-640.webp` 800 × 450 | Ana fotoğraf, alt kenarı izleyen ön plan maskesi, CSS gök ışığı | Yatay kadraj. Anadolu platosunda gün batımına açılan kıvrımlı toprak yol, sağ orta planda Selçuklu hanı, ufukta volkanik dağ ve geniş koyu bulutlar. Yazı alanı için sol bölüm gölgeli ve sade kalsın. |
| Eşik | `threshold-1600.webp` 1600 × 900, `threshold-640.webp` 960 × 540, `door-texture.webp` 390 × 536 | Ana taş cephe, kemere göre kırpılmış iki ahşap kanat, arkada sıcak avlu ışığı | Anadolu Selçuklu kervansarayının anıtsal taç kapısı. Cepheden bakış. Yontma taş, mukarnas, koyu sedir kanatları ve orta birleşimde ince gün ışığı. Derin zeytin gölgesi ve sağdan sıcak ışık. |
| Ortak Avlu | `courtyard-1600.webp` 1600 × 900, `courtyard-640.webp` 800 × 450 | Avlu fotoğrafı, bağımsız konumlanan oda bağlantıları, ön plan gölgesi | Selçuklu kervansarayında göz hizasından geniş bir avlu. Ortada taş çanak içinde yaşlı çınar, yanlarda ve arkada aşınmış kumtaşı revakları. Yapraktan süzülen gün ışığı. |
| Külliyat | `archive-1600.webp` 1600 × 900, `archive-640.webp` 800 × 450 | Arşiv fotoğrafı, bağlı SVG dalları ve odalara açılan HTML düğmeleri | Yaşlı Anadolu çınarının kökleriyle eski kitap raflarını çift pozlama hissiyle birleştir. Derin orman yeşili, ince altın ışık, solda başlık alanı. |

Kapı dokusu, eşik plakasının oransal olarak yatayda %37,9–%62,0 ve dikeyde %39,5–%98,2 alanından türetildi. Kanatlar CSS perspektifiyle hareket eder. Oda ağı görseldeki ağaç ile tematik bağlantıları eşleştirir.

## Bilgi odaları

Odalarda ortak bir taş ve ışık paleti kullanılır. Aşağıdaki WebP dosyalarının her biri 435 × 435 boyutundadır. Bu görseller 4 sütun ve 2 satırlık tek bir editoryal üretimden ayrı dosyalara kırpıldı. Yeni çekimlerde metinsiz kare kadraj, gerçekçi doku ve yandan doğal ışık korunabilir.

| Dosya | Görsel tarif | Hareket |
| --- | --- | --- |
| `room-ilim.webp` | Taş rasathanede pirinç astronomi araçları ve yıldızlı gök | Sağdan yakınlaşma |
| `room-hikmet.webp` | Pencere ışığında açık kitaplar ve derin gölge | Yavaş odaklanma |
| `room-miras.webp` | Anadolu taş işçiliği örnekleri, tarihî nesneler ve el yazması | Dikey açılma |
| `room-maarif.webp` | Taş okul mekânı, sıralar, defterler ve kalemler | Soldan yaklaşma |
| `room-cemiyet.webp` | Kemerin arkasından görülen Anadolu çarşısı ve buluşma | Çapraz yaklaşma |
| `room-estetik.webp` | Kobalt ve kızıl tonlarda ebru, su ve mürekkep araçları | Yumuşak çapraz maske |
| `room-iktisat.webp` | Bakır kaplar, dokuma ve zanaatkâr tezgâhı | Yukarıdan yaklaşma |
| `room-tabiat.webp` | Yeşil bitkiler, taş ve toprakta ince su akışı | Yavaş dikey akış |

## Kurumsal varlıklar

- `logo.webp` önceki sitenin gömülü WebP dosyasından byte düzeyinde aynen çıkarıldı.
- Cormorant Garamond ve DM Sans için SIL Open Font License metinleri `assets/OFL-*.txt` dosyalarındadır.
