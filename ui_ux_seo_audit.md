# Đánh giá Bánh Cuốn Nóng Ngọc Dung

## Kiểm lại sau triển khai · 30/12/2026

**Đã cập nhật mã và build cục bộ, chưa deploy.** Phần đánh giá ban đầu bên dưới giữ nguyên làm mốc trước sửa. Các số dòng trong đó thuộc bản cũ. Xem [nhật ký thay đổi](update_plan.md) và [ảnh mới](audit-images/updated/).

- Chủ quán xác nhận bán cả tuần 05:00–10:30, nhận đặt trước 05:00, hai loại chả nguyên cây và đích Maps, Zalo. Không hứa giờ nhận bánh sớm. Tên Chả thêm theo docs/PROJECT_BRIEF.md. Bản build kiểm trực tiếp 9 dòng giá, đơn vị, Menu và OfferCatalog. Không công bố khoảng giá tổng dễ gây nhầm giữa miếng, phần và cây.
- [320px](audit-images/updated/0-320.jpg) thấy món, giá, giờ, địa chỉ, gọi, Zalo, chỉ đường và thực đơn. [Thanh sau cuộn](audit-images/updated/0-390-menu.jpg) có ba nút ở cùng một hàng. [Trang ký](audit-images/updated/2-390.jpg) hiển thị giá trước ảnh trên điện thoại. [Tin tức](audit-images/updated/3-390.jpg) giữ 3 bài, một liên kết mỗi thẻ, không còn nhóm trống. Độ sâu từ trang chủ tối đa 2.
- [Ma trận Chrome](audit-images/updated/checks.json) có 72 lượt tải, 9 trang × 8 cỡ. Không tràn ngang, không thấy liên kết hoặc nút hiển thị nhỏ hơn 44×44px, không có lỗi JS hay cảnh báo hydration khi tải. Tab bỏ qua menu đóng, Escape trả focus, thử Space đổi món, menu ngang 640×320 và 844×320. Tăng chữ gốc 200% ở 640px không thấy tràn trang. Chưa kiểm zoom trình duyệt trên thiết bị thật. H1 ở 390px dùng Be Vietnam Pro ExtraBold cho cả 34 glyph.
- Axe-core trên 9 trang ở 390 và 1440px không báo vi phạm trong bộ quy tắc WCAG 2.0 và 2.1 A/AA đã chạy. Kết quả tự động không bảo đảm toàn bộ WCAG. Mô phỏng tắt nguồn WebP trên 8 trang nội dung, ảnh dự phòng đều tải được.
- Ma trận và Lighthouse cô lập Google Maps. Thử riêng iframe thật trả 200, [390px](audit-images/updated/map-test.jpg) và [768px](audit-images/updated/4-768-map.jpg) thấy ghim. URL Maps chuyển đến cùng mã địa điểm với iframe. Zalo trả 200 tại bước đăng nhập. Chưa đăng nhập, gọi, nhắn tin hoặc xác minh quyền quản trị hồ sơ.
- Bản build gzip JS 82,41 kB, CSS 7,43 kB. Thư mục dist/images/menu còn 1.319.041 B gồm cả ảnh dự phòng, ảnh 720px và ảnh chọn món. dist khoảng 2 MB. Không coi đó là dung lượng tải ban đầu.

### Lighthouse mobile cục bộ

[18 lượt đo](audit-images/updated/lighthouse.json) bằng Lighthouse 12.4.0, Chrome headless, chế độ mobile mô phỏng, máy chủ tĩnh localhost có gzip và header từ vercel.json. Trung vị từng chỉ số của ba lượt mỗi mẫu, có lúc chạy song song kiểm tra giao diện. Không đo hiệu năng 404 vì trả HTTP lỗi. INP thực địa, Core Web Vitals p75, HTTP, CSP và 404 trên Vercel mới **chưa kiểm**.

|Mẫu|Hiệu năng /100|LCP (s)|CLS|TBT (ms)|
|---|---:|---:|---:|---:|
|Trang chủ|92|2,94|0,0002|11,5|
|Thực đơn|94|2,72|0,0012|8|
|Bánh cuốn ký|99|1,73|0,0011|5,5|
|Tin tức|93|2,84|0|5,5|
|Bài mẫu đặt ký|95|2,63|0,0015|0|
|Liên hệ|97|2,12|0,0001|0|

