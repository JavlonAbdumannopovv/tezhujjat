import type { Locale } from "@/lib/i18n/types";
import type { SharedProfile, TarjimaiHolData } from "@/types/documents";

export function getTarjimaiHolTitle(lang: Locale): string {
  return lang === "ru" ? "АВТОБИОГРАФИЯ" : lang === "uz-Cyrl" ? "ТАРЖИМАИ ҲОЛ" : "TARJIMAI HOL";
}

export function generateTarjimaiHolParagraphs(
  profile: SharedProfile,
  data: TarjimaiHolData
): string[] {
  if (data.useCustomText && data.customText.trim()) {
    return data.customText
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
  }

  const name = profile.fullName || "________________________";
  const bDate = profile.birthDate || "___.___.____";
  const bPlace = profile.birthPlace || "_______________";
  const nat = profile.nationality || (data.docLang === "ru" ? "узбек" : data.docLang === "uz-Cyrl" ? "ўзбек" : "o‘zbek");
  const addr = profile.address || "______________________";

  const paragraphs: string[] = [];

  if (data.docLang === "ru") {
    paragraphs.push(
      `Я, ${name}, родился(лась) ${bDate} года в ${bPlace}. По национальности — ${nat}.`
    );
    if (data.fatherInfo || data.motherInfo) {
      const parents = [
        data.fatherInfo ? `Отец: ${data.fatherInfo}.` : "",
        data.motherInfo ? `Мать: ${data.motherInfo}.` : "",
      ]
        .filter(Boolean)
        .join(" ");
      paragraphs.push(parents);
    }
    if (data.schoolInfo) paragraphs.push(data.schoolInfo);
    if (data.universityInfo) paragraphs.push(data.universityInfo);
    if (data.militaryInfo) paragraphs.push(data.militaryInfo);
    if (data.workSummary) paragraphs.push(data.workSummary);
    if (data.maritalStatus) paragraphs.push(`Семейное положение: ${data.maritalStatus}.`);
    paragraphs.push(`В настоящее время проживаю по адресу: ${addr}.`);
    return paragraphs;
  }

  if (data.docLang === "uz-Cyrl") {
    paragraphs.push(
      `Мен, ${name}, ${bDate} йилда ${bPlace}да туғилганман. Миллатим — ${nat}.`
    );
    if (data.fatherInfo || data.motherInfo) {
      const parents = [
        data.fatherInfo ? `Отам — ${data.fatherInfo}.` : "",
        data.motherInfo ? `Онам — ${data.motherInfo}.` : "",
      ]
        .filter(Boolean)
        .join(" ");
      paragraphs.push(parents);
    }
    if (data.schoolInfo) paragraphs.push(data.schoolInfo);
    if (data.universityInfo) paragraphs.push(data.universityInfo);
    if (data.militaryInfo) paragraphs.push(data.militaryInfo);
    if (data.workSummary) paragraphs.push(data.workSummary);
    if (data.maritalStatus) paragraphs.push(`Оилавий аҳволим: ${data.maritalStatus}.`);
    paragraphs.push(`Ҳозирги кунда ${addr} манзилида истиқомат қиламан.`);
    return paragraphs;
  }

  paragraphs.push(
    `Men, ${name}, ${bDate}-yilda ${bPlace}da tug‘ilganman. Millatim — ${nat}.`
  );
  if (data.fatherInfo || data.motherInfo) {
    const parents = [
      data.fatherInfo ? `Otam — ${data.fatherInfo}.` : "",
      data.motherInfo ? `Onam — ${data.motherInfo}.` : "",
    ]
      .filter(Boolean)
      .join(" ");
    paragraphs.push(parents);
  }
  if (data.schoolInfo) paragraphs.push(data.schoolInfo);
  if (data.universityInfo) paragraphs.push(data.universityInfo);
  if (data.militaryInfo) paragraphs.push(data.militaryInfo);
  if (data.workSummary) paragraphs.push(data.workSummary);
  if (data.maritalStatus) paragraphs.push(`Oilaviy ahvolim: ${data.maritalStatus}.`);
  paragraphs.push(`Hozirgi kunda ${addr} manzilida istiqomat qilaman.`);
  return paragraphs;
}

