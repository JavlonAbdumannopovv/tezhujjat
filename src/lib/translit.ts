/**
 * Uzbek Latin <-> Cyrillic transliteration engine.
 * - Normalizes all apostrophe variants (', ’, `, ʻ, ʼ)
 * - Skips emails, URLs, and @handles so technical/contact fields are never corrupted
 * - Handles special Uzbek digraphs: o', g', sh, ch, ng, s'h (Is'hoq -> Исҳоқ), ye/e, yo, yu, ya
 */

const PROTECTED_TOKEN_REGEX =
  /(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|@[a-zA-Z0-9_]+)/g;

function normalizeApostrophes(text: string): string {
  return text.replace(/[`ʼʻ’‘']/g, "'");
}

function convertLatinWordToCyrillic(word: string): string {
  const s = normalizeApostrophes(word);

  let out = "";
  let i = 0;

  while (i < s.length) {
    const ch = s[i];
    const next = s[i + 1] ?? "";
    const next2 = s[i + 2] ?? "";
    const prev = i > 0 ? s[i - 1] : "";
    const lower = ch.toLowerCase();
    const isUpper = ch !== lower && ch === ch.toUpperCase();
    const nextLower = next.toLowerCase();
    const next2Lower = next2.toLowerCase();
    const isAllUpperPair =
      isUpper && next !== "" && next !== nextLower && next === next.toUpperCase();

    // s'h -> сҳ (e.g. Is'hoq -> Исҳоқ)
    if (lower === "s" && next === "'" && next2Lower === "h") {
      out += isUpper ? "С" : "с";
      out += next2 === "H" ? "Ҳ" : "ҳ";
      i += 3;
      continue;
    }

    // o' -> ў, g' -> ғ
    if ((lower === "o" || lower === "g") && next === "'") {
      if (lower === "o") out += isUpper ? "Ў" : "ў";
      else out += isUpper ? "Ғ" : "ғ";
      i += 2;
      continue;
    }

    // sh -> ш, ch -> ч, ng -> нг (handled naturally by n+g, so sh/ch/yo/yu/ya/ye/ts)
    if (lower === "s" && nextLower === "h") {
      out += isUpper ? "Ш" : "ш";
      i += 2;
      continue;
    }
    if (lower === "c" && nextLower === "h") {
      out += isUpper ? "Ч" : "ч";
      i += 2;
      continue;
    }
    if (lower === "y" && nextLower === "o" && next2 !== "'") {
      out += isUpper ? "Ё" : "ё";
      i += 2;
      continue;
    }
    if (lower === "y" && nextLower === "u") {
      out += isUpper ? "Ю" : "ю";
      i += 2;
      continue;
    }
    if (lower === "y" && nextLower === "a") {
      out += isUpper ? "Я" : "я";
      i += 2;
      continue;
    }
    if (lower === "y" && nextLower === "e") {
      out += isUpper ? "Е" : "е";
      i += 2;
      continue;
    }
    if (lower === "t" && nextLower === "s") {
      // ts after vowel -> ц (e.g. litsey -> лицей)
      const prevLower = prev.toLowerCase();
      if ("aeiou".includes(prevLower) && prevLower !== "") {
        out += isUpper || isAllUpperPair ? "Ц" : "ц";
        i += 2;
        continue;
      }
    }

    // Leading e -> э
    if (lower === "e" && (i === 0 || prev === "-" || prev === "'")) {
      out += isUpper ? "Э" : "э";
      i += 1;
      continue;
    }

    // Hard sign apostrophe between letters (e.g. ma'lumot -> маълумот)
    if (ch === "'") {
      if (prev && /[a-zA-Z]/.test(prev) && next && /[a-zA-Z]/.test(next)) {
        out += "ъ";
      } else {
        out += "’";
      }
      i += 1;
      continue;
    }

    const map: Record<string, string> = {
      a: "а",
      b: "б",
      d: "д",
      e: "е",
      f: "ф",
      g: "г",
      h: "ҳ",
      i: "и",
      j: "ж",
      k: "к",
      l: "л",
      m: "м",
      n: "н",
      o: "о",
      p: "п",
      q: "қ",
      r: "р",
      s: "с",
      t: "т",
      u: "у",
      v: "в",
      x: "х",
      y: "й",
      z: "з",
      c: "ц",
    };

    if (map[lower]) {
      const mapped = map[lower];
      out += isUpper ? mapped.toUpperCase() : mapped;
    } else {
      out += ch;
    }
    i += 1;
  }

  return out;
}

function convertCyrillicWordToLatin(word: string): string {
  let out = "";
  const isWordAllCaps =
    word.length > 1 && word === word.toUpperCase() && word !== word.toLowerCase();

  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const lower = ch.toLowerCase();
    const isUpper = ch !== lower && ch === ch.toUpperCase();
    const prev = i > 0 ? word[i - 1].toLowerCase() : "";

    const cap = (lat: string): string => {
      if (!isUpper) return lat;
      if (isWordAllCaps) return lat.toUpperCase();
      return lat[0].toUpperCase() + lat.slice(1);
    };

    // сҳ -> s'h
    if (lower === "с" && word[i + 1]?.toLowerCase() === "ҳ") {
      out += isUpper ? "S'" : "s'";
      out += word[i + 1] === "Ҳ" ? "H" : "h";
      i += 1;
      continue;
    }

    // е at start of word or after vowel/ъ/ь -> ye
    if (lower === "е") {
      if (i === 0 || "аеёиоуыэюяўъь-".includes(prev)) {
        out += cap("ye");
      } else {
        out += isUpper ? "E" : "e";
      }
      continue;
    }

    const multi: Record<string, string> = {
      ё: "yo",
      ю: "yu",
      я: "ya",
      ш: "sh",
      ч: "ch",
      ў: "o‘",
      ғ: "g‘",
      ц: "ts",
      щ: "sh",
    };

    if (multi[lower]) {
      out += cap(multi[lower]);
      continue;
    }

    if (lower === "ъ") {
      out += "’";
      continue;
    }
    if (lower === "ь") {
      continue;
    }

    const single: Record<string, string> = {
      а: "a",
      б: "b",
      в: "v",
      г: "g",
      д: "d",
      ж: "j",
      з: "z",
      и: "i",
      й: "y",
      к: "k",
      л: "l",
      м: "m",
      н: "n",
      о: "o",
      п: "p",
      р: "r",
      с: "s",
      т: "t",
      у: "u",
      ф: "f",
      х: "x",
      э: "e",
      қ: "q",
      ҳ: "h",
      ы: "i",
    };

    if (single[lower]) {
      out += isUpper ? single[lower].toUpperCase() : single[lower];
    } else {
      out += ch;
    }
  }

  return out;
}

export function latinToCyrillic(text: string): string {
  if (!text) return text;
  const parts = text.split(PROTECTED_TOKEN_REGEX);
  return parts
    .map((part, idx) => {
      if (idx % 2 === 1) return part; // Protected token (URL/email/@handle)
      return part.replace(/[a-zA-Z'`ʼʻ’‘-]+/g, (w) => convertLatinWordToCyrillic(w));
    })
    .join("");
}

