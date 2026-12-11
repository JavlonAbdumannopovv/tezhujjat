# Texnik Topshiriq (TZ): **Tez Hujjat** — Obyektivka, Rezyume, Ariza va Tarjimai hol yaratuvchi veb-platforma

> [!NOTE]
> Ushbu hujjat tanqidiy tahlil asosida yangilandi: loyiha nomi **Tez Hujjat** etib belgilandi, to‘liq responsive va 2 ta tema (Light / Dark) talablari hamda kelajakdagi texnik/UX xavflarning yechimlari kiritildi.

---

## 1. Loyiha haqida umumiy ma’lumot

- **Loyiha nomi:** **Tez Hujjat**
- **Maqsad:** O‘zbekistondagi barcha foydalanuvchilar uchun eng ko‘p kerak bo‘ladigan rasmiy va shaxsiy hujjatlarni (**Obyektivka**, **Rezyume**, **Ariza**, **Tarjimai hol**) **ro‘yxatdan o‘tishsiz, 100% bepul, 2–3 daqiqada** to‘g‘ri formatda yaratish va **PDF / DOCX (Word)** ko‘rinishida yuklab olish imkonini beruvchi yengil, zamonaviy veb-ilova.
- **Asosiy sifat talablari:** To‘liq **responsive** (mobil, planshet, desktop) va **2 ta tema** (Light Mode va Dark Mode).

---

## 2. Biznes maqsadlari va Strategiya

| Yo‘nalish | Tafsilot |
|---|---|
| **Asosiy model** | 100% bepul, ro‘yxatdan o‘tishsiz (Zero-friction UX) |
| **Auditoriya** | Ish izlovchilar, talabalar, davlat va xususiy sektor xodimlari — hujjat kerak bo‘lgan barcha foydalanuvchilar |
| **Maxfiylik (Privacy-first)** | Barcha ma’lumotlar **faqat foydalanuvchi brauzerida** qayta ishlanadi, serverga yuborilmaydi. Bu katta ishonch omili bo‘ladi |
| **Trafik va SEO** | Har bir hujjat turi alohida SEO sahifasiga ega bo‘ladi (`/obyektivka`, `/rezyume`, `/ariza`, `/tarjimai-hol`) — "obyektivka tayyorlash", "ariza namunasi", "rezyume yaratish" kabi qidiruvlarda yuqori o‘ringa chiqish uchun |
| **Kelajakdagi monetizatsiya** | Trafik oshgach: reklama bloklari (AdSense / mahalliy hamkorlar), Telegram kanal/botga yo‘naltirish yoki shaxsiy brendni targ‘ib qilish |

---

## 3. Tillar va Alifbo (i18n)

Sayt va generatsiya qilinadigan hujjatlar **3 ta tilda** to‘liq ishlaydi:
- **O‘zbek (Lotin)** — `uz-Latn` (standart)
- **O‘zbek (Kirill)** — `uz-Cyrl`
- **Rus tili** — `ru`

