# ⚡ NER — Navoiyelektroremont Boshqaruv Tizimi

<p align="center">
  <img src="assets/icon.png" alt="NER Logo" width="120"/>
</p>

<p align="center">
  <b>Navoiyelektroremont ishlab chiqarish zavodining ichki raqamli boshqaruv tizimi</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Platform-Android%20%7C%20iOS-blue?style=flat-square" />
  <img src="https://img.shields.io/badge/Frontend-Expo%20React%20Native-000020?style=flat-square&logo=expo" />
  <img src="https://img.shields.io/badge/Backend-Go-00ADD8?style=flat-square&logo=go" />
  <img src="https://img.shields.io/badge/Database-PostgreSQL-336791?style=flat-square&logo=postgresql" />
  <img src="https://img.shields.io/badge/Status-Active-brightgreen?style=flat-square" />
</p>

---

## 📌 Loyiha haqida

**NER** — Navoiyelektroremont ishlab chiqarish zavodining barcha ichki jarayonlarini raqamlashtirish va markazlashtirilgan boshqarish uchun yaratilgan mobil ilova. Ilova korxona rahbariyati va mas'ul xodimlarga real vaqtda ma'lumotlarni kuzatib borish, tahlil qilish va qaror qabul qilish imkonini beradi.

---

## 🎯 Asosiy Imkoniyatlar

### 👥 Xodimlar Boshqaruvi
- Xodimlar ro'yxati va shaxsiy ma'lumotlari
- Lavozim va bo'lim bo'yicha filtrlash
- Xodim faoliyatini kuzatish

### 📋 Shartnomalar & Zakazlar
- Shartnomalar ro'yxati va holati
- Zakazlarni bosqichma-bosqich kuzatish
- Ish jarayoni (workflow) monitoring

### 💰 Moliyaviy Boshqaruv
- Oylik xarajatlar hisobi
- Foyda va zarar tahlili
- Xodimlar oylik maoshi hisob-kitobi
- Elektr energiyasi sarfini kuzatish
- Boshqa operatsion xarajatlar

### 📊 Statistika & Tahlil
- Oylik hisobotlar
- Oldingi oyga nisbatan o'zgarishlar
- Grafik va diagrammalar orqali vizualizatsiya
- Dinamik ko'rsatkichlar (o'sish / kamayish)

---

## 🏗️ Arxitektura

```
┌─────────────────────┐        ┌─────────────────────┐
│   📱 Mobile App     │  HTTP  │   🖥️ Backend API    │
│  React Native Expo  │◄──────►│      Go (Golang)    │
└─────────────────────┘        └────────┬────────────┘
                                        │
                                        ▼
                               ┌─────────────────────┐
                               │  🗄️ PostgreSQL DB   │
                               └─────────────────────┘
```

---

## 🛠️ Texnologiyalar

### 📱 Frontend (Mobile)
| Texnologiya | Maqsad |
|---|---|
| **React Native (Expo)** | Cross-platform mobil ilova |
| **JavaScript / TypeScript** | Asosiy dasturlash tili |
| **Expo EAS** | Build va deploy |

### 🖥️ Backend
| Texnologiya | Maqsad |
|---|---|
| **Go (Golang)** | REST API server |
| **PostgreSQL** | Asosiy ma'lumotlar bazasi |

---

## 📁 Loyiha Tuzilmasi

```
NER/
├── src/                    # Frontend manba kodi
│   ├── screens/            # Ekranlar
│   ├── components/         # UI komponentlar
│   ├── navigation/         # Navigatsiya
│   ├── services/           # API chaqiruvlar
│   └── utils/              # Yordamchi funksiyalar
├── assets/
│   └── screenshots/        # Ilova screenshotlari
├── App.js                  # Asosiy kirish fayli
├── app.json                # Expo konfiguratsiyasi
├── eas.json                # EAS Build konfiguratsiyasi
├── index.js                # Entry point
├── package.json            # Paketlar ro'yxati
└── README.md               # Shu fayl
```

