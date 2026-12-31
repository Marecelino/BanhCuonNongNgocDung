# Phiếu triển khai sau duyệt

30/12/2026 · Giờ Việt Nam · [Tổng quan và mã URL](seo_audit_v3.md) · [Lịch 90 ngày](seo_90_day_plan.md)

**ĐỀ XUẤT** · Mỗi dòng dùng ngân sách công cụ **0 đồng**, công sức tính bằng giờ làm dự kiến, không tính thời gian chờ xác minh hoặc Google xét duyệt. P0 có thể gây khách đi sai hoặc đến ngoài giờ. Chưa có P0 kỹ thuật được xác nhận trong [kiểm tra công khai](seo_audit_v3.md). Không lấy thiếu quyền làm lỗi.

## Nhật ký sau duyệt · 31/12/2026

- **ĐÃ XÁC MINH cục bộ** · Việc 9 chỉnh lời mở và phần hẹn giờ U06, gộp hướng dẫn chấm U09, đưa gợi ý khẩu vị lên đầu U17 trong src/data/localSeoPosts.js và src/data/posts.js. Giữ URL, giá và ngày. Đã xem ảnh trước/sau ở 390 và 1440 px, kiểm chiều rộng ba bài ở 8 cỡ từ 320 đến 1440 px, không phát hiện tràn ngang hay lỗi console. Ảnh bún chả trong source-assets/menu đều 474 × 355, chưa thay.
- **ĐÃ XÁC MINH cục bộ** · Việc 6 dùng src/main.jsx để nạp src/previewEvents.js một lần cho mỗi tài liệu khi bật thử. Trong PowerShell chạy `$env:VITE_PREVIEW_EVENTS='1'; npm run dev -- --host 127.0.0.1` rồi xem Console với bộ lọc [preview]. Dừng server và bỏ biến bằng `Remove-Item Env:VITE_PREVIEW_EVENTS`. Chỉ log trường trong danh sách cho phép. Không ghi dữ liệu lên máy chủ. Đã thử U01, U02, U03, U05, U06 ở 390 và 1440 px với điều hướng ngoài bị chặn, nhấp đúp Gọi, Enter Zalo, chạm Maps và cuộn menu. Ghi ba lượt liên hệ mỗi trang, thêm một view_menu trên U01 và U02. Chưa kiểm toàn bộ tình huống tab nền và quay lại từ bộ nhớ. Không có chuỗi sự kiện thử trong JS production.
- Cả hai đợt đạt npm run lint và npm run build, kiểm SEO 0 lỗi, 0 cảnh báo. Chưa deploy, chưa đo lại Lighthouse hoặc p75 thực địa sau chỉnh. Việc 1–5, 7–8 còn phụ thuộc quyền quản lý, dữ liệu hoặc ảnh thật. Dùng [prompt Skydive](skydive_search_console.md) cho phần Search Console của việc 3–4. Chưa gửi sitemap trong phiên này.

## Công việc theo ảnh hưởng

