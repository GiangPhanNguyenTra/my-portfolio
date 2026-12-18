# Architecture & Motion Rules — yang.dev Portfolio

Tài liệu quy định cấu trúc section, tiêu chuẩn animation hiện đại (lấy cảm hứng từ **Animate UI** & **Aceternity UI**), illustration và quy tắc UX khi xây dựng hoặc refactor portfolio **yang.dev**.

---

## 1. Cấu trúc các Section (Thứ tự chuẩn)

1. **Sticky Header (`yang.dev`):**
   - Logo `yang.dev` bên trái.
   - Menu điều hướng giữa: `About`, `Certs`, `Skills`, `Experience`, `Projects`, `Blogs`, `Contact`.
   - Nút chuyển đổi ngôn ngữ (`EN` ↔ `VI`, mặc định `EN`) và chuyển đổi giao diện (`Light` ↔ `Dark`).
   - Thanh **Scroll Progress Bar** `3px` màu gradient vàng chạy sát cạnh trên màn hình.
2. **Hero / About:**
   - Nền dot-grid mờ (`hero-dot-grid`) kết hợp **SVG wave illustration** đồng bộ màu `--accent`.
   - Badge trạng thái với chấm vàng phát xung (`pulse`).
   - Card **Education** nổi bên phải với chuyển động lơ lửng nhẹ (`animate-float`).
3. **Certifications & Scholarships (3D Fan Deck):**
   - Trình bày các thẻ chứng chỉ xếp quạt (fan deck).
   - **Hover:** Xòe đều các thẻ ra ngang, thẻ đang hover nâng lên (`-18px`), phóng to nhẹ (`1.06`), sáng viền + glow.
   - **Click:** Mở **Modal chi tiết** hiển thị **ảnh preview chứng chỉ** (hoặc khung SVG preview có thể thay bằng ảnh thật), tổ chức cấp, năm và mô tả ngắn.
   - **Mobile:** Tự động chuyển thành thanh trượt ngang (`scroll-snap-type: x mandatory`).
4. **Skills & Expertise:**
   - **Trái — Interactive Orbiting Toolkit:** 2 vòng quỹ đạo xoay ngược chiều nhau chứa icon/code công nghệ; node luôn tự xoay ngược để chữ không bị lộn ngược; hover node hiện tooltip.
   - **Phải — Spotlight Cards:** Các nhóm kỹ năng có hiệu ứng ánh sáng radial vàng (`--spot-color`) bám theo tọa độ con trỏ chuột (`pointermove`).
5. **Experience (Scroll-Linked Timeline):**
   - Đường ray dọc chạy theo tiến độ cuộn trang (`scaleY`).
   - Node của vị trí hiện tại (**Current**) có hiệu ứng vòng xung tỏa ra (`timeline-pulse`).
   - Các dự án/công ty hỗ trợ gắn link demo trực tiếp (ví dụ `lthuetran.id.vn`).
6. **Personal Projects (Orbit-to-Grid Morph):**
   - **Không dùng auto-scroll marquee** cho phần này.
   - **Desktop trạng thái nghỉ (Orbit View):** Các card dự án xoay nghiêng quanh tâm **`yang.dev` hub** ở giữa (lấy cảm hứng từ Animate UI).
   - **Desktop khi Hover vào vùng stage (hoặc bấm nút `Grid View` / lọc category):** Tất cả card **lướt mượt (`cubic-bezier(.22, 1, .36, 1)`)** về đúng lưới 3 cột ngay ngắn để dễ đọc.
   - **Bộ lọc:** `All`, `AI / ML`, `Backend`, `Fullstack`, `Mobile`.
   - **Click card:** Mở **Case-Study Modal** hiển thị cover SVG/ảnh, vai trò, thời gian, bài toán & tổng quan, tech stack và link GitHub.
7. **Blog & Articles:**
   - Dạng bài viết có cover illustration SVG đồng bộ màu theme.
   - Click mở **Article Reader Modal** gồm cover, metadata, khối **Key takeaway** và nội dung chi tiết (cấu trúc dữ liệu sẵn sàng tách thành route `/blog/[slug]` sau này).
8. **Testimonials (Infinite Auto-Scroll Marquee):**
   - **Auto-scroll ngang liên tục**, không cần nút bấm điều hướng.
   - **Hover:** Dải cuộn **tạm dừng** (`animation-play-state: paused`), card được hover **nâng lên và phóng to nhẹ**; thả chuột ra sẽ tự động cuộn tiếp.
9. **Contact & Footer:**
   - Form liên hệ kèm thông báo toast khi gửi thành công.
   - Footer hiển thị logo `yang.dev` và nút `Back to top ↑`.

---

## 2. Nguyên tắc Animation & Performance

- **Mượt mà (60fps):** Ưu tiên animate bằng `transform`, `opacity` và `clip-path`. Tránh animate `width`, `height`, `top`, `left` liên tục.
- **Easing chuẩn:** Dùng `cubic-bezier(.22, 1, .36, 1)` cho chuyển động lướt vào vị trí (spring-like feel).
- **Accessibility:** Tôn trọng `@media (prefers-reduced-motion: reduce)` khi triển khai bản production.
- **Mobile-first fallback:** Các hiệu ứng phức tạp phụ thuộc chuột hover (Fan Deck, Orbit-to-Grid) phải tự động chuyển về bố cục lưới hoặc cuộn ngang `scroll-snap` trên màn hình `< 768px / < 1024px`.

---

## 3. Tiêu chuẩn Illustration

- Sử dụng **SVG abstract geometric / wave / dot-grid** bám sát bảng màu Black + Yellow (`--accent`, `--accent-soft`).
- Không dùng ảnh stock có watermark hoặc màu sắc lệch tông (tránh xanh dương/tím neon đại trà).
- Khi bổ sung ảnh chụp màn hình dự án thật hoặc ảnh chứng chỉ thật, giữ tỷ lệ cố định (`aspect-video` hoặc `h-48 object-cover`) để không phá vỡ nhịp lưới.

---

## 4. Đa ngôn ngữ (i18n)

- **Ngôn ngữ mặc định:** English (`en`).
- Hỗ trợ chuyển đổi tức thì sang Tiếng Việt (`vi`) không cần tải lại trang.
- Mọi dữ liệu có text (`certs`, `skills`, `experience`, `projects`, `blogs`, `testimonials`) đều nên tổ chức dạng object `{ en: '...', vi: '...' }` để dễ mở rộng.