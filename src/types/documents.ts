import type { Locale } from "@/lib/i18n/types";

export interface SharedProfile {
  fullName: string;
  birthDate: string;
  birthPlace: string;
  phone: string;
  email: string;
  address: string;
  photo: string; // compressed base64 data URL
  currentJob: string;
  nationality: string;
}

export interface WorkHistoryItem {
  id: string;
  period: string;
  position: string;
}

export interface RelativeItem {
  id: string;
  relation: string;
  fullName: string;
  birthInfo: string;
  workplace: string;
  address: string;
}

export interface ObyektivkaData {
  docLang: Locale;
  currentPositionSince: string;
  partyMembership: string;
  educationLevel: string;
  graduatedFrom: string;
  specialty: string;
  academicDegree: string;
  academicTitle: string;
  foreignLanguages: string;
  stateAwards: string;
  deputyStatus: string;
  workHistory: WorkHistoryItem[];
  relatives: RelativeItem[];
}

export type ResumeTemplate = "classic" | "modern" | "minimal";

export interface ResumeExperience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface ResumeEducation {
  id: string;
  institution: string;
  degree: string;
  period: string;
}

export interface ResumeLanguage {
  id: string;
  name: string;
  level: string;
}

export interface ResumeData {
  docLang: Locale;
  template: ResumeTemplate;
  accentColor: string;
  jobTitle: string;
  summary: string;
  website: string;
  telegram: string;
  skills: string[];
  experiences: ResumeExperience[];
  educations: ResumeEducation[];
  languages: ResumeLanguage[];
  certifications: string[];
  visibleSections: {
    photo: boolean;
    summary: boolean;
    experience: boolean;
    education: boolean;
    skills: boolean;
    languages: boolean;
    certifications: boolean;
  };
}

export type ArizaType =
  | "hiring"
  | "annual_leave"
  | "unpaid_leave"
  | "resignation"
  | "explanatory";

export interface ArizaData {
  docLang: Locale;
  arizaType: ArizaType;
  recipientOrg: string;
  recipientName: string;
  senderPosition: string;
  date: string;
  startDate: string;
  endDate: string;
  targetPosition: string;
  reason: string;
  customBody: string;
  useCustomBody: boolean;
}

export interface TarjimaiHolData {
  docLang: Locale;
  fatherInfo: string;
  motherInfo: string;
  schoolInfo: string;
  universityInfo: string;
  militaryInfo: string;
  workSummary: string;
  maritalStatus: string;
  date: string;
  customText: string;
  useCustomText: boolean;
}

export interface DocumentStateSnapshot {
  profile: SharedProfile;
  obyektivka: ObyektivkaData;
  resume: ResumeData;
  ariza: ArizaData;
  tarjimaiHol: TarjimaiHolData;
}