CLS dưới 0,1 trong cả sáu mẫu. Chỉ trang ký và Liên hệ đạt LCP ≤2,5s theo trung vị. TBT không thay thế INP. Kiểm lại bản thực tế khi có URL mới, bao gồm iframe thật.

### Ảnh sau cập nhật

|Trang|320×640|390×844|768×1024|1024×768|1440×900|
|---|---|---|---|---|---|
|/|[320](audit-images/updated/0-320.jpg)|[390](audit-images/updated/0-390.jpg)|[768](audit-images/updated/0-768.jpg)|[1024](audit-images/updated/0-1024.jpg)|[1440](audit-images/updated/0-1440.jpg)|
|/thuc-don/|[320](audit-images/updated/1-320.jpg)|[390](audit-images/updated/1-390.jpg)|[768](audit-images/updated/1-768.jpg)|[1024](audit-images/updated/1-1024.jpg)|[1440](audit-images/updated/1-1440.jpg)|
|/banh-cuon-ky/|[320](audit-images/updated/2-320.jpg)|[390](audit-images/updated/2-390.jpg)|[768](audit-images/updated/2-768.jpg)|[1024](audit-images/updated/2-1024.jpg)|[1440](audit-images/updated/2-1440.jpg)|
|/tin-tuc/|[320](audit-images/updated/3-320.jpg)|[390](audit-images/updated/3-390.jpg)|[768](audit-images/updated/3-768.jpg)|[1024](audit-images/updated/3-1024.jpg)|[1440](audit-images/updated/3-1440.jpg)|
|/lien-he/|[320](audit-images/updated/4-320.jpg)|[390](audit-images/updated/4-390.jpg)|[768](audit-images/updated/4-768.jpg)|[1024](audit-images/updated/4-1024.jpg)|[1440](audit-images/updated/4-1440.jpg)|
|Bài đặt ký|[320](audit-images/updated/5-320.jpg)|[390](audit-images/updated/5-390.jpg)|[768](audit-images/updated/5-768.jpg)|[1024](audit-images/updated/5-1024.jpg)|[1440](audit-images/updated/5-1440.jpg)|
|Bài so sánh bún|[320](audit-images/updated/6-320.jpg)|[390](audit-images/updated/6-390.jpg)|[768](audit-images/updated/6-768.jpg)|[1024](audit-images/updated/6-1024.jpg)|[1440](audit-images/updated/6-1440.jpg)|
|Bài 4 món|[320](audit-images/updated/7-320.jpg)|[390](audit-images/updated/7-390.jpg)|[768](audit-images/updated/7-768.jpg)|[1024](audit-images/updated/7-1024.jpg)|[1440](audit-images/updated/7-1440.jpg)|
|/missing/ → 404|[320](audit-images/updated/8-320.jpg)|[390](audit-images/updated/8-390.jpg)|[768](audit-images/updated/8-768.jpg)|[1024](audit-images/updated/8-1024.jpg)|[1440](audit-images/updated/8-1440.jpg)|

## Mốc trước khi sửa

**30/12/2026 · Bản mã đang làm việc, gồm cả tệp chưa commit.** Nên giữ giao diện hiện tại, sửa độ tin cậy của thực đơn trước, sau đó rút ngắn đường xem giá và đến quán. **Tin tức cần chỉnh, giữ cả ba URL.**

## 1. Phạm vi và kết quả kiểm tra

