# The Call Interactive — Official Studio Website

Trang web đa trang (multi-page) theo phong cách **Vintage Indie Game Studio** giới thiệu **The Call Interactive** (*"Play Without Limits"*), toàn bộ sản phẩm trên Google Play (CH Play) và đội ngũ sáng lập.

## Kiến Trúc Đa Trang & Chia Nhỏ Thành Phần

### 5 Trang Độc Lập (Dễ Nhìn, Không Nhồi Nhét)
- `index.html` — **Trang Chủ**: Hero + Bộ chọn băng game 01–04, 4 thẻ tóm tắt game nhanh và lối tắt sang Đội Ngũ / Về Studio.
- `games.html` — **Kho Game**: Bộ lọc thể loại (`Tất Cả`, `Chiến Thuật`, `Giải Đố`, `Casual`) + nút đổi chế độ xem **Lưới / Danh Sách**.
- `game.html?id=...` — **Chi Tiết Từng Game**: Chia thành 4 thẻ con (`Tổng Quan`, `Tính Năng`, `Thư Viện Ảnh`, `Thông Số`) kèm hộp phóng to ảnh Lightbox.
- `team.html` — **Đội Ngũ**: 2 thẻ nhân vật (Game Designer & Game Developer), mỗi thẻ chia 3 thẻ con (`Hồ Sơ`, `Kỹ Năng`, `Đóng Góp`) + Quy trình làm game 3 bước.
- `about.html` — **Về Studio**: Bảng chỉ số studio + Sổ tay chia 3 thẻ con (`Triết Lý Làm Game`, `Cột Mốc 2026`, `Nền Tảng & CH Play`).

### Thư Mục Mã Nguồn Chia Nhỏ
```text
css/
├── main.css                     # Tệp gom CSS
├── base/        tokens.css, reset.css, buttons.css
├── components/  navbar.css, footer.css, tabs.css, cards.css, cartridge-deck.css, lightbox.css
└── pages/       home.css, game-detail.css, team.css, about.css

js/
├── core/        state.js, layout.js
├── data/        studio.js, games.js, team.js, about.js
├── components/  navbar.js, footer.js, lightbox.js, cartridge-deck.js, game-card.js, member-card.js
└── pages/       home.js, games.js, game-detail.js, team.js, about.js

assets/
├── favicon.svg
└── team/        game-designer.png, game-developer.png
```

## Cách Cập Nhật Nội Dung & Tự Động Đổi Web Khi Push Lên GitHub

Trang web dùng mã nguồn tĩnh (`zero-build`), hoạt động trực tiếp trên **GitHub Pages** tại `https://thecallinteractive.github.io` và mở được cả khi chạy cục bộ:

1. **Chỉnh sửa dữ liệu theo từng tệp nhỏ trong `js/data/`:**
   - Thêm/sửa game: [`js/data/games.js`](js/data/games.js)
   - Điền tên thành viên / sửa kỹ năng / đóng góp: [`js/data/team.js`](js/data/team.js)
   - Cập nhật cột mốc / triết lý studio: [`js/data/about.js`](js/data/about.js)
   - Sửa câu chữ chung / menu: [`js/data/studio.js`](js/data/studio.js)
2. **Đẩy thay đổi lên GitHub:**
   ```bash
   git add .
   git commit -m "Update studio website"
   git push -u origin main
   ```
3. **Bật GitHub Pages (1 lần duy nhất):**
   - Vào repository `thecallinteractive/thecallinteractive.github.io` → **Settings** → **Pages**.
   - Chọn **Deploy from a branch** → nhánh **`main`** → thư mục **`/ (root)`** → **Save**.
   - Sau đó mỗi lần bạn `git push`, trang web tự động cập nhật sau khoảng 30–60 giây.
