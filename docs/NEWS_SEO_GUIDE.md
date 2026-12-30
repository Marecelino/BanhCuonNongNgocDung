# Hướng dẫn Đăng bài Tin tức & Tối ưu SEO Thủ công (DLN™ Sitelinks)

## 1. Cấu trúc URL chiến lược theo Decision Ladder Navigation™ (DLN™)

| Bậc | URL | Anchor Text chuẩn | Vai trò |
|---|---|---|---|
| Hub | `/` | Trang chủ | Tổng quan quán, liên kết trực tiếp tới 4 trang chính và 1 bài nổi bật |
| **O** | `/tin-tuc/` | Tin tức | Thông báo, giới thiệu món, hướng dẫn đặt bánh |
| **C** | `/thuc-don/` | Thực đơn | Toàn bộ thực đơn và bảng giá (không tách riêng `/bang-gia/` để tránh trùng intent) |
| **P** | `/banh-cuon-ky/` | Bánh cuốn ký | Đặt trước bánh cuốn ký & bánh ướt ký |
| **A** | `/lien-he/` | Liên hệ | Địa chỉ `353D Lã Xuân Oai`, giờ mở cửa `05:00–10:30` (tất cả các ngày trong tuần), gọi `0388 506 360`, Zalo & Google Maps |

> **Bậc R (`/hinh-anh/` hoặc `/gioi-thieu/`):** Chưa mở trang riêng cho đến khi đủ ảnh chụp thật hoặc câu chuyện quán đã xác minh.

---

## 2. Việc cần làm trước khi đăng thêm bài mới

1. Đối chiếu Google Business Profile với địa chỉ **353D Lã Xuân Oai, P. Long Phước, TP.HCM** và số 0388 506 360.
2. Thêm giờ mở cửa (`05:00–10:30`, tất cả các ngày trong tuần), ảnh mặt tiền thật, ảnh món và link website lên GBP.
3. Kiểm tra xác minh Search Console (`public/google4bb292aa0aab0bd6.html`) và gửi `sitemap.xml` sau khi deploy.
4. Xác nhận đúng subdomain live `.vercel.app` trong `src/data/siteConfig.js` (biến `DEFAULT_SITE_URL` hoặc env `SITE_URL`).

---

## 3. Lịch đăng 7 bài SEO đề xuất (từ bản kế hoạch 29/12/2026)

Các bài dưới đây đã được tách riêng trong `src/data/postDrafts.js` (không đóng gói vào bundle production). **Khi đủ ảnh thật và xác nhận đủ các mục `TODO`, copy bài hoàn chỉnh sang `src/data/posts.js` với `status: 'published'`.**

| # | Slug | Từ khóa giả thuyết | Lịch đăng | Trang đích | Trạng thái & Link chéo bật sau |
|---|---|---|---|---|---|
| 1 | `duong-den-quan-353d-la-xuan-oai` | bánh cuốn Lã Xuân Oai | Giữa 01 | `/lien-he/` | `draft` — chờ mốc đường, chỗ để xe, ảnh mặt tiền |
| 2 | `an-sang-long-phuoc` | ăn sáng Long Phước | Cuối 01 | `/thuc-don/` | `draft` — bật link tới Bài 1 sau khi Bài 1 `published` |
| 3 | `quy-trinh-trang-banh-cuon` | bánh cuốn nóng tráng tại chỗ | Giữa 02 | `/thuc-don/` | `draft` — bật link tới Bài 5 sau khi Bài 5 `published` |
| 4 | `dat-banh-cuon-cho-dong-nguoi` | đặt bánh cuốn cho tiệc, văn phòng | Cuối 02 | `/banh-cuon-ky/` | `draft` — chờ ước lượng ký, thời gian báo trước, giao hàng |
| 5 | `giu-banh-cuon-mang-ve` | cách giữ bánh cuốn không dính | Giữa 03 | `/banh-cuon-ky/` | `draft` — bật link tới Bài 4 sau khi Bài 4 `published` |
| 6 | `banh-cuon-an-voi-gi` | bánh cuốn ăn với gì | Cuối 03 | `/thuc-don/` | `draft` — đã có giá món kèm, chờ Bài 3 |
| 7 | `chon-mon-cho-be-va-ong-ba` | món dễ ăn cho bé, người lớn tuổi | Giữa 04 | `/thuc-don/` | `draft` — chờ xác nhận phần nhỏ/chỗ ngồi + bật link Bài 2 |

> **3 bài đã xuất bản sẵn (giữ nguyên):** `huong-dan-dat-banh-cuon-ky-long-phuoc`, `thuc-don-4-mon-nong-ngoc-dung`, `so-sanh-bun-moc-cu-cai-va-suon-non`.

---