Theo chủ dự án, [Vercel](https://banh-cuon-nong-ngoc-dung.vercel.app/) chưa cập nhật. Chấm bản build hiện tại theo yêu cầu mới nhất. Chênh lệch cụ thể giữa bản cũ và mới, HTTP 404 thật, header thực tế, hồ sơ Google và dữ liệu người dùng thật đều **chưa kiểm**. Không suy ra website ngừng hoạt động.

- Node 20.19.0, npm ls --depth=0 có React/React DOM 19.3.1, Vite 8.3.7, ESLint 10.14.0, Framer Motion 14.14.0. `npm run lint` trả 0, không báo lỗi. `npm run build` thành công, tạo 8 URL và dist/404.html. Đầu ra cuối là `SEO Validation summary: 0 error(s), 0 warning(s).` Xem package.json:6–13 và scripts/validate-seo.mjs:223–233. Parse được JSON chưa chứng minh đúng ngữ nghĩa.
- Chrome headless 159 trên Windows, DPR 1. Nạp trực tiếp phản hồi từ dist qua Chrome DevTools Protocol, áp header vercel.json, chặn tài nguyên ngoài. Không đo thời gian mạng bằng môi trường mô phỏng này. Bản đồ nhúng, tài khoản đích Zalo, gọi thật và hành vi trên điện thoại thật **chưa kiểm**. Trang thiếu dùng dist/404.html với mã 404 do bộ kiểm cấp.
- 45 ảnh màn hình đầu và [một ảnh cuộn thực đơn](audit-images/0-390-menu.jpg). Thêm 360×800, 430×932 và 1280×900 để kiểm chiều rộng. Đánh giá 5 giây dựa vào nội dung nhìn thấy trước khi cuộn, chưa thử với khách thật.

|Trang|320×640|390×844|768×1024|1024×768|1440×900|
|---|---|---|---|---|---|
|/|[320](audit-images/0-320.jpg)|[390](audit-images/0-390.jpg)|[768](audit-images/0-768.jpg)|[1024](audit-images/0-1024.jpg)|[1440](audit-images/0-1440.jpg)|
|/thuc-don/|[320](audit-images/1-320.jpg)|[390](audit-images/1-390.jpg)|[768](audit-images/1-768.jpg)|[1024](audit-images/1-1024.jpg)|[1440](audit-images/1-1440.jpg)|
|/banh-cuon-ky/|[320](audit-images/2-320.jpg)|[390](audit-images/2-390.jpg)|[768](audit-images/2-768.jpg)|[1024](audit-images/2-1024.jpg)|[1440](audit-images/2-1440.jpg)|
|/tin-tuc/|[320](audit-images/3-320.jpg)|[390](audit-images/3-390.jpg)|[768](audit-images/3-768.jpg)|[1024](audit-images/3-1024.jpg)|[1440](audit-images/3-1440.jpg)|
|/lien-he/|[320](audit-images/4-320.jpg)|[390](audit-images/4-390.jpg)|[768](audit-images/4-768.jpg)|[1024](audit-images/4-1024.jpg)|[1440](audit-images/4-1440.jpg)|
|Bài đặt ký|[320](audit-images/5-320.jpg)|[390](audit-images/5-390.jpg)|[768](audit-images/5-768.jpg)|[1024](audit-images/5-1024.jpg)|[1440](audit-images/5-1440.jpg)|
|Bài so sánh bún|[320](audit-images/6-320.jpg)|[390](audit-images/6-390.jpg)|[768](audit-images/6-768.jpg)|[1024](audit-images/6-1024.jpg)|[1440](audit-images/6-1440.jpg)|
|Bài 4 món|[320](audit-images/7-320.jpg)|[390](audit-images/7-390.jpg)|[768](audit-images/7-768.jpg)|[1024](audit-images/7-1024.jpg)|[1440](audit-images/7-1440.jpg)|
|/missing/ → 404|[320](audit-images/8-320.jpg)|[390](audit-images/8-390.jpg)|[768](audit-images/8-768.jpg)|[1024](audit-images/8-1024.jpg)|[1440](audit-images/8-1440.jpg)|

**Kiểm lại bằng Edge 159 trên cùng dist.** 72 lượt tải (9 trang × 8 cỡ), đo documentElement.clientWidth và scrollWidth. 70 lượt không tràn ngang ở trạng thái ban đầu. Hai ngoại lệ tại 768px ở mục #5. Ở 390px, thứ tự Tab thực tế là skip-link → logo → nút menu → ba link trong `.site-header__drawer[aria-hidden=true]` dù chưa mở. Xem #7.

**Console và hydration.** Theo dõi Runtime, Log và exception khi tải. Edge ghi “Images loaded lazily and replaced with placeholders” trên các trang có ảnh lazy và “Failed to load resource: the server responded with a status of 404 (Not Found)” ở URL thiếu mô phỏng. Không ghi nhận ngoại lệ JS hay cảnh báo hydration khi tải ban đầu. src/main.jsx:14–18 gọi hydrateRoot khi có HTML. Chưa kiểm lỗi sau tương tác dài hoặc khi Google Maps tải thật.

## 2. Điểm theo nhu cầu khách gần quán

Thang 0–5, 0 là không đáp ứng, 3 là dùng được nhưng còn trở ngại, 5 là đáp ứng trọn tiêu chí đã kiểm. Điểm F tạm tính riêng từ tài nguyên, không quy đổi sang Lighthouse.

|Mục|Điểm|Bằng chứng và lý do|
|---|---|---|
|A · Phù hợp quán|4/5|[390](audit-images/0-390.jpg) và [1440](audit-images/0-1440.jpg) thấy món, 30.000đ, giờ, gọi và Zalo. [320](audit-images/0-320.jpg) mất giá khỏi màn đầu, số gọi ngắt dòng. Cả ba thiếu số nhà và Chỉ đường. Ảnh đĩa bánh rõ lớp bánh, rau và hành, hấp dẫn, nhưng nhãn owner-photo ở src/data/menu.js:5,18–23 chưa chứng minh xuất xứ.|
|B · Mobile|3/5|Gọi hoặc Zalo 1 chạm để mở ứng dụng, qua menu → Gọi là 2. Xem thực đơn → Gọi ở thanh dưới là 2 khi thanh đã hiện. Maps 1 sau cuộn hoặc menu → Liên hệ → Chỉ đường là 3. Chưa tính xác nhận hệ điều hành hay chốt đơn. src/sections/HeroSection.jsx:31–63, SiteHeader.jsx:87–145, ContactDock.jsx:50–81, src/pages/HomePage.jsx:50–58. [Zalo che tên món](audit-images/2-390.jpg).|
|C · Giao diện|3/5|Kem, xanh lá, đỏ đất và ảnh nhất quán. [Tablet](audit-images/0-768.jpg) giữ được hai cột. Khoảng trống và ảnh lớn đẩy giá xuống ở [trang thực đơn](audit-images/1-320.jpg). Phông lẫn và chữ phụ nhỏ, xem mục 3.|
|D · SEO kỹ thuật|4/5|HTML tĩnh có metadata, liên kết và schema theo loại trang. Đơn vị đặt sai kiểu, chưa kiểm HTTP thật. Xem bảng kỹ thuật bên dưới.|
|E · SEO địa phương|4/5|[Liên hệ](audit-images/4-390.jpg) và Restaurant đồng nhất tên, địa chỉ, điện thoại và giờ. Còn xung đột nguồn về ngày bán, chưa kiểm đúng hồ sơ Maps.|
|F · Hiệu năng|3/5 tạm|Có WebP và font nội bộ, nhưng JS chung và PNG dự phòng lớn. Lighthouse mobile, LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 đều **chưa kiểm**. Không có Lighthouse sẵn và chưa được phép tải. Không kết luận đạt hay trượt.|

### Đối chiếu dữ liệu

|Phạm vi|Nguồn → giao diện → JSON-LD|
|---|---|
|Quán|Bánh Cuốn Nóng Ngọc Dung, 353D Lã Xuân Oai, P. Long Phước, TP.HCM. Bản viết đầy đủ cùng địa điểm. 0388 506 360, tel:0388506360 và +84388506360 cùng số. 05:00–10:30 khớp opens/closes. src/data/restaurant.js:5–28, src/pages/ContactPage.jsx:39–115, src/data/seoRoutes.js:170–196. Điện thoại và giờ trong schema đang viết cố định.|
|Kênh liên hệ|[Maps do chủ quán cấp](https://maps.app.goo.gl/RoiN2qYnvUcMYCFQ6) dùng cho hasMap và chỉ đường. [Zalo](https://zalo.me/0388506360) trong sameAs. Link Maps có thể dẫn tới Google Business Profile, chưa kiểm đích và ghim iframe có trùng. Không tự thêm Facebook. src/data/restaurant.js:19–29.|
|Bốn món nóng|Bánh cuốn / Bánh ướt nóng, Bún chả Hà Nội, Bún mọc chả củ cải trắng cùng 30.000đ, Bún mọc sườn non 40.000đ. Khớp docs/PROJECT_BRIEF.md:23–26, src/data/menu.js:14–55, src/data/posts.js:205–244 và Menu trong dist/thuc-don/index.html.|
|Theo ký|Bánh cuốn 60.000đ/ký và bánh ướt 50.000đ/ký khớp brief:27–28, menu.js:79–93, posts.js:58–74 và OfferCatalog trong dist/banh-cuon-ky/index.html.|
|Món thêm|3.000đ/miếng khớp số, lệch tên. Chả lụa và Chả Quế Chiên cùng 90.000đ/cây nửa ký là dữ liệu trong mã **chưa xác nhận bán**. Cả 9 giá trong Menu khớp dữ liệu render. Restaurant.priceRange ghi 30.000đ–60.000đ, hợp với món chính và ký nhưng không bao hết món thêm. Xem mục 3.|

### SEO kỹ thuật và tài nguyên

- Kiểm 8 HTML index trong dist theo dist/sitemap.xml. Mỗi trang 1 title, meta description, H1 và canonical tự trỏ, index/follow, og:image có tệp nội bộ. 5 trang chính dùng chung ảnh bánh cuốn (src/data/siteConfig.js:12, seoRoutes.js:143). dist/robots.txt:1–3 cho phép crawl và chỉ đúng sitemap. dist/404.html có noindex, follow, không canonical, ngoài sitemap.
- Trang chủ có WebSite và Restaurant. 7 trang còn lại có BreadcrumbList, kèm Menu, OfferCatalog, CollectionPage, Restaurant hoặc Article tương ứng (src/data/seoRoutes.js:216–327). Quét 253 lượt href bắt đầu bằng / hoặc # trong 9 HTML không thấy thiếu đích hoặc fragment. Log build cho cả 7 URL con ở độ sâu 1. Nếu thu gọn bài trên trang chủ cần kiểm lại độ sâu.
- Theo kích thước tệp dist, JS index-SNrERUAb.js 445,13 kB (gzip 134,19), CSS index-BEHDXyHE.css 45,34 kB (gzip 7,85). 11 WebP 837.650 B, banh-cuon-nong.webp 136.890 B. 10 WOFF2 170.316 B. Chrome trang chủ 390 yêu cầu 5 tệp -vi.woff2, tổng dung lượng tệp 60.752 B. Ảnh gallery và iframe dùng lazy (src/sections/GallerySection.jsx:50–54, src/components/GoogleMapEmbed.jsx:13). Tổng tệp khác với số byte tải khi mở trang.
- Tính theo độ chói sRGB từ src/styles/tokens.css:3–28, components.css:42–54. Trắng trên đỏ #A94332 đạt 5,94:1, trắng trên xanh #315B45 đạt 7,74:1, mực #282A24 trên kem #FBF8F0 đạt 13,68:1. Các mẫu vượt 4,5:1. Chưa kiểm toàn bộ trạng thái hover, focus và lớp ảnh.

## 3. Mười vấn đề ưu tiên

Số trong bảng dùng để tra việc trong [kế hoạch](update_plan.md). P0 gồm cả thông tin cần xác minh trước phát hành.

|#|Mức|Vấn đề và tác động|Bằng chứng|
|---|---|---|---|
|1|P0|Hai món chả chưa duyệt đã vào Menu. Cùng giá 3.000đ nhưng hiển thị “Topping thêm”, brief và bài lại ghi “Chả thêm”. Khách khó gọi đúng món.|src/data/menu.js:1–5,106–130, docs/PROJECT_BRIEF.md:29, src/data/posts.js:75,264, src/data/seoRoutes.js:243–261|
|2|P0|Mã ghi cả tuần và chú thích đã duyệt ngày 29/12, còn hướng dẫn dự án để trống ngày bán. Meta “đặt trước giờ mở cửa” dễ hiểu là nhận trước 05:00. Cần phân biệt giờ nhận và giờ bán.|AGENTS.md:16, src/data/restaurant.js:8–18, src/data/posts.js:19,58,126,199,375, [Liên hệ](audit-images/4-390.jpg)|
|3|P1|Zalo cố định che chữ, nút về đầu che nhãn món kế. Liên hệ có hai lối Zalo chồng nhau.|[Ký](audit-images/2-390.jpg), [tin](audit-images/3-390.jpg), [liên hệ](audit-images/4-390.jpg), [sau cuộn](audit-images/0-390-menu.jpg), src/styles/components.css:130–157,243–266|
|4|P1|Giá và nút xem món nằm sau ảnh trên máy nhỏ, thiếu lối đi thẳng Maps ngay đầu. Thẻ món dễ nhận ra nhưng phải cuộn nhiều để so giá.|[320](audit-images/0-320.jpg), [390](audit-images/0-390.jpg), [thực đơn](audit-images/1-320.jpg), src/sections/HeroSection.jsx:14–63|
|5|P1|Khối bản đồ tràn ở 768px. clientWidth 753px, scrollWidth trang chủ 974px (+221), Liên hệ 976px (+223). Phần tử vượt mép gồm contact-section__map-wrap, google-map-embed và iframe.|[Trang chủ 768](audit-images/0-768.jpg), src/styles/sections.css:945–960,1067–1092, src/components/GoogleMapEmbed.jsx:9–17|
|6|P1|Nhãn nhỏ và vùng chạm ngắn. CSS mô tả/đơn vị từ 12px, thanh dưới 15px. DOM trang chủ 1440 đo nav 38px, hotline 40px, logo 390 cao 41px. Nút menu 44px, Zalo 56px đạt.|src/styles/tokens.css:35–37, sections.css:91–92,715–743,1132–1135, components.css:23–38,130–138, [desktop](audit-images/0-1440.jpg)|
|7|P1|Điều hướng và thanh dưới ẩn bằng transform/opacity còn chứa liên kết. Bộ chọn ảnh dùng role tab nhưng thiếu điều khiển mũi tên và tabpanel. Thẻ bài có ba link trùng.|src/sections/SiteHeader.jsx:102–145, ContactDock.jsx:50–81, src/styles/sections.css:162–183,1095–1117, src/components/HeroPlateShowcase.jsx:61–79, NewsCard.jsx:14–57|
|8|P1|Offer đặt unitText trực tiếp, ngoài các kiểu [Schema.org liệt kê](https://schema.org/unitText). Menu chỉ có số giá và tiền tệ. Phạm vi priceRange chưa rõ.|src/data/seoRoutes.js:177,249–260,271–281 và [UnitPriceSpecification](https://schema.org/UnitPriceSpecification)|
|9|P1|Ba tin trước liên hệ làm dài đường tìm quán. Bộ lọc có nhóm trống. Hai bài gần trùng trang bán hàng.|Xem mục 4 và [ảnh bộ lọc](audit-images/3-390.jpg)|
|10|P1/P2|Trộn phông và tệp thừa. H1 trang chủ 390 dùng Segoe UI Black cho 26 glyph theo CSS.getPlatformFontsForNode. URL latin đặt sau vi chỉ làm dự phòng tải lỗi. 12 PNG có 6 cặp trùng SHA-256, tổng 78.386.332 B, dư 39.193.166 B. Riêng PNG dự phòng bánh cuốn 8.016.722 B.|src/styles/global.css:2–49, dist/fonts, Get-FileHash trên dist/images/menu/*.png, src/components/MenuDishCard.jsx:33–41. Chưa có bằng chứng trình duyệt tải toàn bộ PNG.|

## 4. Tin tức cần chỉnh ở đâu?

**Giữ mục, giảm diện tích.** Trang chủ vẫn ưu tiên món vì tin đứng sau thực đơn và thư viện ảnh. Tuy vậy cả ba bài đều xuất hiện trước liên hệ, menu chính cũng đặt Tin tức trước Liên hệ (src/pages/HomePage.jsx:54–58, src/sections/LatestNewsSection.jsx:8, src/data/siteConfig.js:21–39). Chuyển liên hệ lên sau thực đơn, dưới đó chỉ cần một tin gọn và liên kết xem tất cả.

**Danh sách.** [Ảnh 390](audit-images/3-390.jpg) cho thấy ảnh bìa rõ, tiêu đề đầu sát đáy và nhóm Cẩm nang bị cắt bên phải trong dải lọc. Giữ ảnh nhỏ, tên, ngày 27–29/12/2026 và một dòng tóm tắt. Ẩn lọc khi chỉ có 3 bài, trong đó 2 Thực đơn, 1 Cẩm nang, 0 Thông báo. Không cần thẻ nổi bật quá lớn. Xem src/pages/NewsListPage.jsx:12–20,39–75, src/components/NewsCard.jsx:14–57, src/data/posts.js:14–25,155–164,283–292.

**Chi tiết.** [Bài ký](audit-images/5-320.jpg) cho thấy breadcrumb dài nhưng xuống dòng được. [Bài bún](audit-images/6-390.jpg) có giá ngay tóm tắt. Thân bài 16–18px, giãn dòng 1,75. Có mục lục, link thực đơn, gọi/Zalo/chỉ đường cuối bài, cột phụ lặp thao tác và tối đa 2 bài liên quan. Đặt một hành động sát tóm tắt, chia đoạn dài, bỏ ảnh ký trùng bìa và rút gọn breadcrumb hiện tại. Xem src/pages/NewsDetailPage.jsx:26,37–78,87–197, src/styles/news.css:520–527, src/data/posts.js:25,90.

|Bài trong /tin-tuc/|Giao nhau về ý định|Vai trò nên giữ|
|---|---|---|
|huong-dan-dat-banh-cuon-ky-long-phuoc/|Cao với /banh-cuon-ky/ về giá và ba bước đặt (posts.js:17–23,58–109, src/pages/KiloPage.jsx:84)|Mẫu tin nhắn gồm loại bánh, số ký, giờ muốn nhận. Dẫn về bảng giá ký và Zalo.|
|thuc-don-4-mon-nong-ngoc-dung/|Cao với /thuc-don/ và một phần bài bún (posts.js:158–164,199–264, src/pages/MenuPage.jsx:21)|Giúp chọn món theo sở thích, dẫn sang giá chính và bài so sánh, bỏ bảng giá lặp.|
|so-sanh-bun-moc-cu-cai-va-suon-non/|Trùng đoạn posts.js:234–244, nhưng có câu hỏi riêng ở :322–365|Giữ so sánh hai tô theo thành phần đã duyệt và chênh giá, dẫn sang thực đơn.|
|Cả ba với /lien-he/|Chỉ trùng thông tin phụ (posts.js:142,270,375)|Một dòng giờ và liên kết đến quán, dành hướng dẫn đường đi cho Liên hệ.|

Đây là đánh giá nội dung. Chưa kiểm truy vấn hoặc cạnh tranh thứ hạng trong Search Console. Chưa có cơ sở gộp URL, đổi canonical hay noindex bài.

## 5. Sáu website tham khảo

Đã mở từng URL ngày 30/12/2026, đọc nội dung và cấu trúc HTML trích xuất. Nhận xét UX giới hạn ở thứ tự, nhãn và cách tổ chức. Chưa kiểm giao diện từng cỡ, head, schema, hiệu năng hoặc thứ hạng của các trang này. [First Watch](https://firstwatch.com/menu) chuyển tới [trang giới hạn khu vực](https://firstwatch.com/redirect.html), chưa kiểm menu, không tính vào sáu mẫu.

|URL|Điểm UX đáng chú ý|Bằng chứng SEO trong HTML|Nên áp dụng|Nên tránh|
|---|---|---|---|---|
|[Phở 10 Lý Quốc Sư](https://pho10lyquocsu.com.vn/thuc-don)|Địa chỉ và hotline gần đầu|H1 Thực đơn, link nhóm Phở Bò và link món|Số gọi sát bảng giá|Menu nhiều tầng|
|[PHỞ24](https://www.pho-24.com/menu)|Lối tắt Cửa hàng và Xem Thực Đơn Đầy Đủ|Có liên kết hai mục, phần mở từ H2 sang H5|Hai đường vào xem món và tìm quán|Nhảy cấp tiêu đề|
|[Bánh Mì Phố](https://banhmipho.vn/thuc-don/)|Ảnh kèm thành phần|H2 Bánh mì kẹp, thành phần dạng chữ, Cửa hàng trước Tin tức|Một dòng thành phần đã xác nhận|Liệt kê dài làm khó so giá|
|[Phở Việt Nam](https://phovietnam.vn/)|Khối đặt hàng có số và địa chỉ|Tên món là liên kết cạnh giá dạng chữ|Ghép trực tiếp tên với giá|Kể chuyện dài trước món|
|[Cơm Tấm Phúc Lộc Thọ](https://comtamphucloctho.vn/)|Có lối vào Cửa hàng riêng|Link Cửa hàng, Liên hệ và địa chỉ công ty dạng chữ|Ưu tiên lối đến quán|Giỏ hàng và ngưỡng đơn tối thiểu|
|[Bánh Mì Má Hải](https://banhmimahai.vn/)|Lời kêu gọi hành động cạnh điện thoại|H1 Khởi nghiệp cùng Bánh Mì Má Hải, H2 Câu chuyện từ biển cả|Đặt hành động gần số gọi|Dùng thông điệp nhượng quyền cho khách ăn sáng|
