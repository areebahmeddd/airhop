// Capitals in the reading language, the job `textTransform` does with the
// wrong locale on both platforms.

import { upperCase } from "../upper-case";

describe("upperCase", () => {
  it("keeps the dot on a Turkish capital İ", () => {
    expect(upperCase("Bildirimler", "tr")).toBe("BİLDİRİMLER");
    expect(upperCase("Dil", "tr")).toBe("DİL");
    expect(upperCase("Eşitleme", "tr")).toBe("EŞİTLEME");
  });

  it("gives dotless ı its own capital, I", () => {
    expect(upperCase("Kapalı", "tr")).toBe("KAPALI");
  });

  it("drops the Greek accent from capitals", () => {
    expect(upperCase("Ρυθμίσεις", "el")).toBe("ΡΥΘΜΙΣΕΙΣ");
    expect(upperCase("Ειδοποιήσεις", "el")).toBe("ΕΙΔΟΠΟΙΗΣΕΙΣ");
    expect(upperCase("Αύριο", "el")).toBe("ΑΥΡΙΟ");
  });

  it("keeps a Greek hiatus apart with a diaeresis", () => {
    expect(upperCase("Τσάι", "el")).toBe("ΤΣΑΪ");
    expect(upperCase("Κατώι", "el")).toBe("ΚΑΤΩΪ");
    expect(upperCase("Προϊόν", "el")).toBe("ΠΡΟΪΟΝ");
    expect(upperCase("Ταΐζω", "el")).toBe("ΤΑΪΖΩ");
    // Written with both already, so none is added.
    expect(upperCase("Γάϊδαρος", "el")).toBe("ΓΑΪΔΑΡΟΣ");
  });

  it("leaves Latin accents in a Greek heading alone", () => {
    expect(upperCase("Café", "el")).toBe("CAFÉ");
  });

  it("uses the default mapping everywhere else", () => {
    expect(upperCase("Notifications", "en")).toBe("NOTIFICATIONS");
    expect(upperCase("Bildirimler", "de")).toBe("BILDIRIMLER");
    expect(upperCase("Réseau", "fr")).toBe("RÉSEAU");
  });

  it("leaves Georgian as written, since Mtavruli is not a heading style", () => {
    expect(upperCase("შეტყობინებები", "ka")).toBe("შეტყობინებები");
  });

  it("passes caseless scripts through", () => {
    expect(upperCase("通知", "ja")).toBe("通知");
    expect(upperCase("الإشعارات", "ar")).toBe("الإشعارات");
  });
});