## 4. Quy chuẩn mỗi bài viết & hình ảnh

- **Độ dài:** Trả lời câu hỏi chính ngay ở phần mở đầu. Giữ bài gọn và dẫn về bảng giá gốc.
- **SEO thủ công:**
  - `seoTitle`: **45–60 ký tự**, đặt từ khóa gần đầu, khớp chủ đề `<h1>`.
  - `metaDescription`: **110–155 ký tự**, trung thực, rõ CTA.
  - `slug`: ASCII kebab-case, **không đổi sau khi đã index**.
  - **Không chèn link tới bài còn `status: 'draft'`** (tránh lỗi broken internal link ở `validate:seo`).
- **Ảnh thật trong `public/images/news/`:**
  - Tỷ lệ ngang **16:9**, tối thiểu **`1200×675`**, chụp ánh sáng tự nhiên.
  - `ogImage`: file **JPG** (`1200×675`) để chia sẻ Zalo/Facebook ổn định.
  - `coverImage.src` & ảnh trong bài: **WebP** (cố gắng `< 200 KB`), đặt `coverImage.status: 'owner-photo'`.
  - Ảnh có trẻ em chỉ đăng khi phụ huynh đồng ý.

---

## 5. Quy trình xuất bản & kiểm tra (8 bước)

1. Xác minh nội dung thật (không bịa giá, khuyến mãi, công thức, chỗ để xe, giao hàng, địa chỉ cũ).
2. Thêm shortTitle và action gồm href, label cho nút sau tóm tắt. Điền hết các mục `TODO` của bài nháp trong `src/data/posts.js`.
3. Đặt `publishedAt` / `updatedAt` (`YYYY-MM-DD`), kiểm tra `seoTitle` (45–60) & `metaDescription` (110–155).
4. Kiểm tra 2–3 liên kết nội bộ trỏ về trang đích DLN™ (hoặc bài đã `published`) bằng đúng Anchor Text chuẩn.
5. Thêm ảnh thật vào `public/images/news/` và đổi `coverImage.status: 'owner-photo'`.
6. Đổi `status: 'published'` và chạy:
   ```powershell
   npm run lint
   npm run build
   ```
   Lệnh `npm run build` tự prerender HTML tĩnh, sinh `dist/sitemap.xml`, `dist/robots.txt`, `dist/404.html` và chạy `scripts/validate-seo.mjs` (in bảng **Map of Content & Click Depth Audit**).
7. Xem nguồn HTML trong `dist/tin-tuc/<slug>/index.html` xác nhận đủ `<title>`, `canonical`, `og:image` (JPG nếu có), JSON-LD `Article`.
8. Push `main` → Vercel deploy → Google Search Console **URL Inspection → Request Indexing** + đăng lại tóm tắt lên GBP, Facebook, Zalo.

---

## 6. Thông tin quán còn cần gửi để hoàn thiện các bài nháp

1. *(Đã có)* Giờ mở cửa: `05:00–10:30` tất cả các ngày trong tuần.
2. Đã xác nhận Chả thêm 3.000đ/miếng, Chả lụa và Chả Quế Chiên 90.000đ/cây nửa ký. Quán nhận đặt trước 05:00.
3. Mốc đường dễ nhận quanh `353D Lã Xuân Oai`, chỗ để xe, có bán ngồi tại chỗ hay chỉ mang đi, có giao hàng hay không.
4. Định lượng gợi ý theo ký cho nhóm đông người, cách đóng gói mang về, phần nhỏ cho bé.
5. Ảnh thật: mặt tiền quán, bếp tráng bánh (3–4 bước), các món, đóng gói mang về, chỗ ngồi.

---

## 7. Mẫu theo dõi SERP Snapshot & Google Search Console

| Mốc | Ngày kiểm tra | Truy vấn | Thiết bị | Sitelinks / Hiển thị | GSC (Click, Impression, Chỉ đường, Gọi, Zalo) |
|---|---|---|---|---|---|
| **T0 (Trước)** | | `Bánh Cuốn Nóng Ngọc Dung` | Mobile / Desktop | | |
| **T+14 ngày** | | `Bánh Cuốn Nóng Ngọc Dung` | Mobile / Desktop | | Kiểm tra index đủ URL & không soft 404 |
| **T+30 ngày** | | `Bánh Cuốn Nóng Ngọc Dung` | Mobile / Desktop | | So sánh truy vấn thương hiệu & chỉnh Title/Meta nếu CTR thấp |
| **T+60 ngày** | | `bánh cuốn nóng Long Phước` | Mobile / Desktop | | |
| **T+90 ngày** | | `Bánh Cuốn Nóng Ngọc Dung` | Mobile / Desktop | | Điều chỉnh internal link nếu URL mục tiêu còn ít inlink |
