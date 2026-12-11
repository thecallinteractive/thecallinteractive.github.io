/**
 * Studio blueprint, scoreboard stats, 2026 timeline, and platform details.
 */
(function () {
  "use strict";

  window.TCI.data.about = {
    stats: {
      vi: [
        { value: "04", label: "Tựa Game Đã Ra Mắt" },
        { value: "02", label: "Thành Viên Cốt Lõi" },
        { value: "4.6★", label: "Đánh Giá Cao Nhất" },
        { value: "CH Play", label: "Nền Tảng Hiện Tại" }
      ],
      en: [
        { value: "04", label: "Released Titles" },
        { value: "02", label: "Core Creators" },
        { value: "4.6★", label: "Top Store Rating" },
        { value: "CH Play", label: "Current Platform" }
      ]
    },

    pillars: [
      {
        num: "01",
        title: { vi: "Ý Tưởng Độc Đáo", en: "Distinct Core Hooks" },
        desc: {
          vi: "Từ cơ chế ghép khối mở tranh trong Art Puzzle đến đấu trường thẻ Mecha 3v3, mỗi dự án đều có một vòng lặp gameplay dễ nhớ.",
          en: "From two-beat painting restoration in Art Puzzle to 3v3 Mecha deck battles, every game starts with a crisp core hook."
        }
      },
      {
        num: "02",
        title: { vi: "Cân Bằng & Nhịp Chơi", en: "Balanced Progression" },
        desc: {
          vi: "Từng độ hiếm thẻ bài, thời gian đếm ngược hay phần thưởng offline đều được tinh chỉnh để người chơi luôn thấy hào hứng.",
          en: "Every card rarity, stage timer, and offline reward is tuned for fair, engaging progression."
        }
      },
      {
        num: "03",
        title: { vi: "Tối Ưu Cho Di Động", en: "Built for Android" },
        desc: {
          vi: "Dung lượng gọn nhẹ, thao tác chạm nhạy và giao diện rõ ràng trên mọi kích thước màn hình Android 7.1 trở lên.",
          en: "Lightweight builds, responsive touch controls, and crisp readability across Android 7.1+ screens."
        }
      }
    ],

    timeline: [
      {
        date: "27 / 07 / 2026",
        title: { vi: "Phát Hành Mecha Battle Cards", en: "Mecha Battle Cards Launches" },
        desc: {
          vi: "Tựa game thẻ bài chiến thuật 3v3 đầu tiên của studio lên kệ Google Play.",
          en: "Our flagship 3v3 Mecha tactical card battler debuts on Google Play."
        }
      },
      {
        date: "25 / 08 / 2026",
        title: { vi: "Ra Mắt Animal Link Evolution", en: "Animal Link Evolution Releases" },
        desc: {
          vi: "Mang thể loại nối thú cổ điển trở lại với giao diện sáng sủa, đạt hơn 100 lượt tải.",
          en: "Brings classic 2-turn animal pair matching to Android with 100+ downloads."
        }
      },
      {
        date: "11 / 10 / 2026",
        title: { vi: "Ra Mắt Bonk Dog", en: "Bonk Dog Releases" },
        desc: {
          vi: "Trải nghiệm casual hài hước kết hợp cơ chế merge trang bị và thưởng ngoại tuyến.",
          en: "Introduces bite-sized arcade action with gear merging and offline rewards."
        }
      },
      {
        date: "20 / 10 / 2026",
        title: { vi: "Phát Hành Art Puzzle", en: "Art Puzzle Releases" },
        desc: {
          vi: "Giải đố hai nhịp độc đáo với thư viện 100 bức tranh và 3 chế độ thời gian.",
          en: "Launches our two-beat block & jigsaw art restoration game with 100 artworks."
        }
      },
      {
        date: "19 / 11 / 2026",
        title: { vi: "Mecha Battle Cards v1.1", en: "Mecha Battle Cards v1.1 Update" },
        desc: {
          vi: "Bản cập nhật lớn củng cố Ranked, cân bằng thẻ bài và đạt mức đánh giá 4.6★.",
          en: "Major update refining Ranked play and card balance, reaching a 4.6★ store rating."
        }
      }
    ],

    platforms: {
      vi: [
        {
          title: "Hiện Tại: Google Play (CH Play)",
          desc: "Toàn bộ 4 tựa game của The Call Interactive hiện mới chỉ phát hành chính thức trên CH Play cho thiết bị Android 7.1 trở lên.",
          ctaLabel: "Mở Trang CH Play Studio",
          ctaUrl: "https://play.google.com/store/apps/dev?id=5065323969965213705"
        },
        {
          title: "Cập Nhật Tự Động Qua GitHub",
          desc: "Website vận hành trực tiếp bằng mã nguồn tĩnh trên GitHub Pages (nhánh main). Mỗi lần chỉnh sửa dữ liệu trong thư mục js/data/ và bấm git push, trang web sẽ tự cập nhật.",
          ctaLabel: "Xem Kho Game",
          ctaUrl: "games.html"
        }
      ],
      en: [
        {
          title: "Current: Google Play (CH Play)",
          desc: "All 4 titles by The Call Interactive are currently published exclusively on Google Play for Android 7.1 and up.",
          ctaLabel: "Open Google Play Store",
          ctaUrl: "https://play.google.com/store/apps/dev?id=5065323969965213705"
        },
        {
          title: "Auto-Updated via GitHub Push",
          desc: "This static site deploys directly on GitHub Pages (main branch). Edit any module in js/data/ and push to GitHub to update the live website automatically.",
          ctaLabel: "Browse Games",
          ctaUrl: "games.html"
        }
      ]
    }
  };
})();