|Mã · ưu tiên|Bằng chứng → tác động|Thay đổi tối thiểu|Người · giờ · công cụ|Phụ thuộc · rủi ro|KPI và nghiệm thu|
|---|---|---|---|---|---|
|1 P0|[Maps](local_seo_strategy.md) khác số nhà ở src/data/restaurant.js:4–22 → nguy cơ sai cửa.|Chụp số nhà tại chỗ, kiểm lối vào, chỉnh địa chỉ trên hồ sơ hiện hữu. Chỉ dời ghim nếu kiểm thực địa chứng minh lệch. Không sửa website.|Chủ quán · 1–2 · GBP|Quyền quản lý, chứng cứ, duyệt công khai. Dời nhầm ghim hoặc tạo trùng.|Đúng 353D Lã Xuân Oai, P. Long Phước, TP.HCM và ghim dẫn đúng cửa khi mở lại ẩn danh trên điện thoại. Đang chờ duyệt chưa tính xong.|
|2 P0|[Lịch công khai](local_seo_strategy.md) thứ Tư lệch dữ liệu src/data/restaurant.js:4–22 → khách đến ngoài giờ.|Sửa lịch sai trên GBP. Tách nhận đơn trước 05:00 và chờ xác nhận giờ lấy khỏi giờ mở cửa.|Chủ quán · 0,5–1 · GBP|Quyền và lịch đặc biệt. Nhầm nhận đơn với phục vụ.|Đối chiếu 7/7 ngày 05:00–10:30, xem lại sau xuất bản. Lưu ngoại lệ nếu chủ xác nhận.|
|3 P1|[Thiếu mốc tài khoản](seo_90_day_plan.md) → không thể quy kết thay đổi.|Xuất dữ liệu tổng hợp trước P0 nếu kịp, lặp ngày 14, 30, 60, 90. Không cần sửa file.|Chủ + SEO · 1–2 mỗi mốc · GBP, GSC, PSI|Quyền xem và ngày dữ liệu. Lệch kỳ, cộng trùng.|5 mốc có kỳ đo, nguồn, bộ lọc, số hoặc lý do thiếu. Không biến số thiếu thành 0.|
|4 P1|[18 URL](seo_audit_v3.md#kiem-ke) có trong sitemap, chưa rõ index → có thể bỏ sót trang chính.|Kiểm URL và sitemap trong GSC. Ghi lần crawl, trạng thái, lý do loại, canonical do Google chọn và do site khai. Chỉ mở việc sửa nếu tái hiện được.|SEO + web · 2–3 · GSC, validate:seo|Quyền, hạn mức. Nhầm kiểm trực tiếp với đã index.|18 dòng kết quả hoặc danh sách còn chờ có lý do. Chốt riêng số đã index, ưu tiên 5 trang chính. Nếu chặn thật, chuyển P0.|
|5 P1|[Tên và danh mục Maps](local_seo_strategy.md) cần kiểm với biển, [6 đối thủ](competitor_analysis.md) cho thấy giá trị của URL rõ → khách tìm đúng quán, đúng giá.|Kiểm tên thật, ngành phù hợp nhất, số, URL U01 và trường menu U02 nếu hỗ trợ. Không nhồi từ khóa. Kiểm lại nhóm A–C ngày 30 và 90.|Chủ + SEO · 1–2 · GBP|1–2, biển và quyền. Chọn sai ngành hoặc thay tên thiếu căn cứ.|Số trường khớp / trường khả dụng, từng URL mở đúng trang 200 trên mobile. Lưu trường không hỗ trợ.|
|6 P1|CTA tại src/sections/ContactDock.jsx:4–14 và src/pages/NewsDetailPage.jsx:129–137 → dễ đếm hai lần.|Thử cục bộ [bốn sự kiện](seo_90_day_plan.md) tại một điểm chung src/components/SiteLayout.jsx:15–33,47. Đánh dấu vùng menu U01 và U02 khi cần. Không nhúng dịch vụ mới.|Web + SEO · 3–5 · trình duyệt, bộ kiểm repo|Duyệt thử, CSP, riêng tư. Rủi ro cản gọi, lộ dữ liệu.|4/4 đúng kỳ vọng, không lặp khi chạm icon, không phát request ngoài. Chưa có nơi nhận hợp lệ thì chỉ nghiệm thu thử nghiệm.|
|7 P1|[Ảnh lặp giữa bài và trang](keyword_mapping.md) → khó phân biệt phần bán, cửa quán.|Thu ảnh theo [danh mục](local_seo_strategy.md), thay có chọn lọc tại src/data/menu.js:119–131 và localSeoPosts.js theo bài, giữ ảnh nội bộ.|Chủ + web · 3–6 · máy ảnh sẵn có, Lighthouse|Quyền ảnh, đúng món. Rủi ro lộ mặt khách, tăng LCP.|Số ảnh được duyệt và số bìa lặp trước/sau. Mỗi ảnh thay có alt đúng, kích thước phù hợp, không lỗi tải.|
|8 P1|[Phản hồi chưa quan sát đủ](local_seo_strategy.md) → có thể bỏ sót ý kiến thật.|Rà hàng tuần, mời trung lập, chỉ trả lời công khai khi có duyệt. Không sửa repo.|Chủ · 0,5 mỗi tuần · GBP|Quyền, quy trình phản hồi. Lộ thông tin khách hoặc thiên lệch lời mời.|Số phản hồi đã xử lý / số nhận được, số chờ và lý do. Không thưởng hay lọc theo sao.|
|9 P1|[U05/U12, U03/U13/U16, U07/U11/U18](keyword_mapping.md) → dễ dẫn sai trang đích.|Kiểm 5 trang trước. Chỉ sửa câu mở, ảnh, liên kết của bài cần chỉnh. Giữ URL, giá và ngày thật. Chờ bằng chứng với U12, U15.|Biên tập + chủ + SEO · 5–8 · GSC, validator|1–2, 4, 7. Mất ý định riêng hoặc thay giá vô tình.|18 đích được rà, 13 quyết định, link đúng và giá khớp. Xem lại truy vấn theo URL và hành động, chưa chuyển hướng.|
|10a P2|[U02 có 1 lượt LCP 3,038 s](seo_audit_v3.md), JS bản đồ trên U01/U05 → cần phân biệt dao động với lỗi lặp.|Đo lại 3 lần, xem thứ tự tải ảnh và iframe. Chỉ thử tối ưu kích thước hoặc thời điểm tải ngoài màn đầu nếu lặp.|Web · 2–4 · Lighthouse, PSI|Môi trường đồng nhất. Hoãn nhầm ảnh LCP hoặc mất bản đồ.|Lưu ba lượt và trung vị, KB từng nhóm, bản đồ hoạt động. Dùng ngưỡng kiểm bên dưới.|
|10b P2|[Chưa có mốc AI](ai_search_strategy.md) → có thể bỏ sót nguồn dẫn sai.|Chạy lại bộ câu hỏi, kiểm nguồn và báo cáo nếu có. Không đổi bot hay thêm llms.txt.|SEO · 1–2 mỗi mốc · GSC, Bing Webmaster Tools, giao diện miễn phí khả dụng|Quyền và tính năng theo khu vực. Nhầm nhắc tên với dẫn web.|5 nền tảng × 4 câu mỗi kỳ, ghi cả tình huống không thử được. Phân loại URL và lỗi dữ kiện, không đặt chỉ tiêu trích dẫn.|

## Đối chiếu chức năng · ĐÃ XÁC MINH trong repo, quyết định là ĐỀ XUẤT

Đường dẫn tính từ gốc repo. Không có chức năng cần **THAY THẾ** toàn bộ. Với hạng mục đã đúng, dòng mã là điểm kiểm tra hồi quy.

|Chức năng|Quyết định|File, dòng và phạm vi|
|---|---|---|
|Dữ liệu quán, giá, liên hệ|GIỮ|src/data/restaurant.js:4–22, menu.js:4–115, src/components/ContactActions.jsx:4–10. Việc 1–2 sửa nguồn bên ngoài.|
|Route, URL chuẩn, title, mô tả, OG|GIỮ|src/data/siteConfig.js:4–19,56, seoRoutes.js:18–175, scripts/prerender.mjs:37–104. Chưa đổi redirect cho alias có canonical đúng.|
|HTML tĩnh và hydration|GIỮ|scripts/prerender.mjs:134–191, src/main.jsx:12–18. Bảo toàn chữ, ảnh và anchor trước JS.|
|robots, sitemap, 404|GIỮ|scripts/prerender.mjs:105–132,175–191, src/data/seoRoutes.js:129–144. Kiểm HTTP thật riêng với HTML lỗi.|
|Restaurant|GIỮ|src/data/seoRoutes.js:183–215. Duy trì một @id, không tạo LocalBusiness thứ hai.|
|Menu, MenuItem, Offer, đơn vị, OfferCatalog|GIỮ|src/data/seoRoutes.js:9–16,262–291. Kiểm đủ 9 món và 5 đơn vị, không nhân Product.|
|BreadcrumbList, CollectionPage, Article|GIỮ|src/data/seoRoutes.js:218–231,292–333. So ngày với bài hiển thị, không tự cập nhật ngày.|
|Xuất bản, bài liên quan, link theo ý định|CẢI THIỆN|src/data/posts.js:12–17,87,169,237–266, src/data/localSeoPosts.js:48–cuối, src/pages/NewsDetailPage.jsx:44–58,94–137,169–176. Việc 9 giữ bộ lọc, điều chỉnh anchor theo bài. Loại src/data/postDrafts.js:16–464 khỏi kế hoạch đăng.|
|Điều hướng, trang chính, CTA|GIỮ|src/pages/HomePage.jsx:8–41, MenuPage.jsx:21,143–154, KiloPage.jsx:50–107, ContactPage.jsx:11–89, NewsListPage.jsx:15–25. Kiểm lặp nút ở U06 trước khi quyết định đổi.|
|Ảnh và chi phí tải|CẢI THIỆN|Việc 7, 10a. src/data/menu.js:119–131, src/components/GoogleMapEmbed.jsx:3–17. Không trì hoãn ảnh chính.|
|Bốn sự kiện có kiểm chứng|CÒN THIẾU|Việc 6. src/sections/HeroSection.jsx:29–44, MenuSection.jsx:15,135–150. Không suy đoán số liệu từ href.|
|Kiểm SEO khi build và CSP|GIỮ|package.json:7–15, scripts/validate-seo.mjs:23–95,284–300,384–445, vercel.json:22–25. Không thêm plugin.|

## Nghiệm thu từng đợt sau khi được duyệt

1. Ghi ảnh và số đo trước, thay một nhóm nhỏ ở nhánh riêng. Chạy npm run lint và npm run build, kiểm log prerender và validate:seo. Nếu lỗi thì dừng phát hành, hoàn tác riêng thay đổi gây lỗi.
2. Đọc HTML trước JS và sau hydration, kiểm 18 URL, trang lỗi, link nội bộ, sitemap, canonical, giá và JSON-LD. Đối chiếu CSP thực tế với cấu hình, không thêm tài nguyên ngoài, không có lỗi console mới. Xác nhận status thật ở môi trường được phép.
3. So ảnh trước/sau ở 320, 360, 390, 430, 768, 1024, 1280, 1440 px. Kiểm giá, CTA, menu, tràn ngang, bàn phím, giảm chuyển động. Thử đích mà không gọi hoặc nhắn.
4. Đo cùng sáu trang, cùng cấu hình ba lượt. Mục tiêu LCP ≤ 2,5 giây, CLS ≤ 0,1, Lighthouse không giảm quá 5 điểm so với mốc. Theo dõi INP thực địa p75 ≤ 200 ms khi đủ mẫu, tách tương tác mô phỏng. Không xác nhận đạt thực địa bằng lab.
5. Ghi quyết định và người duyệt riêng trước mọi hành động công khai.
