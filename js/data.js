/**
 * ============================================================================
 * THE CALL INTERACTIVE — STUDIO DATA & BILINGUAL CONTENT (VI / EN)
 * ============================================================================
 * Hướng dẫn cập nhật nhanh:
 * - Muốn thêm game mới: thêm 1 object vào mảng `GAMES` bên dưới.
 * - Muốn điền tên riêng của thành viên: sửa trường `name` trong `TEAM_MEMBERS`.
 * - Sau khi sửa, chạy `git add .`, `git commit -m "Update content"`, `git push`
 *   để trang web tự động cập nhật trên GitHub Pages.
 * ============================================================================
 */

window.STUDIO_DATA = {
  studio: {
    name: "The Call Interactive",
    motto: "Play Without Limits",
    est: "EST. 2026",
    location: {
      vi: "Việt Nam • Indie Game Studio",
      en: "Vietnam • Indie Game Studio"
    },
    storeUrl: "https://play.google.com/store/apps/dev?id=5065323969965213705",
    avatarUrl: "https://play-lh.googleusercontent.com/IJbOYUBxgPU2CIWf_pXxaEg8gSngSeLkNoCCzj0sP0-Rpz0b9vzUQ77mbs8kGBVfceXY=s188-rw",
    bannerUrl: "https://play-lh.googleusercontent.com/-0IJ1Tfnyk-OvgN8wBg6DP-TH2xgKQjVAJNIqrenqq4D7yPQvcJIfIY8crhANp7dEA=w3840-h2160-rw",
    platformNote: {
      vi: "Hiện phát hành độc quyền trên Google Play (CH Play) cho Android 7.1+ — các nền tảng khác đang được ấp ủ cho tương lai.",
      en: "Currently available exclusively on Google Play (CH Play) for Android 7.1+ — additional platforms planned for the future."
    }
  },

  ui: {
    vi: {
      nav: {
        about: "Giới Thiệu",
        games: "Kho Game",
        team: "Thành Viên",
        store: "Cửa Hàng"
      },
      ctaStore: "CH Play",
      hero: {
        stamp: "EST. 2026 • INDIE GAME STUDIO • CHỈ CÓ TRÊN CH PLAY",
        title: "The Call Interactive",
        motto: "Play Without Limits",
        desc: "Xưởng làm game độc lập mang tinh thần thủ công cổ điển kết hợp trải nghiệm di động hiện đại. Từ chiến thuật thẻ bài Mecha 3v3 đến những màn giải đố thư giãn đầy màu sắc — tất cả sản phẩm hiện đều đã có mặt trên CH Play.",
        primaryBtn: "Tải Game Trên CH Play",
        secondaryBtn: "Khám Phá 4 Tựa Game",
        platformPill: "Độc quyền Android (CH Play) • Các nền tảng khác: Sắp ra mắt",
        deckLabel: "BĂNG GAME NỔI BẬT",
        deckPlayBtn: "Xem & Tải Trên CH Play",
        deckHint: "Chọn số băng để xem nhanh từng tựa game"
      },
      gamesSection: {
        eyebrow: "CATALOGUE BĂNG GAME • TẢI TRỰC TIẾP TRÊN CH PLAY",
        title: "Kho Sản Phẩm Đã Phát Hành",
        subtitle: "Mỗi tựa game là một cuốn băng nhỏ được đội ngũ hai người tự tay thiết kế luật chơi, cân bằng chỉ số và lập trình tỉ mỉ cho thiết bị Android.",
        filters: {
          all: "Tất Cả (4)",
          strategy: "Chiến Thuật",
          puzzle: "Giải Đố",
          casual: "Casual"
        },
        screenshotsLabel: "Ảnh Trong Game (Nhấn Để Phóng To)",
        downloadBtn: "Tải Trên CH Play",
        freeBadge: "Miễn Phí • Android 7.1+",
        storeBannerEyebrow: "GOOGLE PLAY DEVELOPER STORE",
        storeBannerTitle: "Khám Phá Toàn Bộ Hệ Sinh Thái Trên CH Play",
        storeBannerDesc: "Theo dõi trang nhà phát triển chính thức của The Call Interactive để nhận cập nhật phiên bản mới và các tựa game sắp ra mắt.",
        storeBannerBtn: "Mở Trang Nhà Phát Triển CH Play"
      },
      aboutSection: {
        eyebrow: "SỔ TAY CHẾ TÁC • GAME DESIGN & ENGINEERING",
        title: "Triết Lý Làm Game Thủ Công",
        subtitle: "Giữa thời đại game công nghiệp, chúng tôi chọn nhịp làm việc tinh gọn của một xưởng game hai thành viên: lấy cảm giác chơi đã tay và chiều sâu hệ thống làm trọng tâm.",
        stats: [
          { value: "04", label: "Tựa Game Đã Ra Mắt" },
          { value: "02", label: "Thành Viên Cốt Lõi" },
          { value: "4.6★", label: "Đánh Giá Cao Nhất" },
          { value: "CH Play", label: "Nền Tảng Hiện Tại" }
        ]
      },
      teamSection: {
        eyebrow: "CHARACTER SELECT • ĐỘI NGŨ SÁNG LẬP",
        title: "Những Người Đứng Sau Cuộc Gọi",
        subtitle: "Một người kiến tạo luật chơi, cảm xúc và cân bằng; một người biến từng bản vẽ thiết kế thành mã nguồn mượt mà trên hàng triệu máy Android."
      },
      footer: {
        tagline: "Indie Game Studio — Play Without Limits. Chế tác trò chơi di động giàu cá tính từ bản phác thảo đầu tiên đến kho ứng dụng Google Play.",
        linksTitle: "Điều Hướng",
        storeTitle: "Phát Hành Hiện Tại",
        storeNote: "Tất cả sản phẩm của The Call Interactive hiện chỉ phát hành chính thức trên Google Play (CH Play). Hỗ trợ Android 7.1 trở lên.",
        storeBtn: "Truy Cập CH Play Studio",
        copyright: "© 2026 The Call Interactive. Bảo lưu mọi quyền.",
        deployHint: "Trang web tĩnh vận hành trên GitHub Pages — tự động cập nhật sau mỗi lần push lên GitHub."
      },
      lightbox: {
        close: "Đóng",
        prev: "Ảnh trước",
        next: "Ảnh tiếp theo"
      }
    },
    en: {
      nav: {
        about: "Studio",
        games: "Games",
        team: "Team",
        store: "Store"
      },
      ctaStore: "Google Play",
      hero: {
        stamp: "EST. 2026 • INDIE GAME STUDIO • GOOGLE PLAY EXCLUSIVE",
        title: "The Call Interactive",
        motto: "Play Without Limits",
        desc: "An independent mobile game studio pairing classic tactile game-craft with crisp modern Android play. From 3v3 tactical Mecha deck battles to calming art restoration puzzles — every title is live now on Google Play.",
        primaryBtn: "Get Our Games on CH Play",
        secondaryBtn: "Explore 4 Released Titles",
        platformPill: "Android (Google Play) Exclusive • Other Platforms: Coming Soon",
        deckLabel: "FEATURED CARTRIDGE",
        deckPlayBtn: "View on Google Play",
        deckHint: "Switch slots to preview each released title"
      },
      gamesSection: {
        eyebrow: "CARTRIDGE ARCHIVE • OFFICIAL GOOGLE PLAY RELEASES",
        title: "Released Game Catalog",
        subtitle: "Every game is crafted end-to-end by our two-person studio—from core mechanics and progression math to Android runtime optimization.",
        filters: {
          all: "All (4)",
          strategy: "Strategy",
          puzzle: "Puzzle",
          casual: "Casual"
        },
        screenshotsLabel: "In-Game Screenshots (Click to Zoom)",
        downloadBtn: "Get on Google Play",
        freeBadge: "Free • Android 7.1+",
        storeBannerEyebrow: "GOOGLE PLAY DEVELOPER STORE",
        storeBannerTitle: "Browse the Full Catalog on Google Play",
        storeBannerDesc: "Visit the official The Call Interactive developer page on Google Play for updates, patch notes, and upcoming releases.",
        storeBannerBtn: "Open Google Play Developer Page"
      },
      aboutSection: {
        eyebrow: "STUDIO BLUEPRINT • GAME DESIGN & ENGINEERING",
        title: "Our Indie Craftsmanship",
        subtitle: "As a compact two-person studio, we focus on tight gameplay loops, clear visual feedback, and rewarding progression without unnecessary bloat.",
        stats: [
          { value: "04", label: "Released Games" },
          { value: "02", label: "Core Creators" },
          { value: "4.6★", label: "Top Store Rating" },
          { value: "CH Play", label: "Current Platform" }
        ]
      },
      teamSection: {
        eyebrow: "CHARACTER SELECT • THE CREATORS",
        title: "Meet the Two-Person Team",
        subtitle: "One mind shaping rules, progression, and player feel; one engineer turning blueprints into responsive Android builds."
      },
      footer: {
        tagline: "Indie Game Studio — Play Without Limits. Crafting memorable mobile games from paper prototypes to Google Play.",
        linksTitle: "Navigation",
        storeTitle: "Distribution",
        storeNote: "All titles by The Call Interactive are currently published exclusively on Google Play (CH Play) for Android 7.1 and up.",
        storeBtn: "Visit Google Play Store",
        copyright: "© 2026 The Call Interactive. All rights reserved.",
        deployHint: "Hosted on GitHub Pages — updates automatically on every push to GitHub."
      },
      lightbox: {
        close: "Close",
        prev: "Previous screenshot",
        next: "Next screenshot"
      }
    }
  },

  /**
   * Danh sách toàn bộ game trên Google Play của The Call Interactive.
   * Để thêm game mới: copy 1 object và đổi serial, id, title, storeUrl, icon, screenshots.
   */
  games: [
    {
      id: "mecha-battle-cards",
      serial: "CAT-001",
      category: "strategy",
      featured: true,
      title: "Mecha Battle Cards",
      storeUrl: "https://play.google.com/store/apps/details?id=com.thecallinteractive.mechabattlecards_game",
      icon: "https://play-lh.googleusercontent.com/5ViMh8swTQfX4zqoIq7DPE0Md_FjbbPSZ1HFuTYc4T55sgfc_QuLxFLh0FkEXw743_uTsjtBex1egED0h2Fsrw=w240-h480-rw",
      screenshots: [
        "https://play-lh.googleusercontent.com/b1EqexR_3O6YIc2RlfMtb7vbslVDIPxwbvYwkpZPKb7SbLeWoTq3J09vHmaiUb7BbLPupA098lXhSWFNRwn1=w526-h296-rw",
        "https://play-lh.googleusercontent.com/TU3Qbwqi_tU97SuKA-R_xARzkcp91goV6zE4dovACb22qpRBTXb6wbPE0lwFhSGZcgZSuHKjw0ttF0BwU-5cuw=w526-h296-rw",
        "https://play-lh.googleusercontent.com/-gEiaR-YzCxrgSKXaFpFFbKElcTlhx0C-mtfyUwc9SY5krZNznGUcA49Bmu_mKUq6BTeFem56oA5tO-BYM31viw=w526-h296-rw"
      ],
      releaseMeta: "Jul 2026 • v1.1",
      androidReq: "Android 7.1+",
      badge: {
        vi: "★ 4.6 • 500+ Lượt Tải",
        en: "★ 4.6 • 500+ Downloads"
      },
      genreLabel: {
        vi: "Thẻ Bài • Chiến Thuật",
        en: "Card • Strategy"
      },
      tagline: {
        vi: "Thu thập thẻ Mecha, xây dựng bộ bài 20 lá và đối đầu 3v3 kịch tính.",
        en: "Collect Mecha cards, build your deck, and battle in epic 3v3 matches!"
      },
      description: {
        vi: "Game thẻ bài chiến thuật theo lượt 3v3. Triển khai đội hình Mecha, kích hoạt kỹ năng katana, năng lượng, tên lửa để giành trọn 3 sao chiến thắng. Sở hữu 59 thẻ Mecha thuộc 5 độ hiếm, 3 vai trò (Striker, Titan, Vanguard), nâng cấp tới cấp 100 cùng chế độ Chiến Dịch, Xếp Hạng (Rookie → Mythic) và Nhà Máy tài nguyên ngoại tuyến.",
        en: "Turn-based 3v3 Mecha card battler. Deploy squads, unleash signature katana, magic, and missile skills, and collect 59 Mecha cards across 5 rarities and 3 combat roles (Striker, Titan, Vanguard). Upgrade to level 100 with Bonus Cores, climb Ranked from Rookie to Mythic, or clear Campaign bosses."
      },
      features: {
        vi: ["Đối Kháng 3v3", "59 Thẻ Mecha & Fold", "Chiến Dịch & Ranked"],
        en: ["3v3 Tactical Battles", "59 Mecha Cards", "Campaign & Ranked"]
      }
    },
    {
      id: "art-puzzle",
      serial: "CAT-002",
      category: "puzzle",
      featured: false,
      title: "Art Puzzle",
      storeUrl: "https://play.google.com/store/apps/details?id=com.TheCallInteractive.ArtPuzzle",
      icon: "https://play-lh.googleusercontent.com/v2aeuBELJTlY_3nzvT9xi6tUGi1mLfhMlThVYv9DogHfNEBPE-oDgZcVE1wbRhjKIStCkFTbZ0MV8TWHYEtR=w240-h480-rw",
      screenshots: [
        "https://play-lh.googleusercontent.com/Ci997Sw6TtYsv1VHbIaY4lKc7vmL6cyfitVI1ALzua78YFokE1E0aMVi1yJ7z2bErGFcQlbIh3aKD5R9qE_1ow=w526-h296-rw",
        "https://play-lh.googleusercontent.com/BZwdMbpN-1O4rlPRGI1CmbLdxIIdtjeW8c4OBZskUkzOJ71Bq659c5mbv0WuR6a0WB0sdhADGwVdAm5xv-juBw=w526-h296-rw",
        "https://play-lh.googleusercontent.com/JhTuSHnBR9K-9b4-Jg83nJUd-9TZYzrJ8x-Cm9xS4zaemOU5t7Lz2DX03JgPrZEwq7JyPI6izVLlYM1bbxBuhOs=w526-h296-rw"
      ],
      releaseMeta: "Oct 2026 • v1.0",
      androidReq: "Android 7.1+",
      badge: {
        vi: "Mới Phát Hành • 100 Tranh",
        en: "New Release • 100 Artworks"
      },
      genreLabel: {
        vi: "Giải Đố • Nghệ Thuật",
        en: "Puzzle • Art Gallery"
      },
      tagline: {
        vi: "Lấp đầy bảng khối 4×4, mở khóa mảnh ghép và đánh thức bức tranh đang ngủ.",
        en: "The painting is asleep. Fill the cells, unlock the pieces, pull it awake."
      },
      description: {
        vi: "Trò chơi giải đố hai nhịp độc đáo lấy bối cảnh phòng tranh mùa thu, ánh trăng và rừng cây. Nhịp một: xếp khối vào bảng 4×4 để mở khóa mảnh ghép. Nhịp hai: đặt từng mảnh vào bức tranh mờ để phục hồi kiệt tác hoàn chỉnh. Gồm 100 bức tranh, 3 độ khó (Dễ, Thường, Khó) và tính năng lưu tranh về máy.",
        en: "A two-beat hybrid puzzle set in a serene Gallery. Fill the 4×4 block board to unlock picture pieces, then place each piece onto the faint canvas to bring 100 artworks to life. Includes Easy, Normal, and Hard timer modes plus saving finished paintings to your device."
      },
      features: {
        vi: ["100 Bức Tranh", "Xếp Khối + Ghép Tranh", "3 Cấp Độ Khó"],
        en: ["100 Artworks", "Two-Beat Hybrid Loop", "Easy / Normal / Hard"]
      }
    },
    {
      id: "bonk-dog",
      serial: "CAT-003",
      category: "casual",
      featured: false,
      title: "Bonk Dog",
      storeUrl: "https://play.google.com/store/apps/details?id=com.TheCallInteractive.BonkDog",
      icon: "https://play-lh.googleusercontent.com/ZLotluE3THu-FRgg1DCB-Pf2De7M9L9ONcvrhlm8r8uFCysjVFgRoSJvlMd2nhBg7QcrNXt2Wbin-nj-V4hsSAA=w240-h480-rw",
      screenshots: [
        "https://play-lh.googleusercontent.com/gGzvUaMD-r1vcWlXeUhrNjxRPOedI4_zHlIHQbJk3bfQD4BbpzKoyhJomD7oya1gDG-wqtIVDjjb53eLbPg1yQ=w526-h296-rw",
        "https://play-lh.googleusercontent.com/29DCiEcokUoKhsmdXQEvoobSBHRZ7TaKy49iX5mWwMoo1eAn9QlVxPUEYLNGBytS93HLiHtF5sOeqpaq5RGk9Zo=w526-h296-rw",
        "https://play-lh.googleusercontent.com/4Rq4EUzljLw0Kg3PjNKajNo7C1pYxCy80d-JLUIZznKnQYUPo_gaDUzFgOVFM9hA62fcyXuMYaVnuUXTlMkvSMw=w526-h296-rw"
      ],
      releaseMeta: "Oct 2026 • v1.0",
      androidReq: "Android 7.1+",
      badge: {
        vi: "Casual • Merge & Idle",
        en: "Casual • Merge & Idle"
      },
      genreLabel: {
        vi: "Casual • Giải Trí",
        en: "Casual • Action Puzzle"
      },
      tagline: {
        vi: "Nhìn dễ thương vậy thôi — chứ một cú Bonk là dứt điểm gọn gàng.",
        en: "Cute. Then one Bonk. Done."
      },
      description: {
        vi: "Đồng hành cùng chú cún đáng yêu nhưng sở hữu cú 'Bonk' uy lực. Tăng sức mạnh, lao vào các màn chơi đơn nhịp độ nhanh, thu thập và hợp nhất (merge) trang bị để mạnh mẽ hơn sau mỗi trận — đồng thời nhận phần thưởng ngoại tuyến mỗi khi bạn quay lại.",
        en: "Single-player casual action starring a cute pup with a mighty Bonk strike. Power up, charge through stages, collect and merge gear to grow stronger, and claim waiting offline rewards whenever you return."
      },
      features: {
        vi: ["Hợp Nhất Trang Bị", "Cú Đánh Bonk Vui Nhộn", "Quà Treo Máy Offline"],
        en: ["Gear Merge System", "Punchy Bonk Combat", "Offline Rewards"]
      }
    },
    {
      id: "animal-link-evolution",
      serial: "CAT-004",
      category: "puzzle",
      featured: false,
      title: "Animal Link Evolution",
      storeUrl: "https://play.google.com/store/apps/details?id=com.thecallinteractive.animallinkevolution",
      icon: "https://play-lh.googleusercontent.com/-3e3V5CjX_XpousDdqMTAQOH6wLidrjoBe87HghyIOjl00Bf3JARKFn9bXBWzr5nKKQW1pZ_7z-O5GCq56Vr=w240-h480-rw",
      screenshots: [
        "https://play-lh.googleusercontent.com/t_dtt5oroPkaixkxTswqICfegS97x9xMFUnSwc-LzSDNp08rzxpc3KmGmFh20kxFgGQj2Cf8pBbLJfG0HguC=w526-h296-rw",
        "https://play-lh.googleusercontent.com/eJs6ehzIpWphER2mc-wo5RuucRb10kO7lf7urunVYjI6ZRUCDfcal1hUYKAXbU_SBj4tiJmARGPtPF-ZBcQuOA=w526-h296-rw",
        "https://play-lh.googleusercontent.com/BsxUFAtlFfbNBZSD9tgzjGiDzm0_QqnMD5_AdLflrLi4VVYuY10KqnsJCv5vfdF9AlVIOhITNRSCeO4UbHFesA=w526-h296-rw"
      ],
      releaseMeta: "Aug 2026 • v1.0",
      androidReq: "Android 7.1+",
      badge: {
        vi: "100+ Lượt Tải",
        en: "100+ Downloads"
      },
      genreLabel: {
        vi: "Nối Thú • Cổ Điển",
        en: "Tile Match • Classic"
      },
      tagline: {
        vi: "Nối cặp thú dễ thương, màn chơi tăng dần độ khó cùng gợi ý và đảo bảng.",
        en: "Match cute animal pairs! Rising levels, hints and shuffle. Play free."
      },
      description: {
        vi: "Tựa game nối thú cổ điển thân thiện với mọi lứa tuổi. Chọn hai ô thú giống nhau và nối chúng bằng đường thẳng tối đa 2 góc rẽ để dọn sạch bàn cờ. Trang bị hệ thống tim hồi sinh, công cụ Gợi Ý (Hint) và Đảo Ô (Shuffle) cùng đồ họa sáng sủa mượt mà.",
        en: "Classic tile-matching puzzle for all ages. Connect identical animal tiles with paths of up to two turns to clear the board. Features progressively challenging levels, hearts to keep going, and Hint & Shuffle helpers."
      },
      features: {
        vi: ["Lối Chơi Nối Cặp 2 Góc", "Gợi Ý & Đảo Bảng", "Độ Khó Tăng Tiến"],
        en: ["Classic 2-Turn Link", "Hint & Shuffle Tools", "Progressive Stages"]
      }
    }
  ],

  /**
   * 3 trụ cột thiết kế của studio (hiển thị ở phần #about).
   */
  pillars: [
    {
      num: "01",
      title: {
        vi: "Ý Tưởng Độc Đáo",
        en: "Distinct Core Hooks"
      },
      desc: {
        vi: "Từ cơ chế ghép khối mở tranh trong Art Puzzle đến đấu trường thẻ Mecha 3v3, mỗi dự án đều bắt đầu bằng một vòng lặp gameplay có bản sắc riêng.",
        en: "From two-beat painting restoration in Art Puzzle to 3v3 Mecha deck synergy, every project starts with a memorable core loop."
      }
    },
    {
      num: "02",
      title: {
        vi: "Cân Bằng & Nhịp Chơi",
        en: "Balanced Progression"
      },
      desc: {
        vi: "Từng độ hiếm thẻ bài, thời gian đếm ngược hay phần thưởng ngoại tuyến đều được tinh chỉnh kỹ để người chơi luôn cảm thấy công bằng và cuốn hút.",
        en: "Every card rarity, countdown timer, and offline factory reward is tuned so progression feels fair, crisp, and satisfying."
      }
    },
    {
      num: "03",
      title: {
        vi: "Tối Ưu Cho Di Động",
        en: "Built for Android"
      },
      desc: {
        vi: "Nhẹ máy, thao tác chạm nhạy, giao diện rõ ràng trên mọi kích thước màn hình Android — sẵn sàng chơi ngay ở bất cứ đâu.",
        en: "Lightweight builds, responsive touch controls, and clean UI across Android devices from 7.1 and up."
      }
    }
  ],

  /**
   * Đội ngũ The Call Interactive.
   * Ghi chú: Bạn có thể thêm tên riêng vào trường `name` bất kỳ lúc nào rồi push lên GitHub.
   */
  team: [
    {
      id: "player-01",
      playerSlot: "PLAYER 01",
      role: {
        vi: "Game Designer",
        en: "Game Designer"
      },
      name: {
        vi: "Nhà Thiết Kế Trò Chơi",
        en: "Lead Game Designer"
      },
      photo: "assets/team/game-designer.png",
      photoPosition: "45% 20%",
      classTag: {
        vi: "Hệ Thống • Cân Bằng • Trải Nghiệm",
        en: "Systems • Balance • Player Experience"
      },
      bio: {
        vi: "Người phác thảo luật chơi, xây dựng hệ thống 59 thẻ Mecha, thiết kế nhịp độ từng màn giải đố và giữ cho cảm giác tương tác luôn cuốn hút từ phút đầu tiên.",
        en: "Architect of core game rules, the 59-card Mecha ecosystem, puzzle pacing, and moment-to-moment player feel across every release."
      },
      stats: [
        { label: { vi: "Thiết Kế Hệ Thống", en: "Game Systems" }, value: 94 },
        { label: { vi: "Cân Bằng & Màn Chơi", en: "Level & Balance" }, value: 91 },
        { label: { vi: "Định Hướng Sáng Tạo", en: "Creative Direction" }, value: 95 }
      ]
    },
    {
      id: "player-02",
      playerSlot: "PLAYER 02",
      role: {
        vi: "Game Developer",
        en: "Game Developer"
      },
      name: {
        vi: "Lập Trình Viên Game",
        en: "Lead Game Developer"
      },
      photo: "assets/team/game-developer.png",
      photoPosition: "55% 22%",
      classTag: {
        vi: "Kiến Trúc • Engine • Tối Ưu Android",
        en: "Architecture • Engine • Android Builds"
      },
      bio: {
        vi: "Người hiện thực hóa toàn bộ ý tưởng thành sản phẩm chạy mượt trên Android: từ logic chiến đấu theo lượt, hiệu ứng kéo thả bảng ghép tranh tới đóng gói phát hành trên CH Play.",
        en: "Turns every design spec into a responsive Android build—engineering turn-based combat logic, tactile drag-and-drop puzzles, and Google Play releases."
      },
      stats: [
        { label: { vi: "Lập Trình Gameplay", en: "Gameplay Code" }, value: 95 },
        { label: { vi: "Kiến Trúc & Engine", en: "Engine & Systems" }, value: 92 },
        { label: { vi: "Tối Ưu Di Động", en: "Mobile Optimization" }, value: 93 }
      ]
    }
  ]
};
