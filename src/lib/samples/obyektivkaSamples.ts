import type { Locale } from "@/lib/i18n/types";
import type { ObyektivkaData, SharedProfile } from "@/types/documents";

export interface ObyektivkaLabels {
  docTitle: string;
  birthDate: string;
  birthPlace: string;
  nationality: string;
  party: string;
  education: string;
  graduated: string;
  specialty: string;
  academicDegree: string;
  academicTitle: string;
  languages: string;
  awards: string;
  deputy: string;
  workHistoryTitle: string;
  relativesTitlePrefix: string;
  relativesTitleSuffix: string;
  colRelation: string;
  colFullName: string;
  colBirth: string;
  colWork: string;
  colAddress: string;
  photoPlaceholder: string;
  emptyDash: string;
}

export const OBYEKTIVKA_LABELS: Record<Locale, ObyektivkaLabels> = {
  "uz-Latn": {
    docTitle: "MA’LUMOTNOMA",
    birthDate: "Tug‘ilgan yili:",
    birthPlace: "Tug‘ilgan joyi:",
    nationality: "Millati:",
    party: "Partiyaviyligi:",
    education: "Ma’lumoti:",
    graduated: "Tamomlagan:",
    specialty: "Ma’lumoti bo‘yicha mutaxassisligi:",
    academicDegree: "Ilmiy darajasi:",
    academicTitle: "Ilmiy unvoni:",
    languages: "Qaysi chet tillarini biladi:",
    awards: "Davlat mukofotlari bilan taqdirlanganmi (qanaqa):",
    deputy: "Xalq deputatlari, respublika, viloyat, shahar va tuman Kengashi deputatimi yoki boshqa saylanadigan organlarning a’zosimi (to‘liq ko‘rsatilishi lozim):",
    workHistoryTitle: "MEHNAT FAOLIYATI",
    relativesTitlePrefix: "",
    relativesTitleSuffix: "ning yaqin qarindoshlari haqida MA’LUMOT",
    colRelation: "Qarindoshligi",
    colFullName: "Familiyasi, ismi va otasining ismi",
    colBirth: "Tug‘ilgan yili va joyi",
    colWork: "Ish joyi va lavozimi",
    colAddress: "Turar joyi",
    photoPlaceholder: "Rasm 3×4",
    emptyDash: "yo‘q",
  },
  "uz-Cyrl": {
    docTitle: "МАЪЛУМОТНОМА",
    birthDate: "Туғилган йили:",
    birthPlace: "Туғилган жойи:",
    nationality: "Миллати:",
    party: "Партиявийлиги:",
    education: "Маълумоти:",
    graduated: "Тамомлаган:",
    specialty: "Маълумоти бўйича мутахассислиги:",
    academicDegree: "Илмий даражаси:",
    academicTitle: "Илмий унвони:",
    languages: "Қайси чет тилларини билади:",
    awards: "Давлат мукофотлари билан тақдирланганми (қанақа):",
    deputy: "Халқ депутатлари, республика, вилоят, шаҳар ва туман Кенгаши депутатими ёки бошқа сайланадиган органларнинг аъзосими (тўлиқ кўрсатилиши лозим):",
    workHistoryTitle: "МЕҲНАТ ФАОЛИЯТИ",
    relativesTitlePrefix: "",
    relativesTitleSuffix: "нинг яқин қариндошлари ҳақида МАЪЛУМОТ",
    colRelation: "Қариндошлиги",
    colFullName: "Фамилияси, исми ва отасининг исми",
    colBirth: "Туғилган йили ва жойи",
    colWork: "Иш жойи ва лавозими",
    colAddress: "Турар жойи",
    photoPlaceholder: "Расм 3×4",
    emptyDash: "йўқ",
  },
  ru: {
    docTitle: "СПРАВКА",
    birthDate: "Год рождения:",
    birthPlace: "Место рождения:",
    nationality: "Национальность:",
    party: "Партийность:",
    education: "Образование:",
    graduated: "Окончил(а):",
    specialty: "Специальность по образованию:",
    academicDegree: "Учёная степень:",
    academicTitle: "Учёное звание:",
    languages: "Какими иностранными языками владеет:",
    awards: "Имеет ли государственные награды (какие):",
    deputy: "Является ли депутатом народных депутатов, республиканского, областного, городского и районного Кенгаша или членом других выборных органов:",
    workHistoryTitle: "ТРУДОВАЯ ДЕЯТЕЛЬНОСТЬ",
    relativesTitlePrefix: "СВЕДЕНИЯ о близких родственниках ",
    relativesTitleSuffix: "",
    colRelation: "Степень родства",
    colFullName: "Фамилия, имя и отчество",
    colBirth: "Год и место рождения",
    colWork: "Место работы и должность",
    colAddress: "Место жительства",
    photoPlaceholder: "Фото 3×4",
    emptyDash: "нет",
  },
};