---

## ⚙️ O'rnatish va Ishga Tushirish

### 📋 Talablar
- [Node.js](https://nodejs.org/) v18+
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Go](https://golang.org/) v1.21+
- [PostgreSQL](https://www.postgresql.org/) v15+
- [Git](https://git-scm.com/)

---

### 📱 Frontend (Mobile App)

```bash
# 1. Reponi klonlash
git clone https://github.com/asrorfaxriddinov/NER.git
cd NER

# 2. Paketlarni o'rnatish
npm install

# 3. Ilovani ishga tushirish
npx expo start
```

**Qurilmada ochish:**
- **Android:** Expo Go ilovasida QR kodni skanerlang
- **iOS:** Kamera bilan QR kodni skanerlang
- **Emulator:** `a` (Android) yoki `i` (iOS) tugmasini bosing

---

### 🖥️ Backend (Go API)

```bash
# Backend papkasiga o'ting
cd backend

# Paketlarni o'rnatish
go mod tidy

# Serverni ishga tushirish
go run main.go
```

---

### 🗄️ PostgreSQL

```bash
# Ma'lumotlar bazasini yaratish
createdb ner_db

# Migratsiyalarni ishga tushirish
go run migrate.go
```

---

## 🔐 Xavfsizlik

> ⚠️ Quyidagi fayllar `.gitignore` orqali himoyalangan va repositoryga yuklanmaydi:
> - `.env` — Ma'lumotlar bazasi ulanish ma'lumotlari va maxfiy kalitlar
> - `*firebase-adminsdk*.json` — Firebase maxfiy kalitlari
> - `google-services.json` — Android Firebase konfiguratsiyasi

`.env` fayl namunasi:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=ner_db
JWT_SECRET=your_jwt_secret
PORT=8080
```

---

## 📱 Screenshots

<p align="center">
  <img src="assets/screenshots/home.png" width="220"/>
  <img src="assets/screenshots/enetgiya.png" width="220"/>
  <img src="assets/screenshots/umumiyKPI.png" width="220"/>
</p>

<p align="center">
  <img src="assets/screenshots/xodimlar1.png" width="220"/>
  <img src="assets/screenshots/xodimlar2.png" width="220"/>
  <img src="assets/screenshots/vazifalar.png" width="220"/>
</p>

<p align="center">
  <img src="assets/screenshots/shartnomalar.png" width="220"/>
  <img src="assets/screenshots/shartnoma-yaratish.png" width="220"/>
  <img src="assets/screenshots/ishlab_chiqarish.png" width="220"/>
</p>

<p align="center">
  <img src="assets/screenshots/ppr.png" width="220"/>
</p>

---

## 🗺️ Rivojlanish Rejasi

- [x] Xodimlar moduli
- [x] Shartnomalar moduli
- [x] Zakazlar moduli
- [x] Moliyaviy hisobotlar
- [x] Oylik statistika
- [ ] Push-notifikatsiyalar
- [ ] PDF hisobot eksport
- [ ] Ko'p tilli qo'llab-quvvatlash (UZ / RU)
- [ ] Offlayn rejim

---

## 👤 Muallif

<table>
  <tr>
    <td align="center">
      <b>Asror Faxriddinov</b><br/>
      <a href="https://github.com/asrorfaxriddinov">@asrorfaxriddinov</a>
    </td>
  </tr>
</table>

---

## 📄 Litsenziya

Ushbu loyiha **xususiy** (private) bo'lib, faqat **Navoiyelektroremont** ishlab chiqarish zavodi ichki foydalanishi uchun mo'ljallangan. Barcha huquqlar himoyalangan © 2025 Asror Faxriddinov.

---

<p align="center">
  ⚡ <i>Navoiyelektroremont — Raqamli kelajak sari</i> ⚡
</p>