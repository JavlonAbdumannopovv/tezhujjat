import type { Locale } from "@/lib/i18n/types";
import type { ArizaData, ArizaType, SharedProfile } from "@/types/documents";

export const ARIZA_TYPES: {
  id: ArizaType;
  label: Record<Locale, string>;
}[] = [
  {
    id: "hiring",
    label: {
      "uz-Latn": "Ishga qabul qilish",
      "uz-Cyrl": "Ишга қабул қилиш",
      ru: "Приём на работу",
    },
  },
  {
    id: "annual_leave",
    label: {
      "uz-Latn": "Mehnat ta’tili (otpuska)",
      "uz-Cyrl": "Меҳнат таътили (отпуска)",
      ru: "Трудовой отпуск",
    },
  },
  {
    id: "unpaid_leave",
    label: {
      "uz-Latn": "O‘z hisobidan ta’til",
      "uz-Cyrl": "Ўз ҳисобидан таътил",
      ru: "Отпуск за свой счёт",
    },
  },
  {
    id: "resignation",
    label: {
      "uz-Latn": "Ishdan bo‘shash",
      "uz-Cyrl": "Ишдан бўшаш",
      ru: "Увольнение по собственному",
    },
  },
  {
    id: "explanatory",
    label: {
      "uz-Latn": "Tushuntirish xati",
      "uz-Cyrl": "Тушунтириш хати",
      ru: "Объяснительная записка",
    },
  },
];

export function getArizaTitle(type: ArizaType, lang: Locale): string {
  if (type === "explanatory") {
    return lang === "ru"
      ? "ОБЪЯСНИТЕЛЬНАЯ ЗАПИСКА"
      : lang === "uz-Cyrl"
        ? "ТУШУНТИРИШ ХАТИ"
        : "TUSHUNTIRISH XATI";
  }
  return lang === "ru" ? "ЗАЯВЛЕНИЕ" : lang === "uz-Cyrl" ? "АРИЗА" : "ARIZA";
}

export function generateArizaBody(profile: SharedProfile, data: ArizaData): string {
  if (data.useCustomBody && data.customBody.trim()) {
    return data.customBody.trim();
  }

  const pos = data.targetPosition || profile.currentJob || "...";
  const start = data.startDate || "___.___.202_";
  const end = data.endDate || "___.___.202_";
  const reason = data.reason || (data.docLang === "ru" ? "семейным обстоятельствам" : data.docLang === "uz-Cyrl" ? "оилавий шароит сабабли" : "oilaviy sharoit sababli");

  if (data.docLang === "ru") {
    switch (data.arizaType) {
      case "hiring":
        return `Прошу Вас принять меня на работу на должность «${pos}» с ${start} года. С правилами внутреннего трудового распорядка и должностными обязанностями ознакомлен(а).`;
      case "annual_leave":
        return `Прошу Вас предоставить мне очередной ежегодный оплачиваемый трудовой отпуск с ${start} по ${end}.`;
      case "unpaid_leave":
        return `Прошу Вас предоставить мне отпуск без сохранения заработной платы с ${start} по ${end} в связи с ${reason}.`;
      case "resignation":
        return `Прошу Вас уволить меня с занимаемой должности по собственному желанию с ${start} года.`;
      case "explanatory":
        return `Настоящим довожу до Вашего сведения, что ${start} я допустил(а) нарушение трудовой дисциплины по следующей причине: ${reason}. Впредь обязуюсь не допускать подобных случаев.`;
    }
  }

  if (data.docLang === "uz-Cyrl") {
    switch (data.arizaType) {
      case "hiring":
        return `Мени ${start} санасидан бошлаб «${pos}» лавозимига ишга қабул қилишингизни сўрайман. Меҳнат интизоми ва лавозим йўриқномаси билан танишдим.`;
      case "annual_leave":
        return `Менга ${start} санасидан ${end} санасигача навбатдаги йиллик меҳнат таътили беришингизни сўрайман.`;
      case "unpaid_leave":
        return `Менга ${reason} ${start} санасидан ${end} санасигача иш ҳақи сақланмайдиган (ўз ҳисобимдан) таътил беришингизни сўрайман.`;
      case "resignation":
        return `Мени ${start} санасидан эгаллаб турган лавозимимдан ўз хоҳишимга кўра ишдан бўшатишингизни сўрайман.`;
      case "explanatory":
        return `Ушбу билан маълум қиламанки, ${start} куни ${reason} ишга ўз вақтида кела олмадим. Келгусида бундай ҳолат такрорланмаслигига кафолат бераман.`;
    }
  }

  switch (data.arizaType) {
    case "hiring":
      return `Meni ${start} sanasidan boshlab “${pos}” lavozimiga ishga qabul qilishingizni so‘rayman. Ichki mehnat tartib-qoidalari va lavozim yo‘riqnomasi bilan tanishdim.`;
    case "annual_leave":
      return `Menga ${start} sanasidan ${end} sanasigacha navbatdagi yillik mehnat ta’tili berishingizni so‘rayman.`;
    case "unpaid_leave":
      return `Menga ${reason} ${start} sanasidan ${end} sanasigacha ish haqi saqlanmaydigan (o‘z hisobimdan) ta’til berishingizni so‘rayman.`;
    case "resignation":
      return `Meni ${start} sanasidan egallab turgan lavozimimdan o‘z xohishimga ko‘ra ishdan bo‘shatishingizni so‘rayman.`;
    case "explanatory":
      return `Ushbu bilan ma’lum qilamanki, ${start} kuni ${reason} ishga o‘z vaqtida kela olmadim. Kelgusida bunday holat takrorlanmasligiga kafolat beraman.`;
  }
}

