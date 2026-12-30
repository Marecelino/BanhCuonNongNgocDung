# Kế hoạch cập nhật và kết quả triển khai

## Nhật ký thực hiện 30/12/2026

**Đã triển khai P0–P2 trong repo. Chưa phát hành.** Các bảng phía dưới ghi đề xuất và ước tính ban đầu. [Báo cáo kiểm lại](ui_ux_seo_audit.md) ghi rõ giới hạn.

|Pha|Tệp đã cập nhật (đường dẫn từ gốc)|Kết quả|
|---|---|---|
|P0|src/data/{menu,restaurant,posts,seoRoutes}.js, src/pages/{KiloPage,NewsDetailPage}.jsx, src/sections/GallerySection.jsx|Lint và build đạt. Sau khi chủ quán xác nhận, đưa đủ 9 món và lịch tuần vào bản P1, phân biệt giờ nhận đặt trước với giờ bán.|
|P1|docs/PROJECT_BRIEF.md, scripts/validate-seo.mjs, src/data/{menu,restaurant,posts,seoRoutes,siteConfig}.js, src/components/{HeroPlateShowcase,NewsCard,SiteLayout}.jsx, src/pages/{HomePage,KiloPage,MenuPage,NewsListPage,NewsDetailPage}.jsx, src/sections/{ContactDock,HeroSection,LatestNewsSection,MenuSection,SiteHeader}.jsx, src/styles/{components,global,news,sections,tokens}.css|Lint, build đạt. Kiểm bàn phím phát hiện thanh dưới chưa hiện khi nhảy đến #thuc-don. Đã chỉnh vùng quan sát hero và kiểm lại.|
|P2 và kiểm lại|src/data/{menu,posts,seoRoutes}.js, src/components/{ArticleBlocks,ContactActions,FloatingZalo,HeroPlateShowcase,MenuDishCard,NewsCard}.jsx, src/pages/{ContactPage,KiloPage,MenuPage,NewsDetailPage}.jsx, src/sections/{ContactSection,GallerySection,HeroSection,MenuSection}.jsx, src/styles/{global,news,sections,tokens}.css, scripts/validate-seo.mjs|Lint đạt, build cuối 0 lỗi và 0 cảnh báo SEO. Có hai lần Vite không dọn được dist/icons/zalo.png khi máy chủ thử nghiệm còn giữ tệp. Đã dừng máy chủ và build lại thành công.|
|Bằng chứng và hướng dẫn|ui_ux_seo_audit.md, update_plan.md, docs/NEWS_SEO_GUIDE.md, audit-images/updated/|Có ảnh trước và sau, checks.json và lighthouse.json. Không thay vercel.json, package.json hay lockfile trong đợt này.|

**Ảnh cục bộ.** Di chuyển 12 PNG và bun-thit-nuong.webp từ public/images/menu/ sang source-assets/menu/ để bảo toàn bản gốc. Danh sách chính xác nằm bên dưới. Không xóa bản gốc trùng nhau. Biến thể mới trong public/images/menu/ gồm 5 JPEG dự phòng, 4 WebP 720px và 4 WebP thu nhỏ.

- source-assets/menu/ — `banh-cuon-ky.png`, `banh-cuon-nong.png`, `bun-cha-ha-noi.png`, `bun-moc-cha-cu-cai-trang.png`, `bun-moc-suon-non.png`, `bun-thit-nuong.png`, `bun-thit-nuong.webp`, `Bánh cuốn ký.png`, `Bánh cuốn.png`, `BÚN CHẢ HÀ NỘI.png`, `Bún mọc chả.png`, `Bún mọc sườn non.png`, `Bún thịt nướng.png`
- public/images/menu/ — `banh-cuon-ky-720.webp`, `banh-cuon-ky.jpg`, `banh-cuon-nong-720.webp`, `banh-cuon-nong-mini.webp`, `banh-cuon-nong.jpg`, `bun-cha-ha-noi-mini.webp`, `bun-cha-ha-noi.jpg`, `bun-moc-cha-cu-cai-trang-720.webp`, `bun-moc-cha-cu-cai-trang-mini.webp`, `bun-moc-cha-cu-cai-trang.jpg`, `bun-moc-suon-non-720.webp`, `bun-moc-suon-non-mini.webp`, `bun-moc-suon-non.jpg`

