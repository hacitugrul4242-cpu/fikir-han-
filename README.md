# Fikir Hanı — Asırlardan yarınlara

Fikir Hanı’nın V4 ziyaretçi deneyimi, Anadolu’dan bir hana doğru ilerleyen beş sahneden oluşur. Odalar, Han Dosyaları ve Strateji Atlası doğrudan bağlantılarla açılabilir.

## Yerelde çalıştırma

Node.js 22 veya üstü yeterlidir. Uygulamanın çalışma zamanı bağımlılığı yoktur.

```sh
node scripts/check.mjs
node scripts/build.mjs
node scripts/preview.mjs
```

Tarayıcıda `http://127.0.0.1:4173/fikir-han-/` adresini açın. `npm run check`, `npm run build` ve `npm run preview` aynı komutları çalıştırır. Kaynakta değişiklik yaptıktan sonra derlemeyi tekrarlayın.

## Tarayıcı kontrollerini çalıştırma

Chrome yüklüyken önizleme sunucusunu açık bırakın ve aşağıdaki komutları ayrı bir terminalde çalıştırın. Ekran görüntüleri ve tarayıcı sonuçları `.qa/` dizinine yazılır.

```sh
npm install --no-save --package-lock=false playwright-core@1.58.2
node scripts/browser-check.cjs
```

Test kapsamı ve içerik karşılaştırması [DOĞRULAMA.md](DOĞRULAMA.md) dosyasındadır.

V5 WebGL ve ebru denetimi için aynı önizleme çalışırken `node scripts/motion-check.cjs` komutunu kullanın. V5 yerleşim ve hareket davranışları [MOTION_SYSTEM.md](MOTION_SYSTEM.md) dosyasında açıklanır.

## Deneyim ve teknik yaklaşım

- İlk sahne, Anadolu platosundaki hana uzanan yolu gösterir. Kaydırma ile yakınlaşma, işaretçi ile katmanlı hareket ve ışık değişimi kullanır.
- Eşikte WebP taş kapı görseli üzerinde dokulu kapı kanatları açılır. Avluda kullanıcı görseli yatay sürükleyebilir veya sekiz odadan birini seçebilir.
- Her odanın özgün görseli, hareketi, bilgi rafları, program önerileri ve ilişkili kaynakları vardır. Külliyat ve Han Dosyaları aynı ağ bileşenini kullanır.
- HTML, CSS ve tarayıcı ES modülleri kullanılır. Odaya geçişte desteklenen tarayıcılarda View Transition API devreye girer. Diğer tarayıcılarda rota içeriği doğrudan açılır. Sahne perspektifi 2.5B katmanlarla oluşturulur.
- Otomatik kalite, cihaz sinyallerine göre Yüksek, Dengeli veya Hafif düzeyi seçer. Ziyaretçi seçimini alt menüden değiştirebilir. Hareket azaltma tercihi Hafif düzeyi etkinleştirir. Arşiv verileri ilk arama veya Atlas ziyareti sırasında yüklenir. Görseller duyarlı WebP olarak sunulur.

## İçerik düzeni

| Konu | Dosya |
| --- | --- |
| Kaynak metinleri | `src/content/atlases.js` |
| Oda kayıtları, raflar ve seriler | `src/content/rooms.js` |
| Han Dosyalarının oda soruları | `src/content/themes.js` |
| Güncel oda kapsamları, dosyalar ve Atlas dizini | `src/content/editorial.js` |
| Doğrulanmış sosyal hesaplar ve yayınlar | `src/content/media.js` |
| Görseller ve kaynakları | [ASSET_MANIFEST.md](ASSET_MANIFEST.md) |

Atlas kayıtları sayfa numarasıyla paylaşılır. Örneğin `#arşiv/4/11`. Program önerileri `#oda/ilim/program-1` biçiminde paylaşılır. Yeni Atlas eklerken benzersiz belge kimliği ve kaynak sayfa numaralarını kullanın. Envanter sayımı bilinçli olarak değiştiğinde `scripts/check.mjs` beklentilerini güncelleyin.

Kurumsal kararlar ve istişare önerileri `#kararlar` bölümünde mevcut etiketleriyle görünür. Tarihsel Atlas sayfalarının metni özgün biçimiyle kalır.

## Gerçek yayın ekleme

`media.youtubeChannel` ve `media.instagramProfile` doğrulanmış HTTPS hesap adreslerini alır. `media.items` kayıtları bu alanları kullanır.

| Alan | Değer |
| --- | --- |
| `platform` | `youtube` veya `instagram` |
| `room` | `rooms.js` dosyasındaki oda kimliği |
| `title`, `description` | Yayın başlığı ve isteğe bağlı açıklama |
| `videoId` | YouTube için 11 karakterli gerçek video kimliği |
| `url`, `format` | Instagram için gönderi adresi ve `instagramFormats` içindeki format kimliği |
| `thumbnail` | İsteğe bağlı yerel `assets/` görsel yolu |
| `file` | İsteğe bağlı Han Dosyası kimliği, örneğin `ai` veya `su` |

YouTube oynatıcısı, ziyaretçi “Videoyu yükle ve izle” düğmesine bastığında eklenir. Instagram kayıtları galeri ve filtreler üzerinden gerçek gönderiye açılır. Doğrulanmış hesap veya yayın bulunmadığı sürece kayıt dizisi boş kalır.

## GitHub Pages ve yayın onayı

Özellik dalı `v4-immersive-experience`. GitHub Actions otomatik olarak içerik denetimi ve statik derleme çalıştırır, `fikir-hani-preview` artefaktını oluşturur. Önizleme iş akışı yayınlama adımı içermez.

Yayın onayından sonra GitHub Pages’in kaynağını depo ayarlarından doğrulayın. Dal tabanlı dağıtım `main` ve `/(root)` kullanıyorsa onaylı PR’ın birleştirilmesi yeterlidir. İş akışı tabanlı Pages yapılandırmasında yayınlanacak dizin `dist/` olur. Adresler göreli, paylaşılabilir rotalar hash tabanlıdır. Bu yapı `/fikir-han-/` altında alt sayfa yenilemelerinde tek HTML girişini kullanır.

GitHub Pages içeriği herkese açıktır. Erişim kontrollü belgeler için yetkilendirmeyi sunucuda uygulayan ayrı bir sistem kullanın. Depoda yalnızca yayımlanabilir içerik ve medya kayıtları bulundurun.
