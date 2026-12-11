import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  ArizaData,
  DocumentStateSnapshot,
  ObyektivkaData,
  ResumeData,
  SharedProfile,
  TarjimaiHolData,
} from "@/types/documents";
import { translitObject } from "@/lib/translit";
import { getObyektivkaSample } from "@/lib/samples/obyektivkaSamples";
import { getResumeSample } from "@/lib/samples/resumeSamples";
import { getArizaSample } from "@/lib/samples/arizaSamples";
import { getTarjimaiHolSample } from "@/lib/samples/tarjimaiHolSamples";

export const initialProfile: SharedProfile = {
  fullName: "",
  birthDate: "",
  birthPlace: "",
  phone: "",
  email: "",
  address: "",
  photo: "",
  currentJob: "",
  nationality: "",
};

export const initialObyektivka: ObyektivkaData = {
  docLang: "uz-Latn",
  currentPositionSince: "",
  partyMembership: "",
  educationLevel: "",
  graduatedFrom: "",
  specialty: "",
  academicDegree: "",
  academicTitle: "",
  foreignLanguages: "",
  stateAwards: "",
  deputyStatus: "",
  workHistory: [],
  relatives: [],
};

export const initialResume: ResumeData = {
  docLang: "uz-Latn",
  template: "modern",
  accentColor: "#4f46e5",
  jobTitle: "",
  summary: "",
  website: "",
  telegram: "",
  skills: [],
  experiences: [],
  educations: [],
  languages: [],
  certifications: [],
  visibleSections: {
    photo: true,
    summary: true,
    experience: true,
    education: true,
    skills: true,
    languages: true,
    certifications: true,
  },
};

export const initialAriza: ArizaData = {
  docLang: "uz-Latn",
  arizaType: "hiring",
  recipientOrg: "",
  recipientName: "",
  senderPosition: "",
  date: new Date().toISOString().slice(0, 10),
  startDate: "",
  endDate: "",
  targetPosition: "",
  reason: "",
  customBody: "",
  useCustomBody: false,
};

export const initialTarjimaiHol: TarjimaiHolData = {
  docLang: "uz-Latn",
  fatherInfo: "",
  motherInfo: "",
  schoolInfo: "",
  universityInfo: "",
  militaryInfo: "",
  workSummary: "",
  maritalStatus: "",
  date: new Date().toISOString().slice(0, 10),
  customText: "",
  useCustomText: false,
};

interface DocumentStore extends DocumentStateSnapshot {
  undoSnapshot: DocumentStateSnapshot | null;

  updateProfile: (patch: Partial<SharedProfile>) => void;
  updateObyektivka: (patch: Partial<ObyektivkaData>) => void;
  updateResume: (patch: Partial<ResumeData>) => void;
  updateAriza: (patch: Partial<ArizaData>) => void;
  updateTarjimaiHol: (patch: Partial<TarjimaiHolData>) => void;

  transliterateAll: (direction: "toCyrl" | "toLatn") => void;
  undoTransliteration: () => void;

  exportBackupJson: () => string;
  importBackupJson: (raw: string) => boolean;
  clearAll: () => void;
}

function createDefaultSampleState(): DocumentStateSnapshot {
  const oby = getObyektivkaSample("uz-Latn");
  const res = getResumeSample("uz-Latn");
  const ari = getArizaSample("uz-Latn");
  const th = getTarjimaiHolSample("uz-Latn");

  return {
    profile: {
      ...initialProfile,
      ...oby.profile,
      ...res.profile,
      currentJob: oby.profile.currentJob ?? "",
      nationality: oby.profile.nationality ?? "",
      birthDate: oby.profile.birthDate ?? "",
      birthPlace: oby.profile.birthPlace ?? "",
      address: oby.profile.address ?? "",
    },
    obyektivka: {
      ...initialObyektivka,
      ...oby.obyektivka,
    },
    resume: {
      ...initialResume,
      ...res.resume,
    },
    ariza: {
      ...initialAriza,
      ...ari.ariza,
    },
    tarjimaiHol: {
      ...initialTarjimaiHol,
      ...th.tarjimaiHol,
    },
  };
}

