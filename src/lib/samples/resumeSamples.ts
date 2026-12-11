import type { Locale } from "@/lib/i18n/types";
import type { ResumeData, SharedProfile } from "@/types/documents";

export const RESUME_ACCENT_COLORS = [
  { name: "Indigo", hex: "#4f46e5" },
  { name: "Emerald", hex: "#059669" },
  { name: "Sky", hex: "#0284c7" },
  { name: "Violet", hex: "#7c3aed" },
  { name: "Rose", hex: "#e11d48" },
  { name: "Slate", hex: "#1e293b" },
];

export interface ResumeLabels {
  summary: string;
  experience: string;
  education: string;
  skills: string;
  languages: string;
  certifications: string;
  contacts: string;
}

export const RESUME_LABELS: Record<Locale, ResumeLabels> = {
  "uz-Latn": {
    summary: "O‘ZIM HAQIMDA",
    experience: "ISH TAJRIBASI",
    education: "TA’LIM",
    skills: "KO‘NIKMALAR",
    languages: "TILLAR",
    certifications: "SERTIFIKATLAR VA LOYIHALAR",
    contacts: "ALOQA",
  },
  "uz-Cyrl": {
    summary: "ЎЗИМ ҲАҚИМДА",
    experience: "ИШ ТАЖРИБАСИ",
    education: "ТАЪЛИМ",
    skills: "КЎНИКМАЛАР",
    languages: "ТИЛЛАР",
    certifications: "СЕРТИФИКАТЛАР ВА ЛОЙИҲАЛАР",
    contacts: "АЛОҚА",
  },
  ru: {
    summary: "О СЕБЕ",
    experience: "ОПЫТ РАБОТЫ",
    education: "ОБРАЗОВАНИЕ",
    skills: "НАВЫКИ",
    languages: "ЯЗЫКИ",
    certifications: "СЕРТИФИКАТЫ И ПРОЕКТЫ",
    contacts: "КОНТАКТЫ",
  },
};

