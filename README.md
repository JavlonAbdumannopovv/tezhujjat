# Tez Hujjat

O‘zbekistondagi foydalanuvchilar uchun **Obyektivka (Ma’lumotnoma)**, **Rezyume (CV)**, **Arizalar** va **Tarjimai hol (Avtobiografiya)** hujjatlarini ro‘yxatdan o‘tishsiz, 100% bepul va maxfiy (brauzerda lokal) yaratuvchi veb-platforma.

## Asosiy imkoniyatlar

- **4 ta to‘liq hujjat muharriri:**
  - **Obyektivka (Ma’lumotnoma):** O‘zbekiston davlat standarti, 3×4 rasm (avtomatik siqish), mehnat faoliyati va 2-betda yaqin qarindoshlar jadvali.
  - **Rezyume (CV):** 3 ta zamonaviy shablon (*Zamonaviy 2-ustunli*, *Klassik/ATS*, *Minimalist*), aksent ranglar va bo‘limlarni boshqarish.
  - **Arizalar:** 5 ta tayyor rasmiy shablon (ishga kirish, mehnat ta’tili, o‘z hisobidan ta’til, bo‘shash, tushuntirish xati).
  - **Tarjimai hol:** Strukturalashtirilgan maydonlardan adabiy va rasmiy matn yig‘uvchi.
- **100% Client-Side eksport:** Haqiqiy vektor **PDF** (`pdfmake`) va Microsoft Word’da tahrirlanadigan **DOCX** (`docx`).
- **Smart Autofill (`LocalStorage`):** Bir hujjatda kiritilgan F.I.Sh., manzil va rasm boshqa hujjatlarga avtomatik to‘ladi.
- **1-klikda Lotin ↔ Kirill + Undo:** Email, URL va telefon raqamlarini buzmagan holda butun hujjatni o‘girish.
- **3 ta til:** O‘zbek (Lotin), O‘zbek (Kirill) va Rus tili.
- **2 ta tema va to‘liq Responsive:** Light / Dark Mode (A4 qog‘oz har doim oq izolyatsiyalangan) + mobil `Tahrirlash / Ko‘rish (A4)` tablari.
- **JSON Zaxira (Backup / Restore):** Ma’lumotlarni fayl qilib saqlash va boshqa qurilmada tiklash.

## Ishga tushirish

```bash
npm install
npm run dev
```

## Testlar

```bash
# Unit testlar (Vitest)
npm run test

# TypeScript tekshiruvi
npm run typecheck

# E2E testlar (Playwright — Desktop + Mobile)
npm run test:e2e

# Production build
npm run build
```
