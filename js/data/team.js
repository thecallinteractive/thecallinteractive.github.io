/**
 * Team members & two-person studio workflow data.
 * Tip: Fill in personal names in `name` anytime and git push.
 */
(function () {
  "use strict";

  window.TCI.data.team = {
    members: [
      {
        id: "player-01",
        playerSlot: "PLAYER 01",
        accent: "#FF5238",
        accent2: "#FFB02E",
        accentRgb: "255, 82, 56",
        role: {
          vi: "Game Designer",
          en: "Game Designer"
        },
        name: {
          vi: "NongNong",
          en: "NongNong"
        },
        photo: "assets/team/game-designer.png",
        photoPosition: "45% 20%",
        classTag: {
          vi: "Hệ Thống • Cân Bằng • Trải Nghiệm",
          en: "Systems • Balance • Player Feel"
        },
        bio: {
          vi: "Phụ trách toàn bộ ý tưởng lõi, thiết kế luật chơi, hệ thống thẻ bài & độ khó màn chơi, đảm bảo mỗi tựa game đều dễ hiểu nhưng có chiều sâu.",
          en: "Shapes core game hooks, rulesets, card and puzzle balance, and player progression so every title is approachable yet rewarding."
        },
        skills: [
          { label: { vi: "Game Systems & Mechanics", en: "Game Systems & Mechanics" }, value: 94 },
          { label: { vi: "Level & Balance Design", en: "Level & Balance Design" }, value: 91 },
          { label: { vi: "Creative & UX Direction", en: "Creative & UX Direction" }, value: 95 }
        ],
        credits: [
          {
            gameId: "mecha-battle-cards",
            gameTitle: "Mecha Battle Cards",
            role: { vi: "Hệ thống 59 thẻ & cân bằng 3v3", en: "59-card system & 3v3 balance" }
          },
          {
            gameId: "art-puzzle",
            gameTitle: "Art Puzzle",
            role: { vi: "Luật giải đố 2 nhịp & 100 tranh", en: "Two-beat loop & 100-stage pacing" }
          },
          {
            gameId: "bonk-dog",
            gameTitle: "Bonk Dog",
            role: { vi: "Vòng lặp merge & nhịp chơi nhanh", en: "Merge loop & arcade pacing" }
          },
          {
            gameId: "animal-link-evolution",
            gameTitle: "Animal Link Evolution",
            role: { vi: "Đường cong độ khó & trợ giúp", en: "Difficulty curve & helper balance" }
          }
        ]
      },
      {
        id: "player-02",
        playerSlot: "PLAYER 02",
        accent: "#5B8CFF",
        accent2: "#2EE69A",
        accentRgb: "91, 140, 255",
        role: {
          vi: "Game Developer",
          en: "Game Developer"
        },
        name: {
          vi: "LaOcH",
          en: "LaOcH"
        },
        photo: "assets/team/game-developer.png",
        photoPosition: "55% 22%",
        classTag: {
          vi: "Kiến Trúc • Engine • Phát Hành CH Play",
          en: "Architecture • Engine • Android Builds"
        },
        bio: {
          vi: "Phụ trách lập trình gameplay, kiến trúc engine, tối ưu hiệu năng cho Android 7.1+ và đóng gói, cập nhật sản phẩm lên Google Play.",
          en: "Engineers gameplay logic, engine architecture, Android 7.1+ optimization, and production Google Play releases."
        },
        skills: [
          { label: { vi: "Gameplay Programming", en: "Gameplay Programming" }, value: 95 },
          { label: { vi: "Engine & Architecture", en: "Engine & Architecture" }, value: 92 },
          { label: { vi: "Mobile Optimization", en: "Mobile Optimization" }, value: 93 }
        ],
        credits: [
          {
            gameId: "mecha-battle-cards",
            gameTitle: "Mecha Battle Cards",
            role: { vi: "Logic 3v3, Ranked & Factory offline", en: "3v3 combat, Ranked & offline Factory" }
          },
          {
            gameId: "art-puzzle",
            gameTitle: "Art Puzzle",
            role: { vi: "Kéo thả khối 4×4 & lưu tranh", en: "4×4 drag-drop & canvas export" }
          },
          {
            gameId: "bonk-dog",
            gameTitle: "Bonk Dog",
            role: { vi: "Chiến đấu, merge & thưởng offline", en: "Combat, merge & offline rewards" }
          },
          {
            gameId: "animal-link-evolution",
            gameTitle: "Animal Link Evolution",
            role: { vi: "Thuật toán tìm đường 2 góc", en: "2-turn pathfinding & board engine" }
          }
        ]
      }
    ],

    workflow: [
      {
        num: "01",
        title: { vi: "Phác Thảo & Luật Chơi", en: "Prototype & Rules" },
        desc: {
          vi: "Game Designer dựng nguyên mẫu cơ chế cốt lõi, thông số cân bằng và trải nghiệm chạm trên giấy & bản dựng thử.",
          en: "The Game Designer drafts core mechanics, progression math, and touch ergonomics."
        }
      },
      {
        num: "02",
        title: { vi: "Lập Trình & Tối Ưu", en: "Build & Optimize" },
        desc: {
          vi: "Game Developer xây dựng hệ thống gameplay hoàn chỉnh, kiểm thử mượt mà trên các thiết bị Android 7.1+.",
          en: "The Game Developer implements responsive gameplay, UI polish, and Android 7.1+ tuning."
        }
      },
      {
        num: "03",
        title: { vi: "Phát Hành Lên CH Play", en: "Ship to CH Play" },
        desc: {
          vi: "Cùng tinh chỉnh, đóng gói bản phát hành chính thức trên Google Play Store và lắng nghe phản hồi người chơi.",
          en: "Together we polish, publish to Google Play, and iterate from player feedback."
        }
      }
    ]
  };
})();
