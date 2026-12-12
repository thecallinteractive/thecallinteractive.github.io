/**
 * Verified Google Play catalog data for The Call Interactive.
 * To add a new game: append an object to this array and git push.
 */
(function () {
  "use strict";

  window.TCI.data.games = [
    {
      id: "mecha-battle-cards",
      serial: "CAT-001",
      category: "strategy",
      featured: true,
      title: "Mecha Battle Cards",
      theme: {
        accent: "#FF4D3D",
        accent2: "#FFB02E",
        glow: "rgba(255, 77, 61, 0.28)",
        glow2: "rgba(255, 176, 46, 0.16)",
        rgb: "255, 77, 61",
        code: "MECHA // 3V3 TACTICS"
      },
      storePlatform: "google-play",
      storeUrl:
        "https://play.google.com/store/apps/details?id=com.thecallinteractive.mechabattlecards_game",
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
        vi: "Thu thập thẻ Mecha, xây bộ bài 20 lá và đối đầu 3v3 kịch tính.",
        en: "Collect Mecha cards, build your 20-card deck, and battle 3v3!"
      },
      description: {
        vi: "Game thẻ bài chiến thuật theo lượt 3v3 ('Build. Upgrade. Dominate.'). Người chơi triển khai 3 thẻ Mecha mỗi lượt, kích hoạt kỹ năng katana, năng lượng hay tên lửa để cân bằng công thủ và giành trọn 3 sao chiến thắng.",
        en: "Turn-based 3v3 Mecha card battler ('Build. Upgrade. Dominate.'). Deploy 3 Mecha cards per round, trigger signature katana, energy, and missile skills, and earn up to 3 stars per victory."
      },
      features: {
        vi: ["Đối Kháng 3v3", "59 Thẻ Mecha", "Chiến Dịch & Ranked"],
        en: ["3v3 Tactical Battles", "59 Mecha Cards", "Campaign & Ranked"]
      },
      gameplaySteps: {
        vi: [
          {
            num: "01",
            title: "Xây Bộ Bài 20 Lá",
            desc: "Kết hợp 59 thẻ Mecha thuộc 3 vai trò (Striker, Titan, Vanguard) và 5 độ hiếm."
          },
          {
            num: "02",
            title: "Triển Khai 3v3 Theo Lượt",
            desc: "Chọn 3 Mecha ra trận mỗi hiệp, căn thời điểm tung chiêu để khắc chế đối thủ."
          },
          {
            num: "03",
            title: "Nâng Cấp & Leo Hạng",
            desc: "Nâng cấp thẻ tới cấp 100, gắn Bonus Core, mở gói thẻ và vận hành Nhà Máy offline."
          }
        ],
        en: [
          {
            num: "01",
            title: "Build a 20-Card Deck",
            desc: "Combine 59 Mecha cards across 3 combat roles (Striker, Titan, Vanguard) and 5 rarities."
          },
          {
            num: "02",
            title: "Battle 3v3 by Turn",
            desc: "Deploy 3 Mechas per round and balance offense, defense, and skill synergy."
          },
          {
            num: "03",
            title: "Upgrade & Climb Ranked",
            desc: "Level cards up to 100 with Fold & Bonus Cores, open packs, and run the idle Factory."
          }
        ]
      },
      featureDetails: {
        vi: [
          {
            title: "59 Thẻ Mecha & 5 Độ Hiếm",
            desc: "Từ Common, Rare, Super Rare đến Legendary và Ultra Rare với nâng cấp Fold."
          },
          {
            title: "Hai Chế Độ: Chiến Dịch & Ranked",
            desc: "Chinh phục các chương đấu trùm hoặc leo bảng xếp hạng từ Rookie lên Mythic."
          },
          {
            title: "Nhà Máy Tài Nguyên Offline",
            desc: "Sản xuất tài nguyên tự động ngay cả khi bạn không mở game, kèm nhiệm vụ hằng ngày."
          },
          {
            title: "Tùy Biến Chiến Thuật Sâu",
            desc: "Trang bị Bonus Core và tinh chỉnh đội hình 20 lá cho nhiều phong cách đánh."
          }
        ],
        en: [
          {
            title: "59 Mecha Cards & 5 Rarities",
            desc: "Collect Common through Ultra Rare Mechas and power them up with Fold upgrades."
          },
          {
            title: "Campaign & Ranked Modes",
            desc: "Clear story chapters with boss fights or compete from Rookie up to Mythic rank."
          },
          {
            title: "Offline Resource Factory",
            desc: "Generate upgrade resources passively alongside daily, login, and supply missions."
          },
          {
            title: "Deep Deck Synergy",
            desc: "Equip Bonus Cores and tailor 20-card decks around Striker, Titan, and Vanguard roles."
          }
        ]
      },
      specs: {
        vi: [
          { k: "Nhà Phát Triển", v: "The Call Interactive" },
          { k: "Phiên Bản", v: "1.1" },
          { k: "Phát Hành", v: "27/07/2026" },
          { k: "Cập Nhật", v: "19/11/2026" },
          { k: "Yêu Cầu Android", v: "7.1 trở lên" },
          { k: "Đánh Giá CH Play", v: "4.6★ (500+ lượt tải)" },
          { k: "Phân Loại Tuổi", v: "3+ (Mọi lứa tuổi)" },
          { k: "Hình Thức", v: "Miễn phí • Có quảng cáo & IAP" }
        ],
        en: [
          { k: "Developer", v: "The Call Interactive" },
          { k: "Version", v: "1.1" },
          { k: "Released", v: "Jul 27, 2026" },
          { k: "Updated", v: "Nov 19, 2026" },
          { k: "Requires Android", v: "7.1 and up" },
          { k: "Google Play Rating", v: "4.6★ (500+ downloads)" },
          { k: "Content Rating", v: "Rated for 3+" },
          { k: "Monetization", v: "Free • Contains ads & IAP" }
        ]
      }
    },

    {
      id: "art-puzzle",
      serial: "CAT-002",
      category: "puzzle",
      featured: false,
      title: "Art Puzzle",
      theme: {
        accent: "#5B8CFF",
        accent2: "#F5C469",
        glow: "rgba(91, 140, 255, 0.28)",
        glow2: "rgba(245, 196, 105, 0.18)",
        rgb: "91, 140, 255",
        code: "GALLERY // 100 CANVAS"
      },
      storePlatform: "google-play",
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
        vi: "Lấp bảng khối 4×4, mở mảnh ghép và đánh thức bức tranh đang ngủ.",
        en: "The painting is asleep. Fill the cells, unlock the pieces, pull it awake."
      },
      description: {
        vi: "Trò chơi giải đố hai nhịp độc đáo lấy bối cảnh phòng tranh (lá thu, ánh trăng, suối rừng, cáo, thỏ, cầu vồng). Hoàn thành mỗi bức tranh để mở khóa màn chơi sâu hơn và lưu tác phẩm về thiết bị.",
        en: "A calming two-beat puzzle game set in an art gallery of autumn leaves, moonlight, forest streams, foxes, and rabbits. Restore paintings piece by piece and save completed works to your device."
      },
      features: {
        vi: ["100 Bức Tranh", "Xếp Khối + Ghép Tranh", "3 Cấp Độ Khó"],
        en: ["100 Artworks", "Two-Beat Hybrid Loop", "Easy / Normal / Hard"]
      },
      gameplaySteps: {
        vi: [
          {
            num: "01",
            title: "Xếp Khối Bảng 4×4",
            desc: "Kéo các khối nhỏ vào ô trống để lấp đầy bảng và nhận mảnh ghép tranh."
          },
          {
            num: "02",
            title: "Đặt Mảnh Lên Tranh Mờ",
            desc: "Chuyển sang khung tranh và ghép từng mảnh đúng vị trí để đánh thức màu sắc."
          },
          {
            num: "03",
            title: "Hoàn Thiện & Lưu Tranh",
            desc: "Thử thách ở 3 mức độ Dễ, Thường, Khó và lưu lại bức tranh hoàn chỉnh."
          }
        ],
        en: [
          {
            num: "01",
            title: "Fill the 4×4 Board",
            desc: "Drag small block shapes into empty cells to unlock jigsaw pieces."
          },
          {
            num: "02",
            title: "Restore the Canvas",
            desc: "Place unlocked pieces onto the faint painting until the artwork wakes up."
          },
          {
            num: "03",
            title: "Save Your Gallery",
            desc: "Play Easy, Normal, or Hard timer modes and download finished art to your device."
          }
        ]
      },
      featureDetails: {
        vi: [
          {
            title: "Thư Viện 100 Bức Tranh",
            desc: "Đa dạng chủ đề thiên nhiên, động vật và phong cảnh nghệ thuật dịu mắt."
          },
          {
            title: "Cơ Chế Hai Nhịp Độc Đáo",
            desc: "Kết hợp tư duy xếp khối với sự thư giãn của trò ghép tranh cổ điển."
          },
          {
            title: "3 Mức Độ Khó & +60s Tiếp Tục",
            desc: "Tăng độ dày mảnh ghép và áp lực thời gian dần đều qua các màn sâu."
          },
          {
            title: "Lưu Tiến Độ & Đa Ngôn Ngữ",
            desc: "Tự động lưu màn đang chơi, bật/tắt nhạc nền và đổi ngôn ngữ linh hoạt."
          }
        ],
        en: [
          {
            title: "100 Hand-Curated Paintings",
            desc: "Progress through a cozy Gallery featuring serene forests, wildlife, and night skies."
          },
          {
            title: "Block + Jigsaw Hybrid",
            desc: "Switches smoothly between block-filling strategy and satisfying canvas restoration."
          },
          {
            title: "Easy, Normal & Hard Modes",
            desc: "Tighter countdown timers and denser piece layouts with +60s rewarded continue."
          },
          {
            title: "Save Art & Progress",
            desc: "Export finished paintings to your phone and pause/resume anytime."
          }
        ]
      },
      specs: {
        vi: [
          { k: "Nhà Phát Triển", v: "The Call Interactive" },
          { k: "Phiên Bản", v: "1.0" },
          { k: "Phát Hành", v: "20/10/2026" },
          { k: "Cập Nhật", v: "20/10/2026" },
          { k: "Yêu Cầu Android", v: "7.1 trở lên" },
          { k: "Lượt Tải", v: "10+" },
          { k: "Phân Loại Tuổi", v: "3+ (Mọi lứa tuổi)" },
          { k: "Hình Thức", v: "Miễn phí • Có quảng cáo" }
        ],
        en: [
          { k: "Developer", v: "The Call Interactive" },
          { k: "Version", v: "1.0" },
          { k: "Released", v: "Oct 20, 2026" },
          { k: "Updated", v: "Oct 20, 2026" },
          { k: "Requires Android", v: "7.1 and up" },
          { k: "Downloads", v: "10+" },
          { k: "Content Rating", v: "Rated for 3+" },
          { k: "Monetization", v: "Free • Contains ads" }
        ]
      }
    },

    {
      id: "bonk-dog",
      serial: "CAT-003",
      category: "casual",
      featured: false,
      title: "Bonk Dog",
      theme: {
        accent: "#FF8A2B",
        accent2: "#FF4F8B",
        glow: "rgba(255, 138, 43, 0.28)",
        glow2: "rgba(255, 79, 139, 0.16)",
        rgb: "255, 138, 43",
        code: "ARCADE // ONE-HIT BONK"
      },
      storePlatform: "google-play",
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
        vi: "Game giải trí chơi đơn xoay quanh chú cún đáng yêu sở hữu cú 'Bonk' cực mạnh. Tăng sức mạnh, xông vào màn chơi, thu thập và hợp nhất trang bị để mạnh hơn qua từng ải cùng quà thưởng ngoại tuyến.",
        en: "Single-player casual game starring a cute pup with a heavy hit. Power up, charge into each stage, defeat foes with punchy Bonk strikes, merge gear, and collect offline rewards."
      },
      features: {
        vi: ["Hợp Nhất Trang Bị", "Cú Đánh Bonk Uy Lực", "Quà Treo Máy Offline"],
        en: ["Gear Merge System", "Punchy Bonk Combat", "Offline Rewards"]
      },
      gameplaySteps: {
        vi: [
          {
            num: "01",
            title: "Tích Lực & Lao Vào Ải",
            desc: "Điều khiển chú cún lao lên và tung cú Bonk hạ gục kẻ địch chắn đường."
          },
          {
            num: "02",
            title: "Thu Thập & Merge Đồ",
            desc: "Ghép hai trang bị cùng cấp để nâng bậc sức mạnh tức thì."
          },
          {
            num: "03",
            title: "Nhận Quà Offline",
            desc: "Quay lại bất kỳ lúc nào để nhận tài nguyên tích lũy sẵn và đi tiếp."
          }
        ],
        en: [
          {
            num: "01",
            title: "Charge & Bonk",
            desc: "Power up the cute pup and clear stage enemies with decisive Bonk hits."
          },
          {
            num: "02",
            title: "Collect & Merge Gear",
            desc: "Combine matching gear pieces to unlock higher-tier equipment stats."
          },
          {
            num: "03",
            title: "Claim Offline Rewards",
            desc: "Step away anytime and return to waiting offline progression loot."
          }
        ]
      },
      featureDetails: {
        vi: [
          {
            title: "Nhịp Chơi Nhanh Gọn",
            desc: "Mỗi màn chơi vừa vặn cho vài phút giải trí nhanh trên điện thoại."
          },
          {
            title: "Hệ Thống Merge Trang Bị",
            desc: "Càng ghép nhiều, trang bị càng mạnh giúp vượt các ải khó dễ dàng hơn."
          },
          {
            title: "Tạo Hình Hài Hước Dễ Thương",
            desc: "Phong cách nhân vật vui nhộn, hiệu ứng va chạm đã mắt."
          },
          {
            title: "Tích Lũy Quà Khi Nghỉ Ngơi",
            desc: "Không bị bỏ lỡ tiến độ nhờ phần thưởng offline chờ sẵn."
          }
        ],
        en: [
          {
            title: "Bite-Sized Single-Player Runs",
            desc: "Designed for quick, punchy mobile sessions whenever you have a spare minute."
          },
          {
            title: "Satisfying Gear Merging",
            desc: "Combine loot drops into stronger weapons and armor to scale power fast."
          },
          {
            title: "Playful Visual Personality",
            desc: "Charming pup animations paired with comic-style Bonk impact."
          },
          {
            title: "Idle-Friendly Progression",
            desc: "Offline rewards keep your upgrade loop moving between play sessions."
          }
        ]
      },
      specs: {
        vi: [
          { k: "Nhà Phát Triển", v: "The Call Interactive" },
          { k: "Phiên Bản", v: "1.0" },
          { k: "Phát Hành", v: "11/10/2026" },
          { k: "Cập Nhật", v: "15/10/2026" },
          { k: "Yêu Cầu Android", v: "7.1 trở lên" },
          { k: "Lượt Tải", v: "10+" },
          { k: "Phân Loại Tuổi", v: "3+ (Mọi lứa tuổi)" },
          { k: "Hình Thức", v: "Miễn phí • Có quảng cáo & IAP" }
        ],
        en: [
          { k: "Developer", v: "The Call Interactive" },
          { k: "Version", v: "1.0" },
          { k: "Released", v: "Oct 11, 2026" },
          { k: "Updated", v: "Oct 15, 2026" },
          { k: "Requires Android", v: "7.1 and up" },
          { k: "Downloads", v: "10+" },
          { k: "Content Rating", v: "Rated for 3+" },
          { k: "Monetization", v: "Free • Contains ads & IAP" }
        ]
      }
    },

    {
      id: "animal-link-evolution",
      serial: "CAT-004",
      category: "puzzle",
      featured: false,
      title: "Animal Link Evolution",
      theme: {
        accent: "#2EE69A",
        accent2: "#4FD1FF",
        glow: "rgba(46, 230, 154, 0.25)",
        glow2: "rgba(79, 209, 255, 0.16)",
        rgb: "46, 230, 154",
        code: "CLASSIC // TILE LINK"
      },
      storePlatform: "google-play",
      storeUrl:
        "https://play.google.com/store/apps/details?id=com.thecallinteractive.animallinkevolution",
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
        vi: "Nối cặp thú dễ thương! Màn chơi tăng dần, hỗ trợ gợi ý và đảo bảng.",
        en: "Match cute animal pairs! Rising levels, hints and shuffle. Play free."
      },
      description: {
        vi: "Trò chơi nối thú quen thuộc được tinh chỉnh mượt mà cho di động. Chọn hai ô thú giống nhau và nối bằng đường đi tối đa 2 góc rẽ để dọn sạch toàn bộ bàn cờ.",
        en: "A clean, approachable animal tile-matching puzzle for all ages. Connect two identical animal tiles with a path of at most two turns to clear the board."
      },
      features: {
        vi: ["Nối Cặp Tối Đa 2 Góc", "Gợi Ý & Đảo Ô", "Độ Khó Tăng Tiến"],
        en: ["Max 2-Turn Link", "Hint & Shuffle", "Rising Difficulty"]
      },
      gameplaySteps: {
        vi: [
          {
            num: "01",
            title: "Tìm Hai Ô Thú Giống Nhau",
            desc: "Quan sát bàn cờ và chọn cặp hình thú tương đồng có đường nối thông thoáng."
          },
          {
            num: "02",
            title: "Nối Đường Tối Đa 2 Khúc Rẽ",
            desc: "Xóa sạch mọi cặp ô trước khi hết thời gian để mở khóa màn kế tiếp."
          },
          {
            num: "03",
            title: "Dùng Gợi Ý, Đảo Ô & Tim",
            desc: "Tận dụng Hint, Shuffle khi bế tắc và dùng tim để tiếp tục màn chơi."
          }
        ],
        en: [
          {
            num: "01",
            title: "Spot Matching Pairs",
            desc: "Scan the board for identical cute animal tiles with a clear route between them."
          },
          {
            num: "02",
            title: "Link Within Two Turns",
            desc: "Clear every tile on the board to advance through escalating stages."
          },
          {
            num: "03",
            title: "Use Helpers Wisely",
            desc: "Trigger Hints or Shuffle when stuck, and spend hearts to continue after a miss."
          }
        ]
      },
      featureDetails: {
        vi: [
          {
            title: "Luật Chơi Cổ Điển Dễ Tiếp Cận",
            desc: "Phù hợp cho cả người mới lẫn người yêu thích dòng game nối thú lâu năm."
          },
          {
            title: "Trợ Giúp Gợi Ý & Đảo Bảng",
            desc: "Không bao giờ kẹt lâu nhờ hai công cụ hỗ trợ trực quan ngay trên màn hình."
          },
          {
            title: "Hệ Thống Tim Tiếp Tục",
            desc: "Cho phép giữ nhịp chơi khi lỡ hết giờ ở những bàn nhiều ô."
          },
          {
            title: "Đồ Họa Sáng Rõ Mọi Lứa Tuổi",
            desc: "Biểu tượng thú cưng rõ nét, dễ phân biệt trên màn hình điện thoại."
          }
        ],
        en: [
          {
            title: "Classic All-Ages Appeal",
            desc: "Intuitive ruleset anyone can pick up within seconds."
          },
          {
            title: "Hint & Shuffle Power-Ups",
            desc: "Keep momentum flowing through tricky late-game boards."
          },
          {
            title: "Heart Continue System",
            desc: "Gives players another shot at tough stages without restarting from scratch."
          },
          {
            title: "Crisp Readable Icons",
            desc: "High-contrast animal tiles built for comfortable mobile visibility."
          }
        ]
      },
      specs: {
        vi: [
          { k: "Nhà Phát Triển", v: "The Call Interactive" },
          { k: "Phiên Bản", v: "1.0" },
          { k: "Phát Hành", v: "25/08/2026" },
          { k: "Cập Nhật", v: "17/10/2026" },
          { k: "Yêu Cầu Android", v: "7.1 trở lên" },
          { k: "Lượt Tải", v: "100+" },
          { k: "Phân Loại Tuổi", v: "3+ (Mọi lứa tuổi)" },
          { k: "Hình Thức", v: "Miễn phí • Có quảng cáo & IAP" }
        ],
        en: [
          { k: "Developer", v: "The Call Interactive" },
          { k: "Version", v: "1.0" },
          { k: "Released", v: "Aug 25, 2026" },
          { k: "Updated", v: "Oct 17, 2026" },
          { k: "Requires Android", v: "7.1 and up" },
          { k: "Downloads", v: "100+" },
          { k: "Content Rating", v: "Rated for 3+" },
          { k: "Monetization", v: "Free • Contains ads & IAP" }
        ]
      }
    }
  ];
})();