export function getObyektivkaSample(lang: Locale): {
  profile: Partial<SharedProfile>;
  obyektivka: ObyektivkaData;
} {
  if (lang === "ru") {
    return {
      profile: {
        fullName: "Абдуллаев Сардор Бахтиёрович",
        birthDate: "15.04.1996",
        birthPlace: "г. Ташкент",
        nationality: "узбек",
        currentJob: "Ведущий специалист по информационным технологиям ООО «Digital Solutions»",
        address: "г. Ташкент, Чиланзарский район, квартал 6, дом 12, кв. 34",
        phone: "+998 90 123 45 67",
        email: "sardor.abdullayev@example.uz",
      },
      obyektivka: {
        docLang: "ru",
        currentPositionSince: "с 10 января 2023 года:",
        partyMembership: "беспартийный",
        educationLevel: "высшее",
        graduatedFrom: "2019 г. Ташкентский университет информационных технологий (очно)",
        specialty: "программный инжиниринг",
        academicDegree: "нет",
        academicTitle: "нет",
        foreignLanguages: "русский, английский (B2)",
        stateAwards: "нет",
        deputyStatus: "нет",
        workHistory: [
          {
            id: "w-1",
            period: "2015-2019 гг.",
            position: "Студент Ташкентского университета информационных технологий",
          },
          {
            id: "w-2",
            period: "2019-2022 гг.",
            position: "Программист отдела разработки ООО «TechSoft»",
          },
          {
            id: "w-3",
            period: "2023 г. - н.в.",
            position: "Ведущий специалист по информационным технологиям ООО «Digital Solutions»",
          },
        ],
        relatives: [
          {
            id: "r-1",
            relation: "Отец",
            fullName: "Абдуллаев Бахтиёр Каримович",
            birthInfo: "1968 г., г. Ташкент",
            workplace: "Инженер АО «Тошшахарнур»",
            address: "г. Ташкент, Чиланзарский р-н, кв. 6, д. 12, кв. 34",
          },
          {
            id: "r-2",
            relation: "Мать",
            fullName: "Абдуллаева Дилбар Рустамовна",
            birthInfo: "1971 г., Ташкентская область",
            workplace: "Учитель средней школы №184",
            address: "г. Ташкент, Чиланзарский р-н, кв. 6, д. 12, кв. 34",
          },
        ],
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
        currentJob: "«Digital Solutions» МЧЖ ахборот технологиялари бўйича етакчи мутахассиси",
        address: "Тошкент шаҳри, Чилонзор тумани, 6-мавзе, 12-уй, 34-хонадон",
        phone: "+998 90 123 45 67",
        email: "sardor.abdullayev@example.uz",
      },
      obyektivka: {
        docLang: "uz-Cyrl",
        currentPositionSince: "2023 йил 10 январдан:",
        partyMembership: "йўқ",
        educationLevel: "олий",
        graduatedFrom: "2019 й. Тошкент ахборот технологиялари университети (кундузги)",
        specialty: "дастурий инжиниринг",
        academicDegree: "йўқ",
        academicTitle: "йўқ",
        foreignLanguages: "рус, инглиз (B2) тиллари",
        stateAwards: "йўқ",
        deputyStatus: "йўқ",
        workHistory: [
          {
            id: "w-1",
            period: "2015-2019 йй.",
            position: "Тошкент ахборот технологиялари университети талабаси",
          },
          {
            id: "w-2",
            period: "2019-2022 йй.",
            position: "«TechSoft» МЧЖ дастурлаш бўлими муҳандис-дастурчиси",
          },
          {
            id: "w-3",
            period: "2023 й. - ҳ.в.",
            position: "«Digital Solutions» МЧЖ ахборот технологиялари бўйича етакчи мутахассиси",
          },
        ],
        relatives: [
          {
            id: "r-1",
            relation: "Отаси",
            fullName: "Абдуллаев Бахтиёр Каримович",
            birthInfo: "1968 йил, Тошкент шаҳри",
            workplace: "«Тошшаҳарнур» АЖ муҳандиси",
            address: "Тошкент шаҳри, Чилонзор тумани, 6-мавзе, 12-уй, 34-хонадон",
          },
          {
            id: "r-2",
            relation: "Онаси",
            fullName: "Абдуллаева Дилбар Рустамовна",
            birthInfo: "1971 йил, Тошкент вилояти",
            workplace: "184-сонли умумтаълим мактаби ўқитувчиси",
            address: "Тошкент шаҳри, Чилонзор тумани, 6-мавзе, 12-уй, 34-хонадон",
          },
        ],
      },
    };
  }

  return {
    profile: {
      fullName: "Abdullayev Sardor Baxtiyorovich",
      birthDate: "15.04.1996",
      birthPlace: "Toshkent shahri",
      nationality: "o‘zbek",
      currentJob: "“Digital Solutions” MChJ axborot texnologiyalari bo‘yicha yetakchi mutaxassisi",
      address: "Toshkent shahri, Chilonzor tumani, 6-mavze, 12-uy, 34-xonadon",
      phone: "+998 90 123 45 67",
      email: "sardor.abdullayev@example.uz",
    },
    obyektivka: {
      docLang: "uz-Latn",
      currentPositionSince: "2023-yil 10-yanvardan:",
      partyMembership: "yo‘q",
      educationLevel: "oliy",
      graduatedFrom: "2019-y. Toshkent axborot texnologiyalari universiteti (kunduzgi)",
      specialty: "dasturiy injiniring",
      academicDegree: "yo‘q",
      academicTitle: "yo‘q",
      foreignLanguages: "rus, ingliz (B2) tillari",
      stateAwards: "yo‘q",
      deputyStatus: "yo‘q",
      workHistory: [
        {
          id: "w-1",
          period: "2015-2019 yy.",
          position: "Toshkent axborot texnologiyalari universiteti talabasi",
        },
        {
          id: "w-2",
          period: "2019-2022 yy.",
          position: "“TechSoft” MChJ dasturlash bo‘limi muhandis-dasturchisi",
        },
        {
          id: "w-3",
          period: "2023-y. - h.v.",
          position: "“Digital Solutions” MChJ axborot texnologiyalari bo‘yicha yetakchi mutaxassisi",
        },
      ],
      relatives: [
        {
          id: "r-1",
          relation: "Otasi",
          fullName: "Abdullayev Baxtiyor Karimovich",
          birthInfo: "1968-yil, Toshkent shahri",
          workplace: "“Toshshaharnur” AJ muhandisi",
          address: "Toshkent shahri, Chilonzor tumani, 6-mavze, 12-uy, 34-xonadon",
        },
        {
          id: "r-2",
          relation: "Onasi",
          fullName: "Abdullayeva Dilbar Rustamovna",
          birthInfo: "1971-yil, Toshkent viloyati",
          workplace: "184-sonli umumta’lim maktabi o‘qituvchisi",
          address: "Toshkent shahri, Chilonzor tumani, 6-mavze, 12-uy, 34-xonadon",
        },
      ],
    },
  };
}
