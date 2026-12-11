import type { Locale, TranslationSchema } from "./types";

export const translations: Record<Locale, TranslationSchema> = {
  "uz-Latn": {
    brand: {
      name: "Tez Hujjat",
      tagline: "Rasmiy va shaxsiy hujjatlarni 2 daqiqada yarating",
      privacyBadge: "100% lokal — ma’lumotlaringiz serverga yuborilmaydi",
      privacyShort: "100% maxfiy • Brauzerda ishlaydi",
    },
    nav: {
      home: "Bosh sahifa",
      obyektivka: "Obyektivka",
      rezyume: "Rezyume (CV)",
      ariza: "Ariza",
      tarjimaiHol: "Tarjimai hol",
      lightMode: "Yorug‘ rejim",
      darkMode: "Tungi rejim",
      menu: "Menyu",
    },
    hero: {
      badge: "Ro‘yxatdan o‘tishsiz • 100% bepul • PDF & Word",
      title: "Hujjatlaringizni ",
      titleAccent: "tez va xatosiz",
      subtitle:
        "Obyektivka, zamonaviy Rezyume, Ariza va Tarjimai holni davlat standartlari asosida onlayn to‘ldiring. Bir klikda Lotin ↔ Kirillga o‘giring va PDF yoki Word formatida yuklab oling.",
      ctaPrimary: "Obyektivka yaratish",
      ctaSecondary: "Barcha hujjatlar",
    },
    tools: {
      sectionTitle: "Kerakli hujjatni tanlang",
      sectionSubtitle:
        "Bir hujjatda kiritgan ma’lumotlaringiz boshqalariga avtomatik to‘ladi (Smart Autofill)",
      startBtn: "Yaratish",
      obyektivka: {
        title: "Obyektivka (Ma’lumotnoma)",
        desc: "O‘zbekiston davlat standarti bo‘yicha 2 betli rasmiy ma’lumotnoma: 3×4 rasm, mehnat faoliyati va yaqin qarindoshlar jadvali.",
        tag: "Eng mashhur",
      },
      rezyume: {
        title: "Rezyume (CV)",
        desc: "3 ta zamonaviy shablon (Klassik/ATS, Zamonaviy, Minimalist), aksent ranglar va moslashuvchan bo‘limlar bilan.",
        tag: "3 ta shablon",
      },
      ariza: {
        title: "Arizalar generatori",
        desc: "Ishga kirish, mehnat ta’tili, o‘z hisobidan ta’til, ishdan bo‘shash va tushuntirish xati uchun tayyor rasmiy shablonlar.",
        tag: "5 ta shablon",
      },
      tarjimaiHol: {
        title: "Tarjimai hol",
        desc: "Oddiy savollarga javob bering — tizim siz uchun adabiy va rasmiy avtobiografiya matnini avtomatik yig‘ib beradi.",
        tag: "Aqlli yig‘uvchi",
      },
    },
    features: {
      sectionTitle: "Nega aynan Tez Hujjat?",
      items: [
        {
          title: "100% bepul va ro‘yxatdan o‘tishsiz",
          desc: "Hech qanday login, parol yoki yashirin to‘lovlarsiz. Kirasiz, to‘ldirasiz va darhol yuklab olasiz.",
        },
        {
          title: "To‘liq maxfiylik (brauzerda)",
          desc: "Shaxsiy ma’lumotlaringiz hech qaysi serverga ketmaydi — hamma narsa faqat o‘z qurilmangizda saqlanadi.",
        },
        {
          title: "Haqiqiy PDF va Word (DOCX)",
          desc: "Vektor sifatli PDF va Microsoft Word’da buzilmasdan tahrirlanadigan DOCX fayllarni bir bosishda oling.",
        },
        {
          title: "1-klikda Lotin ↔ Kirill",
          desc: "Email va havolalarni buzmagan holda butun hujjatni bir soniyada Lotin va Kirill alifbolari o‘rtasida o‘giring.",
        },
      ],
    },
    faq: {
      sectionTitle: "Ko‘p beriladigan savollar",
      items: [
        {
          q: "Ma’lumotlarim xavfsizmi? Serverga saqlanadimi?",
          a: "Ha, 100% xavfsiz. Tez Hujjat barcha hujjatlarni bevosita sizning brauzeringizda yaratadi. Ma’lumotlaringiz serverga yuborilmaydi va faqat qurilmangizning LocalStorage xotirasida saqlanadi.",
        },
        {
          q: "Obyektivka O‘zbekiston davlat standartiga mosmi?",
          a: "Ha, Obyektivka (Ma’lumotnoma) Times New Roman shriftida, o‘ng yuqorida 3×4 rasm, mehnat faoliyati xronologiyasi va 2-betda yaqin qarindoshlar jadvali bilan standart talablarga to‘liq mos keladi.",
        },
        {
          q: "Word (DOCX) faylni keyinroq tahrirlash mumkinmi?",
          a: "Albatta. Yuklab olingan .docx fayllar haqiqiy Microsoft Word formatida yaratiladi — ularni Word yoki Google Docs’da bemalol ochib tahrirlashingiz mumkin.",
        },
        {
          q: "Ma’lumotlarimni boshqa qurilmaga o‘tkaza olamanmi?",
          a: "Ha! Muharrir ichidagi «JSON saqlash» tugmasi orqali barcha ma’lumotlaringizni kichik fayl qilib saqlab qo‘yishingiz va istalgan boshqa qurilmada qayta yuklashingiz mumkin.",
        },
      ],
    },
    editor: {
      fillSample: "Namuna",
      translitToCyrl: "Kirillga",
      translitToLatn: "Lotinga",
      undo: "Bekor qilish",
      clearAll: "Tozalash",
      clearConfirm: "Barcha kiritilgan ma’lumotlarni tozalamoqchimisiz?",
      downloadPdf: "PDF yuklash",
      downloadDocx: "Word (DOCX)",
      print: "Chop etish",
      backupJson: "JSON saqlash",
      restoreJson: "JSON yuklash",
      docLang: "Hujjat tili",
      tabEdit: "Tahrirlash",
      tabPreview: "Ko‘rish (A4)",
      zoomIn: "Kattalashtirish",
      zoomOut: "Kichiklashtirish",
      zoomFit: "Moslash",
      savedLocally: "Brauzerda saqlandi",
      telegramNotice:
        "Telegram ichki brauzerida fayl yuklanmasa, yuqori o‘ng burchakdan «Brauzerda ochish» (Chrome/Safari) ni tanlang.",
      exporting: "Yuklanmoqda...",
      uploadPhoto: "3×4 rasm yuklash",
      removePhoto: "Rasmni o‘chirish",
      photoHint: "JPG, PNG yoki WebP. Avtomatik 3×4 o‘lchamga moslanadi.",
      addItem: "Qo‘shish",
      remove: "O‘chirish",
      jsonRestored: "Ma’lumotlar muvaffaqiyatli tiklandi!",
      jsonError: "Noto‘g‘ri JSON fayl formati.",
    },
    footer: {
      desc: "Obyektivka, Rezyume, Ariza va Tarjimai holni tez, bepul va maxfiy yaratish platformasi.",
      documents: "Hujjatlar",
      privacyTitle: "Maxfiylik kafolati",
      privacyText:
        "Tez Hujjat sizning shaxsiy ma’lumotlaringizni yig‘maydi va serverga uzatmaydi. Barcha hisob-kitoblar 100% brauzeringizda bajariladi.",
      copyright: "Tez Hujjat. Barcha huquqlar himoyalangan.",
    },
  },
  "uz-Cyrl": {
    brand: {
      name: "Тез Ҳужжат",
      tagline: "Расмий ва шахсий ҳужжатларни 2 дақиқада яратинг",
      privacyBadge: "100% локал — маълумотларингиз серверга юборилмайди",
      privacyShort: "100% махфий • Браузерда ишлайди",
    },
    nav: {
      home: "Бош саҳифа",
      obyektivka: "Объективка",
      rezyume: "Резюме (CV)",
      ariza: "Ариза",
      tarjimaiHol: "Таржимаи ҳол",
      lightMode: "Ёруғ режим",
      darkMode: "Тунги режим",
      menu: "Меню",
    },
    hero: {
      badge: "Рўйхатдан ўтишсиз • 100% бепул • PDF & Word",
      title: "Ҳужжатларингизни ",
      titleAccent: "тез ва хатосиз",
      subtitle:
        "Объективка, замонавий Резюме, Ариза ва Таржимаи ҳолни давлат стандартлари асосида онлайн тўлдиринг. Бир кликда Лотин ↔ Кириллга ўгиринг ва PDF ёки Word форматида юклаб олинг.",
      ctaPrimary: "Объективка яратиш",
      ctaSecondary: "Барча ҳужжатлар",
    },
    tools: {
      sectionTitle: "Керакли ҳужжатни танланг",
      sectionSubtitle:
        "Бир ҳужжатда киритган маълумотларингиз бошқаларига автоматик тўлади (Smart Autofill)",
      startBtn: "Яратиш",
      obyektivka: {
        title: "Объективка (Маълумотнома)",
        desc: "Ўзбекистон давлат стандарти бўйича 2 бетли расмий маълумотнома: 3×4 расм, меҳнат фаолияти ва яқин қариндошлар жадвали.",
        tag: "Энг машҳур",
      },
      rezyume: {
        title: "Резюме (CV)",
        desc: "3 та замонавий шаблон (Классик/ATS, Замонавий, Минималист), аксент ранглар ва мослашувчан бўлимлар билан.",
        tag: "3 та шаблон",
      },
      ariza: {
        title: "Аризалар генератори",
        desc: "Ишга кириш, меҳнат таътили, ўз ҳисобидан таътил, ишдан бўшаш ва тушунтириш хати учун тайёр расмий шаблонлар.",
        tag: "5 та шаблон",
      },
      tarjimaiHol: {
        title: "Таржимаи ҳол",
        desc: "Оддий саволларга жавоб беринг — тизим сиз учун адабий ва расмий автобиография матнини автоматик йиғиб беради.",
        tag: "Ақлли йиғувчи",
      },
    },
    features: {
      sectionTitle: "Нега айнан Тез Ҳужжат?",
      items: [
        {
          title: "100% бепул ва рўйхатдан ўтишсиз",
          desc: "Ҳеч қандай логин, парол ёки яширин тўловларсиз. Кирасиз, тўлдирасиз ва дарҳол юклаб оласиз.",
        },
        {
          title: "Тўлиқ махфийлик (браузерда)",
          desc: "Шахсий маълумотларингиз ҳеч қайси серверга кетмайди — ҳамма нарса фақат ўз қурилмангизда сақланади.",
        },
        {
          title: "Ҳақиқий PDF ва Word (DOCX)",
          desc: "Вектор сифатли PDF ва Microsoft Word’да бузилмасдан таҳрирланадиган DOCX файлларни бир босишда олинг.",
        },
        {
          title: "1-кликда Лотин ↔ Кирилл",
          desc: "Email ва ҳаволаларни бузмаган ҳолда бутун ҳужжатни бир сонияда Лотин ва Кирилл алифболари ўртасида ўгиринг.",
        },
      ],
    },
    faq: {
      sectionTitle: "Кўп бериладиган саволлар",
      items: [
        {
          q: "Маълумотларим хавфсизми? Серверга сақланадими?",
          a: "Ҳа, 100% хавфсиз. Тез Ҳужжат барча ҳужжатларни бевосита сизнинг браузерингизда яратади. Маълумотларингиз серверга юборилмайди.",
        },
        {
          q: "Объективка Ўзбекистон давлат стандартига мосми?",
          a: "Ҳа, Объективка (Маълумотнома) Times New Roman шрифтида, ўнг юқорида 3×4 расм, меҳнат фаолияти ва 2-бетда яқин қариндошлар жадвали билан стандарт талабларга тўлиқ мос келади.",
        },
        {
          q: "Word (DOCX) файлни кейинроқ таҳрирлаш мумкинми?",
          a: "Албатта. Юклаб олинган .docx файллар ҳақиқий Microsoft Word форматида яратилади — уларни Word ёки Google Docs’да бемалол очиб таҳрирлашингиз мумкин.",
        },
        {
          q: "Маълумотларимни бошқа қурилмага ўтказа оламанми?",
          a: "Ҳа! Муҳаррир ичидаги «JSON сақлаш» тугмаси орқали барча маълумотларингизни сақлаб қўйишингиз ва бошқа қурилмада қайта юклашингиз мумкин.",
        },
      ],
    },
    editor: {
      fillSample: "Намуна",
      translitToCyrl: "Кириллга",
      translitToLatn: "Лотинга",
      undo: "Бекор қилиш",
      clearAll: "Тозалаш",
      clearConfirm: "Барча киритилган маълумотларни тозаламоқчимисиз?",
      downloadPdf: "PDF юклаш",
      downloadDocx: "Word (DOCX)",
      print: "Чоп этиш",
      backupJson: "JSON сақлаш",
      restoreJson: "JSON юклаш",
      docLang: "Ҳужжат тили",
      tabEdit: "Таҳрирлаш",
      tabPreview: "Кўриш (A4)",
      zoomIn: "Катталаштириш",
      zoomOut: "Кичиклаштириш",
      zoomFit: "Мослаш",
      savedLocally: "Браузерда сақланди",
      telegramNotice:
        "Telegram ички браузерида файл юкланмаса, юқори ўнг бурчакдан «Браузерда очиш» (Chrome/Safari) ни танланг.",
      exporting: "Юкланмоқда...",
      uploadPhoto: "3×4 расм юклаш",
      removePhoto: "Расмни ўчириш",
      photoHint: "JPG, PNG ёки WebP. Автоматик 3×4 ўлчамга мосланади.",
      addItem: "Қўшиш",
      remove: "Ўчириш",
      jsonRestored: "Маълумотлар муваффақиятли тикланди!",
      jsonError: "Нотўғри JSON файл формати.",
    },
    footer: {
      desc: "Объективка, Резюме, Ариза ва Таржимаи ҳолни тез, бепул ва махфий яратиш платформаси.",
      documents: "Ҳужжатлар",
      privacyTitle: "Махфийлик кафолати",
      privacyText:
        "Тез Ҳужжат сизнинг шахсий маълумотларингизни йиғмайди ва серверга узатмайди. Барча ҳисоб-китоблар 100% браузерингизда бажарилади.",
      copyright: "Тез Ҳужжат. Барча ҳуқуқлар ҳимояланган.",
    },
  },
  ru: {
    brand: {
      name: "Tez Hujjat",
      tagline: "Создавайте официальные и личные документы за 2 минуты",
      privacyBadge: "100% локально — ваши данные не отправляются на сервер",
      privacyShort: "100% приватно • Работает в браузере",
    },
    nav: {
      home: "Главная",
      obyektivka: "Объективка",
      rezyume: "Резюме (CV)",
      ariza: "Заявление",
      tarjimaiHol: "Автобиография",
      lightMode: "Светлая тема",
      darkMode: "Тёмная тема",
      menu: "Меню",
    },
    hero: {
      badge: "Без регистрации • 100% бесплатно • PDF & Word",
      title: "Создавайте документы ",
      titleAccent: "быстро и без ошибок",
      subtitle:
        "Заполняйте Объективку (Справку), современное Резюме, Заявления и Автобиографию по стандартам Узбекистана. Конвертируйте Латиницу ↔ Кириллицу в 1 клик и скачивайте PDF или Word.",
      ctaPrimary: "Создать Объективку",
      ctaSecondary: "Все документы",
    },
    tools: {
      sectionTitle: "Выберите нужный документ",
      sectionSubtitle:
        "Данные, введённые в одном документе, автоматически заполняются в остальных (Smart Autofill)",
      startBtn: "Создать",
      obyektivka: {
        title: "Объективка (Справка)",
        desc: "Официальная 2-страничная справка по госстандарту Узбекистана: фото 3×4, трудовая деятельность и таблица родственников.",
        tag: "Популярное",
      },
      rezyume: {
        title: "Резюме (CV)",
        desc: "3 современных шаблона (Классический/ATS, Современный, Минималист), выбор акцентного цвета и гибкие разделы.",
        tag: "3 шаблона",
      },
      ariza: {
        title: "Генератор заявлений",
        desc: "Готовые официальные шаблоны: приём на работу, трудовой отпуск, отпуск за свой счёт, увольнение и объяснительная.",
        tag: "5 шаблонов",
      },
      tarjimaiHol: {
        title: "Автобиография",
        desc: "Ответьте на простые вопросы — система автоматически соберёт грамотный официальный текст автобиографии.",
        tag: "Умный сборщик",
      },
    },
    features: {
      sectionTitle: "Почему именно Tez Hujjat?",
      items: [
        {
          title: "100% бесплатно и без регистрации",
          desc: "Никаких логинов, паролей и скрытых платежей. Открываете, заполняете и сразу скачиваете.",
        },
        {
          title: "Полная приватность (в браузере)",
          desc: "Ваши личные данные не покидают устройство — всё обрабатывается и хранится только локально.",
        },
        {
          title: "Настоящие PDF и Word (DOCX)",
          desc: "Векторные PDF и полноценные файлы DOCX, которые легко редактировать в Microsoft Word.",
        },
        {
          title: "Латиница ↔ Кириллица в 1 клик",
          desc: "Мгновенная транслитерация всего документа без повреждения email, ссылок и номеров.",
        },
      ],
    },
    faq: {
      sectionTitle: "Часто задаваемые вопросы",
      items: [
        {
          q: "Безопасны ли мои данные? Они сохраняются на сервере?",
          a: "Да, на 100% безопасны. Tez Hujjat формирует документы прямо в вашем браузере. Данные никуда не отправляются и хранятся только в LocalStorage вашего устройства.",
        },
        {
          q: "Соответствует ли Объективка стандарту Узбекистана?",
          a: "Да, Объективка оформлена шрифтом Times New Roman, с фото 3×4 в правом верхнем углу, хронологией работы и таблицей близких родственников на 2-й странице.",
        },
        {
          q: "Можно ли редактировать скачанный Word (DOCX)?",
          a: "Конечно. Скачанные файлы .docx создаются в нативном формате Microsoft Word и отлично открываются в Word и Google Docs.",
        },
        {
          q: "Можно ли перенести данные на другое устройство?",
          a: "Да! Нажмите «Сохранить JSON» в редакторе, чтобы скачать резервную копию данных, и загрузите её на любом другом устройстве.",
        },
      ],
    },
    editor: {
      fillSample: "Образец",
      translitToCyrl: "В Кириллицу",
      translitToLatn: "В Латиницу",
      undo: "Отменить",
      clearAll: "Очистить",
      clearConfirm: "Вы уверены, что хотите очистить все введённые данные?",
      downloadPdf: "Скачать PDF",
      downloadDocx: "Word (DOCX)",
      print: "Печать",
      backupJson: "Сохранить JSON",
      restoreJson: "Загрузить JSON",
      docLang: "Язык документа",
      tabEdit: "Редактор",
      tabPreview: "Просмотр (A4)",
      zoomIn: "Увеличить",
      zoomOut: "Уменьшить",
      zoomFit: "По ширине",
      savedLocally: "Сохранено локально",
      telegramNotice:
        "Если файл не скачивается во встроенном браузере Telegram, нажмите «Открыть в браузере» (Chrome/Safari) в правом верхнем углу.",
      exporting: "Создание...",
      uploadPhoto: "Загрузить фото 3×4",
      removePhoto: "Удалить фото",
      photoHint: "JPG, PNG или WebP. Автоматически подгоняется под 3×4.",
      addItem: "Добавить",
      remove: "Удалить",
      jsonRestored: "Данные успешно восстановлены!",
      jsonError: "Неверный формат JSON файла.",
    },
    footer: {
      desc: "Платформа для быстрого, бесплатного и приватного создания Объективки, Резюме, Заявлений и Автобиографии.",
      documents: "Документы",
      privacyTitle: "Гарантия приватности",
      privacyText:
        "Tez Hujjat не собирает и не передаёт ваши персональные данные на сервер. Вся обработка происходит 100% в браузере.",
      copyright: "Tez Hujjat. Все права защищены.",
    },
  },
};