**Còn lại khi phát hành.** Kiểm mã HTTP 404 và canonical trên đúng bản Vercel mới, đo lại LCP với mạng thật, ghi nhận INP khi có dữ liệu. Kiểm thử trên điện thoại thực tế. Không thay số nhà, giờ, giá hoặc đích liên hệ đã duyệt. Ảnh món dùng tệp có sẵn trong repo. Chưa có ảnh mặt tiền đã duyệt nên thư viện chỉ hiển thị bốn món.

## Kế hoạch ban đầu


Đối chiếu số # với [báo cáo và ảnh](ui_ux_seo_audit.md). Mục tiêu cho khách ở gần là biết món, giá, giờ và địa điểm ngay màn đầu, mở gọi, Zalo hoặc bản đồ bằng một chạm. Không thêm backend, giỏ hàng, ảnh ngoài, thư viện mới hay thay CSP. Đường dẫn trong bảng tính từ src/ trừ tệp ghi rõ ở gốc. Ước tính cho một người, chưa gồm thời gian chờ xác nhận.

## P0 · Thông tin phải xác minh trước phát hành

|Vấn đề|Cách làm|Tệp dự kiến|Công|Rủi ro|Nghiệm thu|
|---|---|---|---|---|---|
|#1 Hai món chưa duyệt và tên món 3.000đ lệch|Chốt bán, giá, đơn vị và tên với chủ quán. Chỉ đưa danh sách đã duyệt vào UI và schema. Rà mọi đoạn viết tay.|data/menu.js, data/posts.js, data/seoRoutes.js, docs/PROJECT_BRIEF.md ở gốc|2–3 giờ|Ẩn nhầm món đang bán|So từng hàng ở /, /thuc-don/, /banh-cuon-ky/, bài, Menu và OfferCatalog. Không còn tên lệch hay món ngoài danh sách duyệt.|
|#2 Ngày bán và thời điểm nhận đặt|Đối chiếu ghi chú xác nhận với chủ quán. Chỉ công bố lịch đã chốt. Viết rõ giờ bán 05:00–10:30, bỏ ngụ ý nhận sớm nếu chưa duyệt. Dùng chung dữ liệu giờ và số cho schema.|data/restaurant.js, data/posts.js, data/seoRoutes.js, pages/MenuPage.jsx, pages/ContactPage.jsx|2–4 giờ|Lịch sai khiến khách đến hụt|Tìm toàn bộ HTML, mô tả và JSON-LD. Không có lịch trái nhau, địa chỉ cũ hoặc hứa nhận sớm ngoài xác nhận.|
|Đích liên hệ và HTTP chưa kiểm thật|Sau khi có bản preview được duyệt, mở tel, Zalo, Maps, so ghim nhúng và hồ sơ. Kiểm GET URL hợp lệ và đường dẫn không tồn tại. Chỉ sửa nếu sai.|data/restaurant.js, components/GoogleMapEmbed.jsx, vercel.json và scripts/prerender.mjs ở gốc nếu có lỗi|1–2 giờ|Thử nhầm bản cũ, thay nhầm ghim|Ghi mã bản build. 8 URL trả 200 sau chuẩn hóa, URL lạ trả 404 và noindex. Gọi đúng 0388506360, Zalo đúng quán, Maps giữ [link chủ cung cấp](https://maps.app.goo.gl/RoiN2qYnvUcMYCFQ6), kiểm 353D Lã Xuân Oai, P. Long Phước, TP.HCM. CSP nguyên vẹn.|

## P1 · Xem món, đến quán và tiếp cận

|Vấn đề|Cách làm|Tệp dự kiến|Công|Rủi ro|Nghiệm thu|
|---|---|---|---|---|---|
|#3 Nút che chữ|Điện thoại dùng một thanh Gọi, Zalo, Chỉ đường sau hero, chừa safe area và khoảng cuối. Trước đó dùng nút trong luồng. Ẩn nút về đầu ở màn hẹp. Tablet không đặt nút lên vùng đọc.|components/SiteLayout.jsx, FloatingZalo.jsx và ScrollToTop.jsx trong components, sections/ContactDock.jsx, styles/components.css, styles/sections.css|4–6 giờ|Mất Zalo trước khi thanh hiện|Ở đầu, giữa và cuối mọi trang không che tên, giá, mục lục, tiêu đề hay focus. Không có hai nút Zalo đè nhau.|
|#4 Thiếu giá và Maps đầu trang|Đưa tên món và giá lấy từ menu lên trước ảnh, địa chỉ là link Maps. Rút gọn nhãn gọi ở 320. Thêm danh sách tên–giá gọn trước thẻ ảnh, dùng cùng dữ liệu.|sections/HeroSection.jsx, MenuSection.jsx trong sections, components/HeroPlateShowcase.jsx, pages/MenuPage.jsx, styles/sections.css|4–6 giờ|Hai giá khác nhau khi đổi ảnh|320×640 thấy giá, giờ, địa chỉ, gọi, Zalo, chỉ đường và lối xem món. Chọn ảnh cập nhật đúng nhãn. Khách so được 4 giá trước thẻ lớn.|
|#5 Tràn ngang|Sửa lưới Liên hệ và khung bản đồ. Thử minmax(0, 1fr), min-width: 0, iframe rộng 100% và xếp dọc ở 768 nếu hai cột chưa đủ chỗ. Không giấu tràn toàn trang.|styles/sections.css, components/GoogleMapEmbed.jsx nếu cần|2–4 giờ|Sửa lưới làm co ảnh|scrollWidth ≤ clientWidth ở 8 cỡ cho 9 trang, cả khi menu mở. Không cắt nút.|
|#6 Chữ nhỏ và #10 trộn font|Tách latin/vi thành font-face theo unicode-range đúng glyph. Tăng cỡ đọc và vùng chạm, giữ nhãn số nguyên dòng.|styles/global.css, styles/tokens.css, styles/sections.css, styles/components.css, styles/news.css|3–5 giờ|Tăng tải font và xuống dòng|Rendered Fonts hiển thị đúng tiếng Việt và số. Chữ ≥16px, mục tương tác ≥44×44px, tương phản ≥4,5:1. Kiểm 200% zoom.|
|#7 Focus ẩn, tab ảnh|Dùng inert khi đóng, Escape và trả focus cho nút mở. Dùng button aria-pressed cho ảnh, một link mô tả cho mỗi thẻ tin.|sections/SiteHeader.jsx, sections/ContactDock.jsx, components/HeroPlateShowcase.jsx, components/NewsCard.jsx|3–5 giờ|Kẹt focus hoặc mất nhãn|Tab và Shift+Tab bỏ qua vùng ẩn. Enter/Space đổi món, đọc được trạng thái, Escape đóng menu. Skip link và reduced motion vẫn hoạt động.|
|#8 Schema đơn vị|Dùng priceSpecification kiểu UnitPriceSpecification khi có đơn vị. Đồng bộ priceCurrency, giá, đơn vị. Chốt phạm vi priceRange hoặc bỏ nếu mơ hồ. Thêm kiểm tra dữ liệu render.|data/seoRoutes.js, scripts/validate-seo.mjs ở gốc|2–4 giờ|Trùng giá ở hai thuộc tính|Validator Schema.org không báo unitText trên Offer. Kiểm từng giá và đơn vị với HTML. Canonical tự trỏ, sitemap 8 URL, không có 404 trong sitemap.|
|#9 Tin trước liên hệ và lọc rỗng|Đổi thứ tự, giữ một tin sau liên hệ. Ba bài cùng cấp, ẩn lọc. Chỉ bật lại khi đủ bài để lọc hữu ích, bỏ nhóm rỗng.|pages/HomePage.jsx, data/siteConfig.js, sections/LatestNewsSection.jsx, pages/NewsListPage.jsx, components/NewsCategoryFilter.jsx, styles/news.css|3–4 giờ|Tăng độ sâu liên kết|Liên hệ trước Tin trong menu lẫn trang chủ. Ba bài có link HTML từ danh sách, tối đa hai lần đi từ trang chủ.|
|#9 Nội dung trùng|Theo bảng ý định mục 4, chuyển bài ký sang mẫu nhắn, bài bốn món sang hướng dẫn chọn, giữ bài bún. Đặt link đích sát tóm tắt, bỏ ảnh lặp.|data/posts.js, pages/NewsDetailPage.jsx, components/ArticleBlocks.jsx|4–6 giờ|Thay URL hoặc mất chi tiết hữu ích|Giữ slug và canonical. Mỗi bài có một câu hỏi riêng, ngày đúng, breadcrumb, ảnh có alt, bài liên quan, đường đến menu, gọi, Zalo, Maps.|

## P2 · Hoàn thiện hình ảnh

|Vấn đề|Cách làm|Tệp dự kiến|Công|Rủi ro|Nghiệm thu|
|---|---|---|---|---|---|
|#10 PNG trùng và OG chung|Đối chiếu hash và tham chiếu, giữ bản gốc ngoài vùng publish sau duyệt. Nén fallback, chọn ảnh nội bộ đúng nội dung cho từng trang khi có ảnh thật.|public/images/menu/ ở gốc, data/menu.js, data/siteConfig.js, data/seoRoutes.js|2–4 giờ|Mất ảnh dự phòng|Không mất bản gốc. Thử tắt WebP, mọi ảnh và og:image có tệp, không URL ảnh bên ngoài, tổng byte giảm.|
|Khoảng cách và ảnh bìa|Giữ tông kem xanh, giảm khoảng trống trước giá và dùng ảnh nhỏ đồng tỷ lệ trong danh sách.|styles/tokens.css, styles/news.css, styles/sections.css|2–3 giờ|Cắt phần món|So ảnh trước/sau ở 320, 768, 1440. Thấy món chính, không kéo méo, không đẩy giá khỏi màn đầu.|

## Sơ đồ và wireframe đề xuất

Giữ URL. Trang chủ → Thực đơn · Bánh cuốn ký · Liên hệ · Tin tức → ba bài. Trang 404 giữ đường về trang chủ và thực đơn. Chọn bố cục ưu tiên giá vì ảnh lớn hiện đẩy giá khỏi màn 320. Giữ ảnh món làm điểm nhấn bên phải khi màn rộng.

~~~text
TRANG CHỦ · 320–430                  TRANG CHỦ · 1024–1440
[Tên quán                   ☰]       [Tên] [Thực đơn] [Ký] [Liên hệ] [Tin] [Gọi]
[Bánh cuốn nóng · 30.000đ]            [Món + giá      ]  [Ảnh món được chọn]
[05:00–10:30]                        [Giờ + địa chỉ  ]  [Ảnh nhỏ lựa chọn]
[353D Lã Xuân Oai, Long Phước ↗]     [Gọi][Zalo][Chỉ đường][Thực đơn]
[Gọi] [Zalo] [Chỉ đường]             [Tên món và giá theo nhóm]
[Xem thực đơn] [Ảnh món]             [4 thẻ món] [Theo ký] [Món thêm]
[4 dòng tên ............ giá]        [Liên hệ | Bản đồ]
[Theo ký] [Thêm] [Ảnh chi tiết]      [Ảnh quán đã duyệt] [1 tin + xem tất cả]
[Liên hệ] [Bản đồ] [Ảnh] [1 tin]
[Thanh 3 nút khi cuộn, chừa chỗ]

TIN TỨC · 320–430                    TIN TỨC · 1024–1440
[Trang chủ / Tin tức]                [Trang chủ / Tin tức] [Thực đơn] [Đến quán]
[H1] [Thực đơn] [Đến quán]           [H1]
[Ảnh nhỏ | Tiêu đề + ngày] × 3       [Ảnh 1]      [Ảnh 2]      [Ảnh 3]
[Tóm tắt ngắn mỗi bài]               [Tên + ngày và tóm tắt từng bài]
[Liên hệ]                            [Liên hệ]
~~~

Tablet 768 giữ menu thu gọn, hai cột món, danh sách tin từng hàng có ảnh bên trái. Hero hai cột chỉ khi đủ chỗ cho nhóm hành động, nếu thiếu thì xếp dọc. Dùng lại token rice #FBF8F0, leaf #315B45, chili #A94332, ink #282A24. Đề xuất khoảng cách 8/16/24/32px, chữ thân 16–18px, dòng 1,6–1,75.

## Kiểm sau mỗi pha nếu được duyệt

1. Chạy npm run lint và npm run build, ghi tệp đã đổi, log và tồn đọng. Đối chiếu menu, NAP, JSON-LD, robots, sitemap, fragment. Không nới vercel.json.
2. Chụp lại ma trận 9 trang ở 320, 360, 390, 430, 768, 1024, 1280, 1440. Kiểm console, hydration, phím, focus, xoay ngang, chạm, cuộn, đích liên hệ và 404. Không gửi tin hoặc thực hiện cuộc gọi thử.
3. Khi có môi trường đo, chạy Lighthouse mobile 3 lượt lạnh mỗi mẫu trang, lưu phiên bản, điều kiện và trung vị. Xem LCP, CLS và TBT trong lab. INP cần tương tác thực, không thay bằng TBT. Đối chiếu dữ liệu thực p75 khi đủ mẫu với LCP ≤2,5s, INP ≤200ms, CLS ≤0,1. Nếu thiếu ghi chưa kiểm.
4. Dừng trước phát hành. Chỉ phát hành sau phê duyệt riêng.