export function getArizaSample(lang: Locale): {
  profile: Partial<SharedProfile>;
  ariza: Partial<ArizaData>;
} {
  const today = new Date().toISOString().slice(0, 10);
  if (lang === "ru") {
    return {
      profile: {
        fullName: "Абдуллаев Сардор Бахтиёрович",
        address: "г. Ташкент, Чиланзарский р-н, кв. 6, д. 12",
      },
      ariza: {
        docLang: "ru",
        recipientOrg: "Директору ООО «Digital Solutions»",
        recipientName: "К.Р. Рахимову",
        senderPosition: "Ведущего специалиста IT-отдела",
        targetPosition: "Ведущий специалист IT-отдела",
        startDate: "2026-12-15",
        endDate: "2026-12-30",
        date: today,
        reason: "семейным обстоятельствам",
        useCustomBody: false,
      },
    };
  }
  if (lang === "uz-Cyrl") {
    return {
      profile: {
        fullName: "Абдуллаев Сардор Бахтиёрович",
        address: "Тошкент шаҳри, Чилонзор тумани, 6-мавзе, 12-уй",
      },
      ariza: {
        docLang: "uz-Cyrl",
        recipientOrg: "«Digital Solutions» МЧЖ директори",
        recipientName: "К.Р. Раҳимовга",
        senderPosition: "Ахборот технологиялари бўлими мутахассиси",
        targetPosition: "Ахборот технологиялари бўлими етакчи мутахассиси",
        startDate: "2026-12-15",
        endDate: "2026-12-30",
        date: today,
        reason: "оилавий шароит сабабли",
        useCustomBody: false,
      },
    };
  }
  return {
    profile: {
      fullName: "Abdullayev Sardor Baxtiyorovich",
      address: "Toshkent shahri, Chilonzor tumani, 6-mavze, 12-uy",
    },
    ariza: {
      docLang: "uz-Latn",
      recipientOrg: "“Digital Solutions” MChJ direktori",
      recipientName: "K.R. Rahimovga",
      senderPosition: "Axborot texnologiyalari bo‘limi mutaxassisi",
      targetPosition: "Axborot texnologiyalari bo‘limi yetakchi mutaxassisi",
      startDate: "2026-12-15",
      endDate: "2026-12-30",
      date: today,
      reason: "oilaviy sharoit sababli",
      useCustomBody: false,
    },
  };
}
