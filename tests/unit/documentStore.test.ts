import { describe, it, expect, beforeEach } from "vitest";
import { useDocumentStore } from "@/store/useDocumentStore";

describe("useDocumentStore (Smart Autofill, Transliteration, Undo, JSON Backup)", () => {
  beforeEach(() => {
    useDocumentStore.getState().clearAll();
  });

  it("updates shared profile so all documents automatically share it (Smart Autofill)", () => {
    useDocumentStore.getState().updateProfile({
      fullName: "Karimov Jasur",
      phone: "+998 90 123 45 67",
      email: "jasur@mail.uz",
    });

    const state = useDocumentStore.getState();
    expect(state.profile.fullName).toBe("Karimov Jasur");
    expect(state.profile.phone).toBe("+998 90 123 45 67");
    expect(state.profile.email).toBe("jasur@mail.uz");
  });

  it("transliterates all document data and supports Undo", () => {
    useDocumentStore.getState().updateProfile({
      fullName: "O‘ktamov Bobur",
      email: "bobur@gmail.com",
    });
    useDocumentStore.getState().updateAriza({
      recipientOrg: "Toshkent shahar hokimligi",
    });

    useDocumentStore.getState().transliterateAll("toCyrl");
    let state = useDocumentStore.getState();
    expect(state.profile.fullName).toBe("Ўктамов Бобур");
    expect(state.profile.email).toBe("bobur@gmail.com"); // protected
    expect(state.ariza.recipientOrg).toBe("Тошкент шаҳар ҳокимлиги");
    expect(state.obyektivka.docLang).toBe("uz-Cyrl");
    expect(state.undoSnapshot).not.toBeNull();

    // Undo restores original Latin
    useDocumentStore.getState().undoTransliteration();
    state = useDocumentStore.getState();
    expect(state.profile.fullName).toBe("O‘ktamov Bobur");
    expect(state.ariza.recipientOrg).toBe("Toshkent shahar hokimligi");
    expect(state.undoSnapshot).toBeNull();
  });

  it("exports and imports JSON backup cleanly and rejects malformed JSON", () => {
    useDocumentStore.getState().updateProfile({
      fullName: "Nazarova Dilnoza",
      address: "Samarqand shahri",
    });
    const backup = useDocumentStore.getState().exportBackupJson();

    useDocumentStore.getState().clearAll();
    expect(useDocumentStore.getState().profile.fullName).toBe("");

    const ok = useDocumentStore.getState().importBackupJson(backup);
    expect(ok).toBe(true);
    expect(useDocumentStore.getState().profile.fullName).toBe("Nazarova Dilnoza");
    expect(useDocumentStore.getState().profile.address).toBe("Samarqand shahri");

    expect(useDocumentStore.getState().importBackupJson("not-json")).toBe(false);
    expect(useDocumentStore.getState().importBackupJson("{}")).toBe(false);
  });
});