export function getResumeSample(lang: Locale): {
  profile: Partial<SharedProfile>;
  resume: Partial<ResumeData>;
} {
  if (lang === "ru") {
    return {
      profile: {
        fullName: "Абдуллаев Сардор Бахтиёрович",
        phone: "+998 90 123 45 67",
        email: "sardor.dev@example.uz",
        address: "г. Ташкент, Узбекистан",
      },
      resume: {
        docLang: "ru",
        jobTitle: "Senior Frontend / Full-Stack разработчик",
        summary:
          "Опытный веб-разработчик с 5+ годами практики в создании высоконагруженных SaaS-приложений на Next.js, TypeScript и React. Уделяю особое внимание производительности, чистому коду и UX.",
        website: "https://sardor.dev",
        telegram: "@sardor_dev",
        skills: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "PostgreSQL", "Playwright"],
        experiences: [
          {
            id: "exp-1",
            company: "ООО «Digital Solutions»",
            role: "Ведущий Frontend разработчик",
            period: "2023 — н.в.",
            description:
              "Руководил разработкой клиентского портала, ускорил загрузку страниц на 45% и внедрил автоматическое E2E-тестирование.",
          },
          {
            id: "exp-2",
            company: "ООО «TechSoft»",
            role: "Frontend разработчик",
            period: "2019 — 2022",
            description:
              "Создавал CRM-модули и дизайн-систему для корпоративных клиентов на React и TypeScript.",
          },
        ],
        educations: [
          {
            id: "edu-1",
            institution: "Ташкентский университет информационных технологий",
            degree: "Бакалавр — Программный инжиниринг",
            period: "2015 — 2019",
          },
        ],
        languages: [
          { id: "lng-1", name: "Узбекский", level: "Родной" },
          { id: "lng-2", name: "Русский", level: "Свободно (C1)" },
          { id: "lng-3", name: "Английский", level: "Upper-Intermediate (B2)" },
        ],
        certifications: [
          "Meta Front-End Developer Professional Certificate (2023)",
          "AWS Cloud Practitioner (2024)",
        ],
      },
    };
  }

  if (lang === "uz-Cyrl") {
    return {
      profile: {
        fullName: "Абдуллаев Сардор Бахтиёрович",
        phone: "+998 90 123 45 67",
        email: "sardor.dev@example.uz",
        address: "Тошкент шаҳри, Ўзбекистон",
      },
      resume: {
        docLang: "uz-Cyrl",
        jobTitle: "Senior Frontend / Full-Stack дастурчи",
        summary:
          "Next.js, TypeScript ва React асосида замонавий SaaS веб-иловалар яратишда 5+ йиллик тажрибага эга мутахассис. Тезлик, тоза архитектура ва қулай UX га алоҳида эътибор қаратаман.",
        website: "https://sardor.dev",
        telegram: "@sardor_dev",
        skills: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "PostgreSQL", "Playwright"],
        experiences: [
          {
            id: "exp-1",
            company: "«Digital Solutions» МЧЖ",
            role: "Етакчи Frontend дастурчи",
            period: "2023 — ҳ.в.",
            description:
              "Мижозлар порталини ишлаб чиқишга раҳбарлик қилдим, саҳифа юкланиш тезлигини 45% га оширдим ва автомат E2E тестларни жорий қилдим.",
          },
          {
            id: "exp-2",
            company: "«TechSoft» МЧЖ",
            role: "Frontend дастурчи",
            period: "2019 — 2022",
            description:
              "Корпоратив мижозлар учун CRM модуллари ва дизайн-тизимни React ва TypeScript’да яратдим.",
          },
        ],
        educations: [
          {
            id: "edu-1",
            institution: "Тошкент ахборот технологиялари университети",
            degree: "Бакалавр — Дастурий инжиниринг",
            period: "2015 — 2019",
          },
        ],
        languages: [
          { id: "lng-1", name: "Ўзбек тили", level: "Она тили" },
          { id: "lng-2", name: "Рус тили", level: "Эркин (C1)" },
          { id: "lng-3", name: "Инглиз тили", level: "Upper-Intermediate (B2)" },
        ],
        certifications: [
          "Meta Front-End Developer Professional Certificate (2023)",
          "AWS Cloud Practitioner (2024)",
        ],
      },
    };
  }

  return {
    profile: {
      fullName: "Abdullayev Sardor Baxtiyorovich",
      phone: "+998 90 123 45 67",
      email: "sardor.dev@example.uz",
      address: "Toshkent shahri, O‘zbekiston",
    },
    resume: {
      docLang: "uz-Latn",
      jobTitle: "Senior Frontend / Full-Stack Dasturchi",
      summary:
        "Next.js, TypeScript va React asosida zamonaviy SaaS veb-ilovalar yaratishda 5+ yillik tajribaga ega mutaxassis. Tezlik, toza arxitektura va qulay UX ga alohida e’tibor qarataman.",
      website: "https://sardor.dev",
      telegram: "@sardor_dev",
      skills: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "PostgreSQL", "Playwright"],
      experiences: [
        {
          id: "exp-1",
          company: "“Digital Solutions” MChJ",
          role: "Yetakchi Frontend Dasturchi",
          period: "2023 — h.v.",
          description:
            "Mijozlar portalini ishlab chiqishga rahbarlik qildim, sahifa yuklanish tezligini 45% ga oshirdim va avtomat E2E testlarni joriy qildim.",
        },
        {
          id: "exp-2",
          company: "“TechSoft” MChJ",
          role: "Frontend Dasturchi",
          period: "2019 — 2022",
          description:
            "Korporativ mijozlar uchun CRM modullari va dizayn-tizimni React va TypeScript’da yaratdim.",
        },
      ],
      educations: [
        {
          id: "edu-1",
          institution: "Toshkent axborot texnologiyalari universiteti",
          degree: "Bakalavr — Dasturiy injiniring",
          period: "2015 — 2019",
        },
      ],
      languages: [
        { id: "lng-1", name: "O‘zbek tili", level: "Ona tili" },
        { id: "lng-2", name: "Rus tili", level: "Erkin (C1)" },
        { id: "lng-3", name: "Ingliz tili", level: "Upper-Intermediate (B2)" },
      ],
      certifications: [
        "Meta Front-End Developer Professional Certificate (2023)",
        "AWS Cloud Practitioner (2024)",
      ],
    },
  };
}
