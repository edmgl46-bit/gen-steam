function makeArtDataUri(title, subtitle, accent = "#d91e2a") {
  const safeTitle = String(title).replace(/[<>&"]/g, "");
  const safeSub = String(subtitle).replace(/[<>&"]/g, "");
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0%" stop-color="#141519"/>' +
    '<stop offset="65%" stop-color="#221317"/>' +
    '<stop offset="100%" stop-color="' + accent + '"/>' +
    '</linearGradient></defs>' +
    '<rect width="800" height="450" fill="url(#g)"/>' +
    '<path d="M0 375 L800 265 L800 450 L0 450 Z" fill="#ffffff" fill-opacity="0.06"/>' +
    '<rect x="44" y="44" width="128" height="32" rx="4" fill="' + accent + '"/>' +
    '<text x="108" y="65" fill="#ffffff" font-family="Arial,sans-serif" font-size="13" font-weight="bold" text-anchor="middle">GEN ARCHIVE</text>' +
    '<text x="44" y="215" fill="#ffffff" font-family="Arial,sans-serif" font-size="38" font-weight="bold">' + safeTitle + '</text>' +
    '<text x="44" y="255" fill="#e2e6ee" font-family="Arial,sans-serif" font-size="18">' + safeSub + '</text>' +
    '<text x="44" y="405" fill="#ffffff" fill-opacity="0.7" font-family="Arial,sans-serif" font-size="13">GEN STORE • FAN AND INDIE EDITION</text>' +
    '</svg>';
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const DEFAULT_GAMES = [
  {
    id: "crimson-echo-fan",
    title: "Crimson Echo: Night Shift",
    category: "Fan Game",
    meta: "v1.4 • 640 MB",
    featured: true,
    shortDesc: "Klasik hayatta kalma ve gerilim mekaniklerini modern kamera acilariyla birlestiren ozel fan yapimi.",
    description: "Karanlik arastirma tesisinde gecen bu fan yapiminda kisitli kaynaklarla hayatta kalmaya, bulmacalari cozup eski kayitlarin ardindaki gercegi ortaya cikarmaya calisiyorsun.",
    patchNotes: "v1.4: Kontrol gecikmesi giderildi, 2 yeni gece bolumu eklendi.",
    downloadUrl: "https://drive.google.com/",
    cover: makeArtDataUri("CRIMSON ECHO", "Fan Game • Night Shift v1.4", "#d91e2a"),
    screenshots: [
      makeArtDataUri("CRIMSON ECHO", "Arastirma Koridoru - Gorunum 1", "#d91e2a"),
      makeArtDataUri("CRIMSON ECHO", "Jenerator Odasi - Gorunum 2", "#b7141f"),
      makeArtDataUri("CRIMSON ECHO", "Arsiv Terminali - Gorunum 3", "#8f111b"),
      makeArtDataUri("CRIMSON ECHO", "Son Kacis Hatti - Gorunum 4", "#d91e2a")
    ]
  },
  {
    id: "redline-drift-x",
    title: "Redline Drift X",
    category: "Aksiyon",
    meta: "v2.1 • 1.1 GB",
    featured: true,
    shortDesc: "Gece otoyollarinda yuksek hizli drift, kombo carpanlari ve ozel modifiye ayarlari.",
    description: "Dar virajlarda zincirleme drift puanlari topla, arac suspansiyon ve lastik tepkisini ayarla, pist rekorlarini kir.",
    patchNotes: "v2.1: 3 yeni gece pisti, gelismis duman efektleri ve klavye/gamepad ayari eklendi.",
    downloadUrl: "https://drive.google.com/",
    cover: makeArtDataUri("REDLINE DRIFT X", "Aksiyon • Gece Yarisi v2.1", "#d91e2a"),
    screenshots: [
      makeArtDataUri("REDLINE DRIFT X", "Liman Viraji - Gorunum 1", "#d91e2a"),
      makeArtDataUri("REDLINE DRIFT X", "Garaj Ayarlari - Gorunum 2", "#b7141f"),
      makeArtDataUri("REDLINE DRIFT X", "Tunel Cikisi - Gorunum 3", "#8f111b"),
      makeArtDataUri("REDLINE DRIFT X", "Skor Tablosu - Gorunum 4", "#d91e2a")
    ]
  },
  {
    id: "hollow-signal-09",
    title: "Hollow Signal 09",
    category: "Korku",
    meta: "v1.2 • 820 MB",
    featured: true,
    shortDesc: "Terk edilmis radyo istasyonunda bozuk frekanslari takip eden psikolojik korku deneyimi.",
    description: "Elindeki tasinabilir aliciyla cevredeki parazitleri dinle, ses kaynaklarinin yonunu bul ve karanlikta gorunmeden ilerle.",
    patchNotes: "v1.2: Ses miksaji dengelendi, kayit noktalari siklastirildi.",
    downloadUrl: "https://drive.google.com/",
    cover: makeArtDataUri("HOLLOW SIGNAL 09", "Korku • Istasyon Kayitlari", "#b7141f"),
    screenshots: [
      makeArtDataUri("HOLLOW SIGNAL 09", "Verici Kulesi - Gorunum 1", "#b7141f"),
      makeArtDataUri("HOLLOW SIGNAL 09", "Frekans Tarama - Gorunum 2", "#8f111b"),
      makeArtDataUri("HOLLOW SIGNAL 09", "Bodrum Kati - Gorunum 3", "#d91e2a"),
      makeArtDataUri("HOLLOW SIGNAL 09", "Sinyal Sonu - Gorunum 4", "#b7141f")
    ]
  },
  {
    id: "ash-and-iron",
    title: "Ash and Iron Chronicles",
    category: "Hikayeli",
    meta: "v1.0 • 950 MB",
    featured: false,
    shortDesc: "Secimlerin sehirdeki gruplarin kaderini degistirdigi kisa ve yogun hikaye oyunu.",
    description: "Kucuk bir sinir kasabasinda gecen karar odakli macera; yaptigin her anlasma final sahnesini dogrudan etkiler.",
    patchNotes: "v1.0: Ilk tam surum yayinda.",
    downloadUrl: "https://drive.google.com/",
    cover: makeArtDataUri("ASH AND IRON", "Hikayeli • Secim Odakli", "#d91e2a"),
    screenshots: [
      makeArtDataUri("ASH AND IRON", "Sinir Kapisi - Gorunum 1", "#d91e2a"),
      makeArtDataUri("ASH AND IRON", "Konsey Toplantisi - Gorunum 2", "#8f111b"),
      makeArtDataUri("ASH AND IRON", "Dokumhane - Gorunum 3", "#b7141f"),
      makeArtDataUri("ASH AND IRON", "Final Secimi - Gorunum 4", "#d91e2a")
    ]
  },
  {
    id: "turbo-arena-gen",
    title: "Turbo Arena: Overload",
    category: "Arcade",
    meta: "v1.6 • 310 MB",
    featured: false,
    shortDesc: "Hizli tur yapisina sahip, tek oturusta yuksek skor kovalamaya odaklanan arcade arena.",
    description: "Dalga dalga gelen rakiplere karsi hizini koru, enerji kurelerini topla ve reflekslerini test et.",
    patchNotes: "v1.6: Yeni silah modlari ve hizli yeniden baslama tusu eklendi.",
    downloadUrl: "https://drive.google.com/",
    cover: makeArtDataUri("TURBO ARENA", "Arcade • Hizli Tur v1.6", "#d91e2a"),
    screenshots: [
      makeArtDataUri("TURBO ARENA", "Arena Merkezi - Gorunum 1", "#d91e2a"),
      makeArtDataUri("TURBO ARENA", "Enerji Patlamasi - Gorunum 2", "#b7141f"),
      makeArtDataUri("TURBO ARENA", "Dalga 12 - Gorunum 3", "#8f111b"),
      makeArtDataUri("TURBO ARENA", "Rekor Ekrani - Gorunum 4", "#d91e2a")
    ]
  }
];