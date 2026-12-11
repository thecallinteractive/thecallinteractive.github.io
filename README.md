# The Call Interactive — Official Studio Website

Trang web giới thiệu studio làm game độc lập **The Call Interactive** (*"Play Without Limits"*), trưng bày toàn bộ sản phẩm đang phát hành trên Google Play (CH Play) và đội ngũ sáng lập.

## Cấu Trúc Dự Án

- `index.html` — Trang chủ HTML5 chuẩn ngữ nghĩa (phong cách vintage indie game studio).
- `css/styles.css` — Toàn bộ giao diện vintage giấy vẽ kỹ thuật / hộp băng game cổ điển.
- `js/data.js` — Dữ liệu tập trung (song ngữ `vi` / `en`) gồm thông tin studio, 4 tựa game trên CH Play, triết lý làm game và thẻ thành viên.
- `js/main.js` — Xử lý hiển thị kho game, lọc thể loại, bộ chọn băng game ở Hero, Lightbox xem ảnh và chuyển ngôn ngữ VI/EN.
- `assets/team/` — Ảnh chân dung của Game Designer (`game-designer.png`) và Game Developer (`game-developer.png`).
- `.nojekyll` — Đảm bảo GitHub Pages phục vụ nguyên bản các tệp tĩnh mà không qua Jekyll.

## Cách Cập Nhật Nội Dung & Tự Động Đổi Web Khi Push Lên GitHub

Trang web này là website tĩnh không cần bước build (`zero-build`), tương thích trực tiếp với **GitHub Pages** tại địa chỉ `https://thecallinteractive.github.io`.

1. **Chỉnh sửa nội dung:**
   - Để thêm game mới hoặc cập nhật link tải CH Play / mô tả: mở [`js/data.js`](js/data.js) và thêm hoặc sửa mục trong mảng `games`.
   - Để điền tên riêng cho thành viên: sửa trường `name` trong mảng `team` của [`js/data.js`](js/data.js).
2. **Đẩy thay đổi lên GitHub:**
   ```bash
   git add .
   git commit -m "Update studio website"
   git push -u origin main
   ```
3. **Kiểm tra bật GitHub Pages (chỉ cần làm 1 lần đầu tiên):**
   - Vào repository `thecallinteractive/thecallinteractive.github.io` trên GitHub → **Settings** → **Pages**.
   - Tại mục **Build and deployment → Source**, chọn **Deploy from a branch**.
   - Chọn nhánh **`main`** và thư mục **`/ (root)`**, sau đó nhấn **Save**.
   - Từ đó trở đi, mỗi lần bạn `git push` lên nhánh `main`, GitHub Pages sẽ tự động cập nhật trang web sau khoảng 30–60 giây.
