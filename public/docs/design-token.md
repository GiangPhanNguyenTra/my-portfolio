# Design Tokens — yang.dev Portfolio

> Bộ token chuẩn đã chốt cho portfolio **yang.dev** (Phan Nguyen Tra Giang — Software Engineer).  
> Phong cách: **High-Contrast Editorial Black + Yellow** (hiện đại, sang, không đại trà).

---

## 1. Color Palette (Light & Dark Mode)

| Token CSS Variable | Light Mode (Ivory Editorial) | Dark Mode (Charcoal Obsidian) | Mục đích sử dụng |
| :--- | :--- | :--- | :--- |
| `--bg-primary` | `#FAF8F2` | `#1E2328` | Nền chính toàn trang |
| `--bg-surface` | `#FFFFFF` | `#2A2E34` | Nền card, modal, panel |
| `--bg-elevated` | `#F2EFE6` | `#3B3F46` | Nền pill, tag kỹ năng, cover phụ |
| `--border-subtle` | `#E4DFD2` | `#454A52` | Đường viền card, divider |
| `--text-primary` | `#1E2328` | `#FAF8F2` | Tiêu đề, chữ chính |
| `--text-secondary` | `#4A515A` | `#C7CDD4` | Mô tả phụ, metadata |
| `--accent` | `#F5B301` | `#FED053` | Màu nhấn chính (vàng hiện đại) |
| `--accent-soft` | `#FED053` | `#F5B301` | Màu nhấn phụ cho gradient |
| `--accent-hover` | `#E0A200` | `#F5B301` | Trạng thái hover của accent |
| `--accent-ink` | `#1E2328` | `#1E2328` | Màu chữ **nằm trên** nền vàng (bắt buộc tương phản cao) |
| `--accent-glow` | `rgba(245, 179, 1, 0.22)` | `rgba(254, 208, 83, 0.24)` | Bóng đổ tỏa sáng khi hover card / nút |
| `--spot-color` | `rgba(245, 179, 1, 0.14)` | `rgba(254, 208, 83, 0.14)` | Hiệu ứng spotlight theo con trỏ chuột |

### CSS Variables sẵn sàng copy

```css
:root {
  --bg-primary: #FAF8F2;
  --bg-surface: #FFFFFF;
  --bg-elevated: #F2EFE6;
  --border-subtle: #E4DFD2;
  --text-primary: #1E2328;
  --text-secondary: #4A515A;
  --accent: #F5B301;
  --accent-soft: #FED053;
  --accent-hover: #E0A200;
  --accent-ink: #1E2328;
  --accent-glow: rgba(245, 179, 1, 0.22);
  --spot-color: rgba(245, 179, 1, 0.14);
}

html.dark {
  --bg-primary: #1E2328;
  --bg-surface: #2A2E34;
  --bg-elevated: #3B3F46;
  --border-subtle: #454A52;
  --text-primary: #FAF8F2;
  --text-secondary: #C7CDD4;
  --accent: #FED053;
  --accent-soft: #F5B301;
  --accent-hover: #F5B301;
  --accent-ink: #1E2328;
  --accent-glow: rgba(254, 208, 83, 0.24);
  --spot-color: rgba(254, 208, 83, 0.14);
}
```

### Quy tắc tương phản màu sắc (Contrast Rules)
- **KHÔNG** dùng chữ màu vàng (`--accent`) trên nền trắng (`#FFFFFF`) hoặc trắng ngà (`#FAF8F2`) cho đoạn văn dài vì khó đọc.
- Chỉ dùng màu vàng cho: **nút CTA chính (kèm chữ `#1E2328`)**, **badge/pill**, **dot/indicator**, **viền hover + ring/glow**, và phần **`.dev`** của logo.
- Luôn đảm bảo độ tương phản cao giữa `--text-primary` và `--bg-primary` / `--bg-surface`.

---

## 2. Typography

| Role | Font Family | Weights | Ứng dụng |
| :--- | :--- | :--- | :--- |
| **Display / Headings** | `Poppins` | `500, 600, 700, 800` | Logo `yang.dev`, tiêu đề `h1`, `h2`, `h3`, nút CTA |
| **Body / UI** | `Heebo` | `400, 500, 600, 700` | Nội dung mô tả, bullet kinh nghiệm, blog |
| **Mono / Metadata** | `JetBrains Mono` | `400, 500, 600` | Eyebrow (`01 / Credentials`), tags, mốc thời gian, nav links |

---

## 3. Elevation, Hover Glow & Radius

- **Border Radius:**
  - Card lớn: `24px` (`rounded-3xl`)
  - Card chuẩn: `16px – 20px` (`rounded-2xl`)
  - Nút / Input: `12px` (`rounded-xl`)
  - Badge / Pill / Tag: `8px` (`rounded-lg`) hoặc `9999px` (`rounded-full`)
- **Card Hover Standard (Bắt buộc nổi bật, không chỉ đổi viền):**
  ```css
  .surface-card:hover {
    transform: translateY(-6px);
    border-color: var(--accent);
    box-shadow:
      0 0 0 1px var(--accent),
      0 20px 44px -12px var(--accent-glow),
      0 14px 32px -16px rgba(30, 35, 40, 0.28);
  }
  ```

---

## 4. Branding — Logo `yang.dev`

- Hiển thị: **`yang`** (dùng `var(--text-primary)`) + **`.dev`** (dùng `var(--accent)`).
- Kèm icon monogram hình chữ `Y` nằm trong ô bo góc `rounded-xl` nền `var(--accent)`, chữ `var(--accent-ink)`.
- Khi hover logo: icon xoay nhẹ `6deg` (`group-hover:rotate-6`).