export function getTarjimaiHolSample(lang: Locale): {
  profile: Partial<SharedProfile>;
  tarjimaiHol: Partial<TarjimaiHolData>;
} {
  const today = new Date().toISOString().slice(0, 10);
  if (lang === "ru") {
    return {
      profile: {
        fullName: "Абдуллаев Сардор Бахтиёрович",
        birthDate: "15.04.1996",
        birthPlace: "г. Ташкент",
        nationality: "узбек",
        address: "г. Ташкент, Чиланзарский район, квартал 6, дом 12, кв. 34",
      },
      tarjimaiHol: {
        docLang: "ru",
        fatherInfo: "Абдуллаев Бахтиёр Каримович, 1968 г.р., инженер АО «Тошшахарнур»",
        motherInfo: "Абдуллаева Дилбар Рустамовна, 1971 г.р., учитель средней школы №184",
        schoolInfo: "С 2003 по 2012 год обучался в средней общеобразовательной школе №184 г. Ташкента.",
        universityInfo:
          "В 2015–2019 годах учился в Ташкентском университете информационных технологий по направлению «Программный инжиниринг».",
        militaryInfo: "В 2020 году прошёл военную службу в мобилизационном призывном резерве.",
        workSummary:
          "Трудовую деятельность начал в 2019 году программистом в ООО «TechSoft». С 2023 года работаю ведущим специалистом в ООО «Digital Solutions».",
        maritalStatus: "женат, воспитываю одного ребёнка",
        date: today,
        useCustomText: false,
      },
    };
  }
  if (lang === "uz-Cyrl") {
    return {
      profile: {
        fullName: "Абдуллаев Сардор Бахтиёрович",
        birthDate: "15.04.1996",
        birthPlace: "Тошкент шаҳри",
        nationality: "ўзбек",
        address: "Тошкент шаҳри, Чилонзор тумани, 6-мавзе, 12-уй, 34-хонадон",
      },
      tarjimaiHol: {
        docLang: "uz-Cyrl",
        fatherInfo: "Абдуллаев Бахтиёр Каримович, 1968 йилда туғилган, «Тошшаҳарнур» АЖ муҳандиси",
        motherInfo: "Абдуллаева Дилбар Рустамовна, 1971 йилда туғилган, 184-мактаб ўқитувчиси",
        schoolInfo: "2003–2012 йилларда Тошкент шаҳридаги 184-сонли умумтаълим мактабида таҳсил олдим.",
        universityInfo:
          "2015–2019 йилларда Тошкент ахборот технологиялари университетида «Дастурий инжиниринг» йўналиши бўйича олий маълумот олдим.",
        militaryInfo: "2020 йилда сафарбарлик чақирув резервида ҳарбий хизматни ўтадим.",
        workSummary:
          "Меҳнат фаолиятимни 2019 йилда «TechSoft» МЧЖда дастурчи сифатида бошладим. 2023 йилдан «Digital Solutions» МЧЖда етакчи мутахассис лавозимида ишлаб келмоқдаман.",
        maritalStatus: "оилалиман, бир нафар фарзандим бор",
        date: today,
        useCustomText: false,
      },
    };
  }
  return {
    profile: {
      fullName: "Abdullayev Sardor Baxtiyorovich",
      birthDate: "15.04.1996",
      birthPlace: "Toshkent shahri",
      nationality: "o‘zbek",
      address: "Toshkent shahri, Chilonzor tumani, 6-mavze, 12-uy, 34-xonadon",
    },
    tarjimaiHol: {
      docLang: "uz-Latn",
      fatherInfo: "Abdullayev Baxtiyor Karimovich, 1968-yilda tug‘ilgan, “Toshshaharnur” AJ muhandisi",
      motherInfo: "Abdullayeva Dilbar Rustamovna, 1971-yilda tug‘ilgan, 184-maktab o‘qituvchisi",
      schoolInfo: "2003–2012-yillarda Toshkent shahridagi 184-sonli umumta’lim maktabida tahsil oldim.",
      universityInfo:
        "2015–2019-yillarda Toshkent axborot texnologiyalari universitetida “Dasturiy injiniring” yo‘nalishi bo‘yicha oliy ma’lumot oldim.",
      militaryInfo: "2020-yilda safarbarlik chaqiruv rezervida harbiy xizmatni o‘tadim.",
      workSummary:
        "Mehnat faoliyatimni 2019-yilda “TechSoft” MChJda dasturchi sifatida boshladim. 2023-yildan buyon “Digital Solutions” MChJda yetakchi mutaxassis lavozimida ishlab kelmoqdaman.",
      maritalStatus: "oilaliman, bir nafar farzandim bor",
      date: today,
      useCustomText: false,
    },
  };
}