const defaultState = createDefaultSampleState();

export const useDocumentStore = create<DocumentStore>()(
  persist(
    (set, get) => ({
      profile: defaultState.profile,
      obyektivka: defaultState.obyektivka,
      resume: defaultState.resume,
      ariza: defaultState.ariza,
      tarjimaiHol: defaultState.tarjimaiHol,
      undoSnapshot: null,

      updateProfile: (patch) =>
        set((state) => ({
          profile: { ...state.profile, ...patch },
        })),

      updateObyektivka: (patch) =>
        set((state) => ({
          obyektivka: { ...state.obyektivka, ...patch },
        })),

      updateResume: (patch) =>
        set((state) => ({
          resume: { ...state.resume, ...patch },
        })),

      updateAriza: (patch) =>
        set((state) => ({
          ariza: { ...state.ariza, ...patch },
        })),

      updateTarjimaiHol: (patch) =>
        set((state) => ({
          tarjimaiHol: { ...state.tarjimaiHol, ...patch },
        })),

      transliterateAll: (direction) => {
        const state = get();
        const snapshot: DocumentStateSnapshot = {
          profile: state.profile,
          obyektivka: state.obyektivka,
          resume: state.resume,
          ariza: state.ariza,
          tarjimaiHol: state.tarjimaiHol,
        };
        const targetLang = direction === "toCyrl" ? "uz-Cyrl" : "uz-Latn";
        const converted = translitObject(snapshot, direction);

        set({
          undoSnapshot: snapshot,
          profile: converted.profile,
          obyektivka: { ...converted.obyektivka, docLang: targetLang },
          resume: { ...converted.resume, docLang: targetLang },
          ariza: { ...converted.ariza, docLang: targetLang },
          tarjimaiHol: { ...converted.tarjimaiHol, docLang: targetLang },
        });
      },

      undoTransliteration: () => {
        const snap = get().undoSnapshot;
        if (!snap) return;
        set({
          ...snap,
          undoSnapshot: null,
        });
      },

      exportBackupJson: () => {
        const { profile, obyektivka, resume, ariza, tarjimaiHol } = get();
        return JSON.stringify(
          {
            app: "Tez Hujjat",
            version: 1,
            exportedAt: new Date().toISOString(),
            data: { profile, obyektivka, resume, ariza, tarjimaiHol },
          },
          null,
          2
        );
      },

      importBackupJson: (raw) => {
        try {
          const parsed = JSON.parse(raw);
          const data = parsed?.data;
          if (!data || typeof data !== "object" || !data.profile) return false;
          set({
            profile: { ...initialProfile, ...data.profile },
            obyektivka: { ...initialObyektivka, ...data.obyektivka },
            resume: {
              ...initialResume,
              ...data.resume,
              visibleSections: {
                ...initialResume.visibleSections,
                ...(data.resume?.visibleSections ?? {}),
              },
            },
            ariza: { ...initialAriza, ...data.ariza },
            tarjimaiHol: { ...initialTarjimaiHol, ...data.tarjimaiHol },
            undoSnapshot: null,
          });
          return true;
        } catch {
          return false;
        }
      },

      clearAll: () =>
        set({
          profile: initialProfile,
          obyektivka: initialObyektivka,
          resume: initialResume,
          ariza: initialAriza,
          tarjimaiHol: initialTarjimaiHol,
          undoSnapshot: null,
        }),
    }),
    {
      name: "tezhujjat-docs-v2",
      partialize: (state) => ({
        profile: state.profile,
        obyektivka: state.obyektivka,
        resume: state.resume,
        ariza: state.ariza,
        tarjimaiHol: state.tarjimaiHol,
      }),
    }
  )
);
