# Harcama Takip

Günlük harcamaları eklemek, listelemek, güncellemek ve silmek için geliştirilmiş bir web uygulaması.
Web Geliştirme – JavaScript eğitimi proje ödevi olarak **React** ile hazırlandı.
Veriler tarayıcının **LocalStorage** alanında saklanır, sayfa yenilense de kaybolmaz.

🔗 **Canlı demo:** https://harcama-takip-melisa.netlify.app

![Ana sayfa](screenshots/ana-sayfa.png)

## Özellikler

- **Ekle:** Soldaki formdan yeni harcama eklenir
- **Listele:** Harcamalar en yeni tarih üstte listelenir, kategoriye göre filtrelenebilir
- **Güncelle:** "Düzenle" butonu kaydı forma getirir, "Güncelle" ile kaydedilir
- **Sil:** "Sil" butonu onay sorar, "Evet" ile kayıt silinir
- Toplam harcama, kayıt sayısı ve en çok harcanan kategori özeti

## Kullanılan Teknolojiler

- React + TypeScript
- Vite
- Tailwind CSS
- LocalStorage
- Netlify

## Klasör Yapısı

```
src/
├── components/   # Arayüz parçaları (form, liste, özet...)
├── interfaces/   # Veri tipleri (Expense)
├── pages/        # Sayfalar (HomePage)
├── utils/        # Yardımcı fonksiyonlar (LocalStorage, biçimlendirme)
├── App.tsx
└── main.tsx
```

## Kurulum

```
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç.

## Geliştiren

Melisa Çam – [github.com/Melisacam](https://github.com/Melisacam)