export function cyrillicToLatin(text: string): string {
  if (!text) return text;
  const parts = text.split(PROTECTED_TOKEN_REGEX);
  return parts
    .map((part, idx) => {
      if (idx % 2 === 1) return part;
      return part.replace(/[а-яА-ЯёЁўЎқҚғҒҳҲъЪьЬ-]+/g, (w) => convertCyrillicWordToLatin(w));
    })
    .join("");
}

export const DEFAULT_SKIP_KEYS = new Set([
  "id",
  "photo",
  "email",
  "phone",
  "website",
  "linkedin",
  "github",
  "telegram",
  "docLang",
  "template",
  "accentColor",
  "arizaType",
  "visibleSections",
]);

export function translitObject<T>(
  input: T,
  direction: "toCyrl" | "toLatn",
  skipKeys: Set<string> = DEFAULT_SKIP_KEYS
): T {
  const fn = direction === "toCyrl" ? latinToCyrillic : cyrillicToLatin;

  if (typeof input === "string") {
    return fn(input) as unknown as T;
  }
  if (Array.isArray(input)) {
    return input.map((item) => translitObject(item, direction, skipKeys)) as unknown as T;
  }
  if (input && typeof input === "object") {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(input)) {
      if (skipKeys.has(key)) {
        result[key] = value;
      } else {
        result[key] = translitObject(value, direction, skipKeys);
      }
    }
    return result as T;
  }
  return input;
}
