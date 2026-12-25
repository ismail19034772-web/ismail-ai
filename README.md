# ismail AI — başlangıç sürümü

## İçindekiler
- Duyarlı web arayüzü (telefon, tablet, bilgisayar)
- Sohbet ve tarayıcıda sohbet geçmişi
- Görsel üretimi API bağlantısı
- Metni seslendirme API bağlantısı
- Video modu için entegrasyon noktası (henüz etkin değil)

## Kurulum
1. Bilgisayarına Node.js 18 veya üzerini kur.
2. Bu klasörde terminal açıp `npm install` çalıştır.
3. `.env.example` dosyasını `.env` olarak kopyala.
4. API anahtarını `.env` içindeki `OPENAI_API_KEY` alanına yaz. Anahtarı kimseyle paylaşma ve HTML/JavaScript dosyalarına koyma.
5. `npm start` çalıştır.
6. Tarayıcıda `http://localhost:3000` adresini aç.

## Güvenlik ve maliyet
- API anahtarı yalnızca sunucuda tutulur.
- API çağrıları ücret doğurabilir; sağlayıcı hesabındaki kullanım ve limitleri kontrol et.
- Bu demo giriş/üyelik, bulut sohbet eşitlemesi, kota yönetimi ve üretim ortamı güvenlik sertleştirmesi içermez.
- Görsel ve ses modellerinin kullanılabilirliği, hesap erişimi ve sağlayıcı fiyatlandırmasına bağlıdır.
- Video üretimi bu projede tamamlanmış değildir. Bir video servisinin API'si seçilip sunucuya güvenli şekilde entegre edilmelidir.
- Ses dosyası yükleyip yazıya çevirme endpoint'i şimdilik devre dışıdır.

## Yayına alma
Önce güvenli bir Node.js sunucusuna dağıtılmalı; HTTPS, kimlik doğrulama, hız sınırı, kötüye kullanım koruması ve harcama limitleri eklenmelidir. API anahtarını hiçbir zaman istemci tarafına koyma.
