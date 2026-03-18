# 📸 Instagram Takipçi Analiz Aracı (v17)

> Tarayıcı konsolundan çalışan, Instagram takipçi listesini çeken ve değişimleri karşılaştıran JavaScript aracı.

---

## 🇹🇷 Türkçe

### 🔍 Ne İşe Yarar?

Bu araç, Instagram'da herhangi bir hesabın **tüm takipçi listesini** çekerek bir CSV dosyasına kaydeder. Daha önce kaydedilmiş eski bir CSV ile karşılaştırma yaparak **yeni gelen** ve **ayrılan takipçileri** tespit eder.

### ✨ Özellikler

- 📋 Tüm takipçi listesini otomatik olarak çeker
- 📁 Sonuçları `.csv` dosyası olarak indirir
- 🆕 Yeni gelen takipçileri tespit eder
- 🚪 Ayrılan takipçileri tespit eder
- ⏸️ Rate limit (istek sınırı) yönetimi yapar, engellenince otomatik bekler
- 🔄 Eksik kalan takipçileri bulmak için farklı `count` değerleriyle birden fazla tur atar
- 📊 Canlı ilerleme çubuğu ve log ekranı sunar
- ⏹️ İstediğiniz zaman durdurup o ana kadarki sonuçları kaydedebilirsiniz

---

### 🚀 Nasıl Kullanılır?

#### 1. Adım — Instagram'a Giriş Yapın
Tarayıcınızda [instagram.com](https://www.instagram.com) adresine gidin ve hesabınıza giriş yapın.

#### 2. Adım — Geliştirici Konsolunu Açın
- **Windows / Linux:** `F12` veya `Ctrl + Shift + J`
- **macOS:** `Cmd + Option + J`
- Açılan panelde **Console** (Konsol) sekmesine tıklayın.

#### 3. Adım — Kodu Yapıştırın
`instagram-scraper.js` dosyasının tüm içeriğini kopyalayıp konsola yapıştırın ve `Enter` tuşuna basın.

Ekranın sağ üst köşesinde yeşil çerçeveli bir panel belirecektir.

#### 4. Adım — (İsteğe Bağlı) Eski CSV'yi Yükleyin
Daha önce bu araçla kaydettiğiniz bir CSV dosyası varsa, **📂 ESKİ CSV YÜKLE** butonuna tıklayarak yükleyin. Bu adım, yeni ve ayrılan takipçileri karşılaştırmalı olarak görmek için gereklidir.

#### 5. Adım — Analizi Başlatın
- **Hedef Kullanıcı Adını Buraya Yazın** alanına analiz etmek istediğiniz hesabın kullanıcı adını yazın.
- **🚀 ANALİZİ BAŞLAT** butonuna tıklayın.

#### 6. Adım — Sonuçları İndirin
İşlem tamamlandığında CSV dosyası otomatik olarak indirilir. Panel üzerinde **yeni gelenler** ve **gidenler** özetini görebilirsiniz.

---

### 📁 CSV Dosya Formatı

| Username | ID | Full Name | First Seen Date |
|---|---|---|---|
| kullanici_adi | 123456789 | Ad Soyad | 18.03.2026 |

- **First Seen Date:** Takipçinin ilk kez tespit edildiği tarih. Eski CSV yüklenmişse geçmiş tarih korunur.

---

### ⚠️ Önemli Notlar

- 🔐 Bu araç yalnızca **kendi tarayıcı oturumunuzda** çalışır. Şifrenizi veya hesap bilgilerinizi hiçbir yere göndermez.
- ⏱️ Büyük hesaplarda işlem uzun sürebilir; çok fazla istek yapılırsa Instagram geçici olarak yavaşlatma (rate limit) uygulayabilir — araç bunu otomatik yönetir.
- 📜 Bu aracı yalnızca **kendi hesabınızı** veya **izin verilen** hesapları analiz etmek için kullanın.
- ℹ️ Instagram'ın API'si zaman içinde değişebilir; bu durumda araç çalışmayı durdurabilir.

---
---

## 🇬🇧 English

### 🔍 What Does It Do?

This tool fetches the **complete follower list** of any Instagram account and saves it as a CSV file. By comparing it with a previously saved CSV, it detects **new followers** and **unfollowers**.

### ✨ Features

- 📋 Automatically fetches the full follower list
- 📁 Downloads results as a `.csv` file
- 🆕 Detects new followers
- 🚪 Detects unfollowers
- ⏸️ Handles rate limits automatically — waits and retries when throttled
- 🔄 Runs multiple passes with different `count` values to catch any missed followers
- 📊 Live progress bar and log display
- ⏹️ Stop at any time and save results collected so far

---

### 🚀 How to Use

#### Step 1 — Log in to Instagram
Open [instagram.com](https://www.instagram.com) in your browser and log in to your account.

#### Step 2 — Open Developer Console
- **Windows / Linux:** `F12` or `Ctrl + Shift + J`
- **macOS:** `Cmd + Option + J`
- Click the **Console** tab in the panel that opens.

#### Step 3 — Paste the Code
Copy the entire contents of `instagram-scraper.js`, paste it into the console, and press `Enter`.

A panel with a green border will appear in the top-right corner of the screen.

#### Step 4 — (Optional) Load Old CSV
If you have a CSV file previously saved with this tool, click **📂 ESKİ CSV YÜKLE** (Load Old CSV) to upload it. This step is required to see new and lost followers compared to a previous snapshot.

#### Step 5 — Start the Analysis
- Type the **username** of the account you want to analyze into the input field.
- Click the **🚀 ANALİZİ BAŞLAT** (Start Analysis) button.

#### Step 6 — Download Results
When the process is complete, the CSV file will download automatically. A summary of **new followers** and **unfollowers** will be displayed on the panel.

---

### 📁 CSV File Format

| Username | ID | Full Name | First Seen Date |
|---|---|---|---|
| username | 123456789 | Full Name | 18.03.2026 |

- **First Seen Date:** The date the follower was first detected. If an old CSV is loaded, the historical date is preserved.

---

### ⚠️ Important Notes

- 🔐 This tool only runs within **your own browser session**. It does not send your password or account credentials anywhere.
- ⏱️ Large accounts may take a long time to process. If too many requests are made, Instagram may temporarily throttle the tool — this is handled automatically.
- 📜 Only use this tool to analyze **your own account** or accounts you have **permission** to analyze.
- ℹ️ Instagram's API may change over time, which could cause the tool to stop working.