**Muhim mantiq:**
- Foydalanuvchi interfeys tilini va hujjat tilini mustaqil tanlay oladi (masalan, interfeys o‘zbekcha bo‘lib, hujjatni ruscha yoki kirillcha yaratish mumkin).
- **1-klikda Lotin ↔ Kirill o‘girish:** O‘zbek tilidagi hujjatda bitta tugmani bosish bilan foydalanuvchi kiritgan barcha matnlar va shablon sarlavhalari imlo qoidalariga mos ravishda Lotin va Kirill o‘rtasida avtomatik o‘giriladi (`o‘, g‘, sh, ch, ng, ye/e, yu, ya, ъ/’` qoidalari bilan).
  - Barcha apostrof belgilari (`'`, `’`, `` ` ``, `ʻ`, `ʼ`) avtomatik normalizatsiya qilinadi.
  - Email, URL, telefon raqamlari va texnik/inglizcha atamalar (masalan, `React`, `user@gmail.com`) transliteratsiyadan chetlab o‘tiladi.
  - O‘girishdan keyin **Undo (Bekor qilish)** tugmasi bilan avvalgi holatga qaytarish mumkin.

---

## 4. MVP Hujjat turlari va ularning aniq tuzilmasi

### 4.1. Obyektivka (Ma’lumotnoma) — Davlat standarti
O‘zbekistondagi rasmiy `MA’LUMOTNOMA` (Times New Roman, A4) standartiga 100% mos:
- **Sarlavha:** Markazda `MA’LUMOTNOMA` va ostida F.I.Sh. (qalin shriftda).
- **Yuqori qism (2 ustunli + o‘ngda 3x4 rasm):**
  - Hozirgi ish joyi va lavozimi (sana bilan)
  - Tug‘ilgan yili va tug‘ilgan joyi
  - Millati va partiyaviyligi
  - Ma’lumoti va tamomlagan muassasasi
  - Ma’lumoti bo‘yicha mutaxassisligi
  - Ilmiy darajasi va ilmiy unvoni
  - Qaysi chet tillarini bilishi
  - Davlat mukofotlari bilan taqdirlanganligi
  - Xalq deputatlari / saylanadigan organlar a’zoligi
- **Mehnat faoliyati (dinamik ro‘yxat):** Yillar (`2020-2023 yy.`) va lavozim/tashkilot nomi — cheksiz qo‘shish, o‘chirish va tartiblash.
- **2-bet: Yaqin qarindoshlari haqida ma’lumot (rasmiy jadval):**
  - Doim **yangi betdan** boshlanadi (`pageBreakBefore: true`), jadval qatorlari sahifa o‘rtasida bo‘linmaydi (`cantSplit: true`), 2 betga o‘tsa sarlavha qatori takrorlanadi.
  - Ustunlar: `Qarindoshligi` | `F.I.Sh.` | `Tug‘ilgan yili va joyi` | `Ish joyi va lavozimi` | `Turar joyi`
  - Dinamik qatorlar (Otasi, Onasi, Turmush o‘rtog‘i, Farzandlari, Aka-ukalari, Opa-singillari — tez qo‘shish tugmalari bilan; mobilda qulay yig‘iladigan kartochkalar shaklida).

### 4.2. Rezyume (CV)
- **3 ta zamonaviy shablon:**
  1. *Klassik / ATS* (barcha HR tizimlariga mos toza bir ustunli)
  2. *Zamonaviy* (chap yon panelli 2 ustunli, rangli aksent bilan)
  3. *Minimalist* (zamonaviy IT va ofis lavozimlari uchun)
- **Bo‘limlar:** Shaxsiy ma’lumotlar + ixtiyoriy rasm, Maqsad / O‘zim haqimda, Ish tajribasi, Ta’lim, Ko‘nikmalar (tag shaklida), Tillar (daraja bilan), Qo‘shimcha (Sertifikatlar / Loyihalar).
- **Moslashtirish:** Aksent rangini tanlash, keraksiz bo‘limlarni yashirish.

### 4.3. Arizalar generatori
Eng ko‘p so‘raladigan **5 ta tayyor shablon**:
1. Ishga qabul qilish to‘g‘risida ariza
2. Mehnat ta’tiliga chiqish (otpuska) arizasi
3. O‘z hisobidan ta’til olish arizasi
4. O‘z xohishi bilan ishdan bo‘shash arizasi
5. Tushuntirish xati / Erkin ariza

**Rasmiy A4 joylashuvi:** O‘ng yuqori burchakda `Kimga` (tashkilot, rahbar F.I.Sh.) va `Kimdan` (ariza beruvchi F.I.Sh., lavozimi/manzili), markazda `ARIZA`, asosiy matn (shablon bo‘yicha avtomatik shakllanadi + erkin tahrirlash), pastda chapda imzo joyi, o‘ngda sana.

### 4.4. Tarjimai hol (Avtobiografiya)
- **Aqlli yig‘uvchi (Smart Builder):** Foydalanuvchi oddiy maydonlarni to‘ldiradi (F.I.Sh., tug‘ilgan sana/joy, ota-onasi haqida, maktab, OTM/kollej, mehnat faoliyati, oilaviy ahvoli, hozirgi yashash manzili) → tizim bularni **adabiy, rasmiy, grammatik to‘g‘ri matnga** avtomatik birlashtiradi.
- Foydalanuvchi hosil bo‘lgan tayyor matnni istasa qo‘lda ham tahrirlay oladi.

---

## 5. Asosiy Funksional Mantiq (Core Logic)

1. **Smart Autofill (Umumiy Profil — `LocalStorage`):**
   - Foydalanuvchi masalan *Obyektivka*da kiritgan umumiy ma’lumotlar (F.I.Sh., tug‘ilgan sana/joy, telefon, manzil, rasm, ta’lim, ish tajribasi) avtomatik ravishda brauzerda saqlanadi.
   - Keyin *Rezyume*, *Ariza* yoki *Tarjimai hol*ga o‘tganda ushbu maydonlar **avtomatik to‘lib turadi**.
   - Bitta tugma bilan barcha saqlangan ma’lumotlarni tozalash (begona kompyuterda foydalanuvchilar uchun xavfsizlik tugmasi).
2. **"Namuna bilan to‘ldirish" (Sample Data):**
   - Har bir hujjat editorida 1 ta tugma orqali realistik namuna ma’lumotlari to‘ldiriladi — foydalanuvchi hujjat qanday chiqishini darhol ko‘rib tushunadi.
3. **Eksport (100% Client-Side):**
   - **PDF (haqiqiy vektor):** `pdfmake` (o‘zbek/kirill harflarini to‘liq qo‘llab-quvvatlaydigan embedded `Liberation Serif / Roboto` shriftlari bilan) orqali aniq A4 o‘lchamda, rasmga aylanmaydigan (ATS-friendly, matni belgilanadigan), kichik hajmli PDF generatsiya + qo‘shimcha `Chop etish (Print)` tugmasi.
   - **DOCX (Word):** `docx` kutubxonasi yordamida haqiqiy, Microsoft Word / Google Docs’da bemalol tahrirlanadigan `.docx` fayl yaratish (obyektivka jadvallarida `cantSplit: true` va sahifadan-sahifaga o‘tganda takrorlanuvchi sarlavha qatori bilan).
4. **Oddiy rasm yuklash + avtomatik siqish:**
   - JPG / PNG / WebP fayl yuklanganda brauzerning o‘zida Canvas orqali avtomatik `450×600px` gacha kichraytirilib siqiladi (~40 KB) — bu `LocalStorage` 5 MB limitidan oshib ketishini va PDF/DOCX og‘irlashishini oldini oladi.
5. **JSON Zaxira (Backup / Restore):**
   - Foydalanuvchi to‘ldirgan barcha ma’lumotlarini 1 ta `.json` fayl qilib saqlab qo‘yishi (masalan, Telegram Saved Messages’ga) va keyinroq boshqa qurilmada qayta yuklab tahrirlashi mumkin.
6. **Telegram WebView va Maxfiylik himoyasi:**
   - Telegram ichki brauzerida ochilgani aniqlansa, fayl yuklash bo‘yicha kichik eslatma banneri ko‘rsatiladi.
   - Barcha sahifalarda **"100% lokal — ma’lumotlaringiz serverga yuborilmaydi"** kafolat belgisi ko‘rinib turadi.

---

## 6. UI/UX Dizayn, 2 ta Tema va Responsive Talablar

- **2 ta Tema (Light Mode & Dark Mode):**
  - Zamonaviy SaaS uslubi, yorqin aksent ranglar (Obyektivka — ko‘k/indigo, Rezyume — zumrad/yashil, Ariza — binafsha, Tarjimai hol — to‘q sariq/amber).
  - Tizim mavzusiga avtomatik moslashish + Header’da 1-klik **Light / Dark** almashtirgich (`next-themes`).
  - **A4 Izolyatsiyasi:** Dark Mode yoqilganda ham A4 varaq har doim oq qog‘oz (`#ffffff`) va to‘q matn ko‘rinishida qoladi; faqat atrofidagi ish maydoni yumshoq to‘q kulrang (`slate-900`) bo‘ladi.
- **Bosh sahifa (Landing + Tool Grid):**
  - Yuqori panel (Header): **Tez Hujjat** logosi, Hujjatlar menyusi, Til tanlagich (`O‘z | Ўз | Ру`), Light/Dark tugmasi (mobilda hamburger menyu).
  - Hero bo‘limi: Qisqa aniq sarlavha + darhol 4 ta yirik interaktiv hujjat kartochkasi (iLovePDF kabi ortiqcha bosishlarsiz ishni boshlash).
  - Afzalliklar bloki: *Ro‘yxatdan o‘tishsiz*, *100% maxfiy (brauzerda)*, *PDF + Word*, *Lotin ↔ Kirill*.
  - Ko‘p beriladigan savollar (FAQ) — foydalanuvchi va SEO uchun.
- **To‘liq Responsive Hujjat muharriri (Split-Screen Editor):**
  - **Desktop (`≥ 1024px`):**
    - Yuqori boshqaruv paneli: Hujjat nomi, `Namuna`, `Lotin ↔ Kirill` (+ `Undo`), `Hujjat tili`, `JSON saqlash/yuklash`, `Tozalash`, hamda asosiy CTA tugmalar — **`PDF yuklash`** va **`Word (DOCX) yuklash`**.
    - Chap panel (~45%): Bo‘limlarga ajratilgan (accordion) qulay forma, ichki scroll bilan.
    - O‘ng panel (~55%): Jonli **A4 Live Preview** (real vaqtda o‘zgaradi, zoom `+ / -` boshqaruvi bilan).
  - **Planshet va Mobil (`< 1024px`, `360px` dan boshlab):**
    - Yuqorida **`Tahrirlash`** va **`Ko‘rish (A4)`** tablari.
    - `Ko‘rish (A4)` rejimida A4 varaq `transform: scale()` orqali ekran kengligiga avtomatik moslashadi + zoom tugmalari.
    - Forma ichidagi ko‘p ustunli jadvallar (qarindoshlar, ish tajribasi) mobilda yig‘iladigan kartochkalarga (cards) aylanadi.
    - Pastda qulay yopishib turuvchi (`sticky`) `PDF` va `DOCX` yuklab olish paneli.

---

## 7. Texnik Arxitektura

| Qatlam | Texnologiya | Sababi |
|---|---|---|
| **Framework** | **Next.js (App Router)** + **TypeScript** | Har bir hujjat uchun alohida SEO sahifalari, tezkor yuklanish, bepul Vercel hosting |
| **Styling** | **Tailwind CSS** + `next-themes` | Tez rivojlantirish, toza Dark/Light mode va responsive dizayn |
| **State & Autofill** | **Zustand** (`persist` middleware) | Yengil, `LocalStorage` bilan avtomatik sinxronlashadi (Smart Autofill uchun ideal) |
| **DOCX Export** | **`docx`** + `file-saver` | Haqiqiy, formati buzilmaydigan Microsoft Word `.docx` fayl generatsiyasi |
| **PDF Export** | **`pdfmake`** (embedded Kirill/Lotin shriftlari bilan) | Haqiqiy vektor PDF (matn belgilanadi, ATS o‘qiydi, mobilda ham to‘g‘ri yuklanadi) |
| **Ikonkalar** | **`lucide-react`** | Zamonaviy, yengil va bir xil uslubdagi ikonkalar |

### Taxminiy loyiha tuzilmasi
```text
src/
├── app/
│   ├── layout.tsx              # Global layout, Dark/Light provider, SEO metadata
│   ├── page.tsx                # Bosh sahifa (Tool Grid + Afzalliklar + FAQ)
│   ├── obyektivka/page.tsx     # Obyektivka muharriri
│   ├── rezyume/page.tsx        # Rezyume (CV) muharriri
│   ├── ariza/page.tsx          # Ariza muharriri
│   └── tarjimai-hol/page.tsx   # Tarjimai hol muharriri
├── components/
│   ├── layout/                 # Header, Footer, ThemeToggle, LangSwitcher
│   ├── editor/                 # SplitScreenLayout, A4PreviewWrapper, ExportToolbar
│   └── documents/              # Har bir hujjatning Form va A4 Preview komponentlari
├── lib/
│   ├── translit.ts             # O‘zbek Lotin ↔ Kirill dvigateli (email/URL skip + normalizatsiya)
│   ├── imageCompress.ts        # Canvas orqali rasmni 450×600px (~40 KB) gacha avtomatik siqish
│   ├── i18n/                   # uz-Latn, uz-Cyrl, ru tarjimalar
│   ├── samples/                # Har bir hujjat uchun namuna ma’lumotlari
│   └── export/                 # DOCX (docx) va vektor PDF (pdfmake) eksport funksiyalari
└── store/
    └── useDocumentStore.ts     # Umumiy profil (Smart Autofill) + hujjat ma’lumotlari
```

---

## 8. Tanqidiy tahlil: Ehtimoliy xavflar va ularni oldini olish yechimlari

| # | Kelajakdagi xavf / muammo | Asl sababi | TZ ga kiritilgan yechim |
|---|---|---|---|
| 1 | **Mobilda / Telegram’da PDF yuklanmasligi yoki xira chiqishi** | `window.print()` Telegram in-app browserda ishlamaydi; `html2canvas` esa matnni xira rasmga aylantirib, faylni 5–10 MB qiladi | **`pdfmake`** orqali haqiqiy vektor PDF (embedded Kirill/Lotin shriftlari bilan) + Telegram WebView aniqlansa ogohlantirish |
| 2 | **Rasm yuklaganda sayt qotishi (`QuotaExceededError`)** | Telefon kamerasidan olingan 5–8 MB rasm base64’da `LocalStorage` (5 MB) limitini to‘ldirib yuboradi | Yuklash paytida **Canvas orqali avtomatik siqish** (`max 450×600px`, ~40 KB) |
| 3 | **Lotin ↔ Kirill o‘girishda email, URL va inglizcha atamalar buzilishi** | Oddiy harf almashtirish `React`, `user@gmail.com` kabilarni `Реакт`, `усер@гмаил.ком` qilib yuboradi | Email/URL/raqamlarni chetlab o‘tuvchi aqlli regex + barcha apostrof turlarini (`'`, `’`, `ʻ`) normalizatsiya + **Undo (Bekor qilish)** |
| 4 | **Obyektivka jadvallari sahifa o‘rtasidan yarmiga kesilib qolishi** | Ko‘p ish joyi yoki qarindosh kiritilganda matn 1-betga sig‘maydi | 2-bet doim `pageBreakBefore: true` bilan boshlanadi; jadval qatorlarida `cantSplit: true` va takrorlanuvchi jadval sarlavhasi |
| 5 | **Mobil ekranda A4 varaq va katta jadvallarning noqulayligi** | A4 kengligi `794px`, telefon esa `360–414px` | A4 Preview ekranga qarab `transform: scale()` bilan avtomatik moslashadi; forma ichidagi jadvallar mobilda yig‘iladigan kartochkalarga (cards) aylanadi |
| 6 | **Dark Mode’da A4 qog‘oz rangi buzilishi** | Global `dark:` klasslari A4 ichidagi matn/fonga ta’sir qilib qolishi mumkin | A4 Preview bloki qat’iy izolyatsiya qilinadi (doim oq qog‘oz + to‘q matn), Dark Mode’da faqat atrofidagi ish maydoni yumshoq to‘q rangda bo‘ladi |
| 7 | **Ma’lumot yo‘qolishi va maxfiylikdan xavotir** | Foydalanuvchi keshni tozalasa yoki boshqa qurilmaga o‘tsa, to‘ldirilgan obyektivka ketib qoladi | **"100% lokal — serverga yuborilmaydi"** kafolat belgisi + **JSON Backup/Restore** + 1 klikda tozalash tugmasi |

---

## 9. Rivojlantirish bosqichlari (Roadmap)

1. **1-bosqich — Poydevor va Dizayn tizimi:** Next.js + Tailwind + Dark/Light mode, 3 tilli i18n tizimi, `LocalStorage` Smart Autofill store, Lotin ↔ Kirill dvigateli va zamonaviy Bosh sahifa.
2. **2-bosqich — Obyektivka (flagman vosita):** To‘liq davlat standarti formasi, 2 betli jonli A4 ko‘rinish (rasm + qarindoshlar jadvali), PDF va DOCX eksport, namuna ma’lumotlari.
3. **3-bosqich — Arizalar va Tarjimai hol:** 5 ta ariza shabloni + aqlli Tarjimai hol yig‘uvchisi, jonli A4 ko‘rinish, PDF va DOCX eksport.
4. **4-bosqich — Rezyume (CV):** 3 ta shablon (Klassik, Zamonaviy, Minimalist), rang tanlash, bo‘limlarni boshqarish, PDF va DOCX eksport.
5. **5-bosqich — Sayqallash va SEO:** Mobil ko‘rinishni tekshirish, barcha sahifalar uchun SEO meta-teglar, sitemap va ishga tushirishga tayyorlash.
