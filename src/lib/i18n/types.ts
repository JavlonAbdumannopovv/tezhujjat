export type Locale = "uz-Latn" | "uz-Cyrl" | "ru";

export interface TranslationSchema {
  brand: {
    name: string;
    tagline: string;
    privacyBadge: string;
    privacyShort: string;
  };
  nav: {
    home: string;
    obyektivka: string;
    rezyume: string;
    ariza: string;
    tarjimaiHol: string;
    lightMode: string;
    darkMode: string;
    menu: string;
  };
  hero: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  tools: {
    sectionTitle: string;
    sectionSubtitle: string;
    startBtn: string;
    obyektivka: { title: string; desc: string; tag: string };
    rezyume: { title: string; desc: string; tag: string };
    ariza: { title: string; desc: string; tag: string };
    tarjimaiHol: { title: string; desc: string; tag: string };
  };
  features: {
    sectionTitle: string;
    items: { title: string; desc: string }[];
  };
  faq: {
    sectionTitle: string;
    items: { q: string; a: string }[];
  };
  editor: {
    fillSample: string;
    translitToCyrl: string;
    translitToLatn: string;
    undo: string;
    clearAll: string;
    clearConfirm: string;
    downloadPdf: string;
    downloadDocx: string;
    print: string;
    backupJson: string;
    restoreJson: string;
    docLang: string;
    tabEdit: string;
    tabPreview: string;
    zoomIn: string;
    zoomOut: string;
    zoomFit: string;
    savedLocally: string;
    telegramNotice: string;
    exporting: string;
    uploadPhoto: string;
    removePhoto: string;
    photoHint: string;
    addItem: string;
    remove: string;
    jsonRestored: string;
    jsonError: string;
  };
  footer: {
    desc: string;
    documents: string;
    privacyTitle: string;
    privacyText: string;
    copyright: string;
  };
}
