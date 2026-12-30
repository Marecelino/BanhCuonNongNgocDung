# Kiểm tra giao diện lần 2 · Bánh Cuốn Nóng Ngọc Dung

30/12/2026 · [Website đang chạy](https://banh-cuon-nong-ngoc-dung.vercel.app/) · [Báo cáo Prompt 1](ui_ux_seo_audit.md) · [Kế hoạch gốc](update_plan.md)

**Giữ bố cục hiện tại trong repo. Chỉnh cách đổi món, thời điểm hiện thanh liên hệ và focus bàn phím. Hoãn hiệu ứng mới.** Bản Vercel cũ chưa phục vụ các trang riêng. Bản build mới còn 3/6 trang mẫu vượt LCP 2,5 giây. Chỉ kiểm tra và ghi báo cáo, chưa sửa nguồn hay deploy.

## 1. Đối chiếu độc lập

Đã đọc đủ hai tệp. Chạy lại npm run lint và npm run build đều thoát mã 0. React 19.3.1, Vite 8.3.7. Build client, SSR và prerender sinh 8 trang cùng 404. Kiểm SEO tích hợp báo 0 lỗi, 0 cảnh báo. Đối chiếu riêng [HTML build](audit-images/v2/prerender.json), [GET Vercel](audit-images/v2/live.json) và ảnh mục 7. Cần kiểm đủ tệp chưa được Git theo dõi trong bản chuẩn bị phát hành, nhất là ảnh và trang mới.

|Hạng mục|Repo sau build|Vercel tại thời điểm đo|
|---|---|---|
|Nhận dạng|index-AFv5jyD9.js, index-BGljdtdx.css. [Tắt JS](audit-images/v2/repo-nojs.jpg) vẫn có H1, nội dung và ảnh chính.|index-DQx8S3e5.js, index-X7z_uvnu.css. HTML có `<div id="root"></div>`, [tắt JS trắng trang](audit-images/v2/live-nojs.jpg).|
|Điều hướng và SEO|8 canonical tự trỏ, H1 và metadata theo trang, sitemap 8 URL. Restaurant, Menu, BreadcrumbList, Article theo loại trang. 404 noindex.|8 URL và /missing/ đều HTTP 200, cùng title, cùng H1 trang chủ sau JS. Điều hướng theo đoạn trong trang. /sitemap.xml trả HTML, /robots.txt chỉ cho phép thu thập. Chưa có thực đơn, đặt ký, liên hệ, danh sách và ba bài dưới dạng trang riêng. **Soft 404**.|
|Thông tin quán|353D Lã Xuân Oai, P. Long Phước, TP.HCM · 0388 506 360 · 05:00–10:30 cả tuần. Nhận đặt trước 05:00. Chả thêm 3.000đ. Có hai loại chả nguyên cây 90.000đ/cây nửa ký.|Cùng tên, địa chỉ, điện thoại, giờ bán, Maps và 9 mức giá tương ứng. Còn ghi “Topping thêm” thay cho “Chả thêm”. Restaurant thiếu dayOfWeek, priceRange 30–60 nghìn không bao quát toàn bộ giá. Repo bỏ khoảng này.|
|CSP|vercel.json:22–25 giới hạn img-src 'self' data: và cho phép khung Google Maps hiện có.|Danh sách cho phép ảnh còn img.icons8.com. Riêng khai báo này chưa chứng minh có tải ảnh ngoài.|

### Trạng thái 13 việc

Đánh giá theo tiêu chí nghiệm thu trong kế hoạch, trên repo trừ việc yêu cầu HTTP và ứng dụng thật. **8 đã xong, 5 làm dở, 0 chưa làm, 0 làm sai**. Các dòng “đã xong” chỉ áp dụng cho bản kiểm cục bộ. Đường dẫn mã bên dưới tính từ src/ trừ khi ghi rõ.

|Pha · việc|Trạng thái|Bằng chứng kiểm lại và phần còn thiếu|
|---|---|---|
|P0 #1 · Tên, giá và đơn vị|ĐÃ XONG|data/menu.js:10–55,78–92,109–114, docs/PROJECT_BRIEF.md:23–31 ở gốc và [HTML/JSON-LD](audit-images/v2/prerender.json). Đủ 9 món, gồm chả lụa và chả quế chiên đã xác nhận.|
|P0 #2 · Ngày bán và đặt sớm|ĐÃ XONG|data/restaurant.js:5–22, data/seoRoutes.js:184–212, data/posts.js:62–74, pages/KiloPage.jsx:20,79–80. Giờ nhận đặt và giờ bán tách biệt, lịch tuần đã được chủ quán xác nhận.|
|P0 · Liên hệ và HTTP|LÀM DỞ|Đúng href tel, Zalo và [Maps đã duyệt](https://maps.app.goo.gl/RoiN2qYnvUcMYCFQ6). [Map tải được](audit-images/v2/map-768.jpg). Chủ quán xác nhận đích. Chưa kiểm mở ứng dụng trên máy thật, đối chiếu ghim với hồ sơ doanh nghiệp và HTTP bản mới trên Vercel. [URL lạ bản cũ trả 200](audit-images/v2/live.json).|
|P1 #3 · Nút nổi|LÀM DỞ|pages/HomePage.jsx:23–50, components/SiteLayout.jsx:15–33,47–50. Có thanh ba nút nhưng [biến mất sớm](audit-images/v2/precontact.jpg).|
|P1 #4 · Giá, Maps và danh sách nhanh|ĐÃ XONG|sections/HeroSection.jsx:10–34, sections/MenuSection.jsx:43–46, pages/MenuPage.jsx:48–51. [Màn đầu 320](audit-images/v2/0-320.jpg) đủ thông tin, [4 giá nhanh](audit-images/v2/1-320.jpg). Nhãn đổi đúng, vị trí khi cuộn còn vấn đề ở mục 2.|
|P1 #5 · Tràn ngang|ĐÃ XONG|[72 lượt kiểm](audit-images/v2/checks.json) đạt trên repo, kể cả mở menu ở cỡ có menu thu gọn. [Bản đồ thật 768](audit-images/v2/map-768.jpg) vừa khung.|
|P1 #6, #10 · Chữ, font, độ tương phản|LÀM DỞ|styles/global.css, styles/tokens.css:3–28 và [kiểm font](audit-images/v2/checks.json). Chữ đạt 16px trong mẫu, Be Vietnam Pro hiển thị tiếng Việt. Số điện thoại còn xuống dòng. Chưa kiểm zoom trình duyệt thật 200%.|
|P1 #7 · Focus và đổi ảnh|LÀM DỞ|sections/SiteHeader.jsx:19–49,116, components/HeroPlateShowcase.jsx:4–21, components/NewsCard.jsx:46. inert, Escape, Tab ngược, skip link, Enter/Space và aria-pressed hoạt động trong mẫu. [Viền focus desktop vô hình](audit-images/v2/desktop-focus.jpg).|
|P1 #8 · Schema đơn vị|LÀM DỞ|data/seoRoutes.js:9–15,265–285 và scripts/validate-seo.mjs:23–78,266–294,393 trở đi ở gốc. UnitPriceSpecification chứa đơn vị, giá khớp HTML. Kiểm nội bộ đạt, Schema.org Validator bên ngoài **chưa kiểm**.|
|P1 #9 · Thứ tự Tin và lọc|ĐÃ XONG|data/siteConfig.js:21–43, pages/HomePage.jsx:52–59, sections/LatestNewsSection.jsx:6–17, pages/NewsListPage.jsx:13–25. Liên hệ trước Tin, một bài trên trang chủ, [ba bài không bộ lọc](audit-images/v2/3-390.jpg), tối đa 2 lần mở liên kết.|
|P1 #9 · Nội dung trùng|ĐÃ XONG|data/posts.js:19,89,170, pages/NewsDetailPage.jsx:36–58,104–136,169–175. Ba mục đích riêng gồm mẫu nhắn đặt ký, so hai loại bún và chọn món. Giữ slug, ngày, breadcrumb, ảnh, liên kết liên quan và hành động đặt món.|
|P2 #10 · PNG, dự phòng, OG|ĐÃ XONG|source-assets/menu/ giữ 12 PNG gồm 6 cặp trùng hash. public/images/menu/ còn 23 tệp, tổng 1.319.041 B, có 5 JPEG. [Thử tắt WebP](audit-images/v2/checks.json) trên 8 trang, ảnh dự phòng hiện. [OG nội bộ](audit-images/v2/prerender.json) có tệp.|
|P2 · Khoảng cách và ảnh bìa|ĐÃ XONG|[320](audit-images/v2/3-320.jpg), [768](audit-images/v2/3-768.jpg), [1440](audit-images/v2/3-1440.jpg). Bìa tin cùng tỷ lệ, giá đầu trang đã hiện. Thẻ món thêm ở 1024 còn lệch riêng.|

## 2. Trải nghiệm thực tế theo màn hình

**Trong 5 giây đầu, bản repo có đủ cả năm nhóm thông tin.** Ở [320×640](audit-images/v2/0-320.jpg) và [390×844](audit-images/v2/0-390.jpg), khách thấy bánh cuốn/bánh ướt nóng 30.000đ, giờ, địa chỉ và nút Gọi, Zalo, Chỉ đường, Xem thực đơn. 320 chỉ thấy một phần ảnh. Một chạm mở từng đích liên hệ, chưa tính hộp thoại hệ điều hành. [Vercel 320](audit-images/v2/live-0-320.jpg) thiếu giá và số gọi bị ngắt, [390](audit-images/v2/live-0-390.jpg) mới thấy giá sát đáy ảnh. Cả hai thiếu địa chỉ đường phố và lối Maps trực tiếp ở màn đầu. Đây là nhận định từ ảnh, chưa thử 5 giây với khách thật.

|Mức độ|Phát hiện và cách tái hiện|Khuyến nghị|
|---|---|---|
|P0 · Vercel|[Mở bài](audit-images/v2/live-5-390.jpg) hoặc [URL sai](audit-images/v2/live-8-390.jpg) đều vào trang chủ. Mất điểm đến được chia sẻ.|Kiểm phiên bản phát hành trước khi sửa định tuyến. Xác minh 8 URL, sitemap và 404 qua GET trên preview được duyệt.|
|P1 · Vercel|[768px](audit-images/v2/live-4-768.jpg) rộng nội dung 778px ở cả 9 URL cùng trang. Bốn cỡ còn lại không tràn.|Kiểm lại khi có bản mới. Repo đã đạt.|
|P1 · Đổi món|Ở [320](audit-images/v2/switch-320.jpg), cuộn 382px rồi chạm ảnh thứ tư. Giá bún mọc sườn non đổi thành 40.000đ nhưng cụm giá ở y = −173px, không thấy nút liên hệ. [390](audit-images/v2/switch-390.jpg) giá ở y = 209px. [Số đo](audit-images/v2/additional.json).|Hiện tên và giá sát dải chọn khi thông tin đầu khuất. Dùng cùng dữ liệu, tránh đọc lặp với trình đọc màn hình. Không tự cuộn.|
|P1 · Liên hệ|Ở 390, [vừa tới đầu Liên hệ](audit-images/v2/precontact.jpg) tại y cuộn 3734, chỉ còn Gọi. [Cuộn tới 4478](audit-images/v2/contact.jpg) mới thấy nhóm nút trong ảnh kiểm. HomePage.jsx:23–50 theo dõi toàn khối hero và liên hệ. Trang con dùng mốc 160px, trừ Liên hệ và 404. 768–1359 không có thanh dưới hay Zalo nổi theo styles/sections.css:1076–1113 và styles/components.css:307–309.|Theo dõi chính nhóm nút. Chỉ ẩn thanh khi đã có cách liên hệ tương đương trong vùng nhìn. Kiểm thêm Zalo trong luồng ở tablet.|
|P1 · Bàn phím|[Tab ba lần ở 1440](audit-images/v2/desktop-focus.jpg). Outline 2px rgb(49,91,69) cùng nền, 1:1 theo [computed style](audit-images/v2/additional.json). styles/global.css:137–141, styles/sections.css:10,69–82,97–100.|Dùng viền trắng có khoảng tách trên nền xanh, kiểm từng link bằng Tab và Shift+Tab.|
|P1 · Giảm chuyển động|[Bật reduced motion](audit-images/v2/additional.json) vẫn dịch thẻ −4px, phóng ảnh 1,05 lần. styles/global.css:154–166 chỉ rút thời lượng còn 0,01ms và bỏ cuộn mượt. styles/sections.css:624–661, styles/news.css:199,225, styles/components.css:19.|Bỏ transform khi giảm chuyển động. Thẻ món tĩnh không cần hiệu ứng giống nút.|
|P1 · Tốc độ|Trang chủ, thực đơn và bài đặt ký vượt LCP mục 5.|Đo phần tử LCP từng trang và thời gian đợi ảnh, font trước khi thêm hiệu ứng.|
|P2 · Chữ hẹp|[Menu 320](audit-images/v2/drawer-320.jpg) và [nút cuối thực đơn](audit-images/v2/menu-cta.jpg) tách “360”. [Footer](audit-images/v2/bottom-320.jpg) để mũi tên một dòng riêng. sections/SiteHeader.jsx:158, pages/MenuPage.jsx:141–149.|Tách nhãn khỏi số, giữ trọn nhóm số và gắn mũi tên với từ cuối.|
|P2 · Ảnh và khoảng cách|[Món thêm 1024](audit-images/v2/extras-1024.jpg) ghi chú 7 dòng, trống dưới ảnh, nhãn che khoảng 1/3 ảnh và lặp tên. [Bún chả](audit-images/v2/bun-cha.jpg) nguồn 474px hiển thị 552px, có nguy cơ mềm. styles/sections.css:745–806, data/menu.js:119–125, [đo ảnh](audit-images/v2/manual.json).|Bỏ nhãn lặp, cân lại cột và giới hạn phóng ảnh hoặc dùng bản gốc lớn hơn khi có.|

### Phạm vi kiểm giao diện

- [Repo](audit-images/v2/checks.json) gồm 9 URL × 8 chiều rộng 320, 360, 390, 430, 768, 1024, 1280, 1440px. Không phát hiện tràn ngang, nút/link/summary hiện hữu nhỏ hơn 44×44px. Quét chi tiết 45 mẫu chính không thấy chữ dưới 16px, cắt chữ do khung, ảnh lỗi hoặc kéo méo. axe ở 390 và 1440 không báo lỗi trong nhóm WCAG 2 A/AA và 2.1 AA đã chạy. Không suy ra đạt toàn bộ WCAG.
- [Console repo](audit-images/v2/checks.json) chỉ ghi nhận phản hồi 404 dự kiến ở /missing/ cho 8 cỡ, không thấy ngoại lệ JS hay cảnh báo hydration. [Vercel](audit-images/v2/live.json) không ghi lỗi console trong lượt chụp, bản cũ dựng nội dung bằng JS nên chưa kiểm được hydration của bản mới trên Vercel.
- [Menu](audit-images/v2/drawer-390.jpg) mở được ở các cỡ thu gọn, đã thử màn ngang 640 và 844 cao 320. [Kiểm tay](audit-images/v2/manual.json) và [kiểm tương tác](audit-images/v2/interaction.json) không thấy kẹt focus. Thử tăng font 200% ở 640×450 không tràn. Trong [lúc cuộn](audit-images/v2/extras-320.jpg) nội dung có đi dưới thanh cố định, vẫn cuộn ra được. [Cuối trang](audit-images/v2/bottom-320.jpg) đọc được dòng cuối. Chưa thấy tâm phần tử được focus bị che trong lượt kiểm.
- Ảnh ma trận cục bộ dùng khung bản đồ trống để ổn định ảnh. [Lượt riêng](audit-images/v2/manual.json) tải bản đồ thật HTTP 200, khung rộng 768/768px. Chưa kiểm thao tác trong ứng dụng bản đồ.

## 3. Quyết định thiết kế cho repo

|Phần|Kết luận|Lý do|
|---|---|---|
|Hero|GIỮ|[Desktop](audit-images/v2/0-1440.jpg) cân bằng món và thông tin, mobile ưu tiên giá trước ảnh. Chỉ chỉnh phản hồi khi đổi món ở mục 2.|
|Ảnh món|CHỈNH|[Thư viện](audit-images/v2/gallery-390.jpg) lặp bốn ảnh thực đơn. Giữ ảnh bánh thấy rõ lớp bánh và rau, giảm lặp và xử lý ảnh bún chả nhỏ. Chưa kiểm xuất xứ ảnh, chưa có ảnh mặt tiền được duyệt.|
|Màu|GIỮ|styles/tokens.css:3–28. Tương phản tính theo cặp màu trắng/đỏ 5,94:1, trắng/xanh 7,74:1, chữ đậm/nền kem 13,68:1. Sửa riêng viền focus.|
|Chữ|CHỈNH|Giữ Be Vietnam Pro, sửa số điện thoại xuống dòng theo ảnh 320 ở mục 2.|
|Thẻ món|CHỈNH|[Giá nhanh](audit-images/v2/1-390.jpg) dễ so. components/MenuDishCard.jsx:28–40 là article tĩnh, bỏ tín hiệu bấm giả, cân thẻ phụ 1024.|
|Gọi, Zalo, Chỉ đường|CHỈNH|Giữ ba đích một chạm ở [liên hệ](audit-images/v2/4-320.jpg) và [thanh dưới](audit-images/v2/0-390-menu.jpg), sửa khoảng mất nút.|
|Tin tức|GIỮ|[Danh sách](audit-images/v2/3-390.jpg) sau Liên hệ, ba bài có bìa, ngày và tiêu đề, chưa cần lọc. [Breadcrumb 320](audit-images/v2/5-320.jpg) dài nhưng đọc được. [Bài so bún](audit-images/v2/6-390.jpg) có lối về món.|
|Footer|CHỈNH|[768](audit-images/v2/end-768.jpg) đủ khoảng cuối. Sửa mũi tên lẻ dòng ở 320.|

Không có phần nào cần làm lại toàn bộ.

## 4. Chấm lại trên cùng thang 0–5

So với bảng mục 2 của [Prompt 1](ui_ux_seo_audit.md), cùng đối tượng là mã cục bộ. Điểm đánh giá của người kiểm, không dùng Vercel cũ làm bản sau.

|Tiêu chí|Trước|Repo hiện tại|Căn cứ|
|---|---:|---:|---|
|A · Phù hợp quán|4|5|Đủ món, giá, giờ, địa chỉ và liên hệ ở 320. Bốn giá dễ so. Mục 2–3.|
|B · UX mobile|3|4|Một chạm liên hệ, vùng chạm đạt trong mẫu. Còn mất giá và thanh liên hệ khi cuộn.|
|C · Giao diện|3|4|Font, màu và lưới tiến bộ. Còn viền focus, thẻ phụ và ngắt số.|
|D · SEO kỹ thuật|4|4|Schema đơn vị đã chỉnh, HTML và sitemap đạt nội bộ. Chưa kiểm HTTP bản mới và validator ngoài.|
|E · SEO địa phương|4|5|Tên, địa chỉ, số, lịch tuần, đích Maps do chủ xác nhận và hiển thị thống nhất. Điểm cho nội dung trên site, chưa kiểm hồ sơ Google độc lập.|
|F · Hiệu năng|3 tạm|3|CLS thấp, 3/6 mẫu trượt LCP, INP thực địa chưa kiểm.|
|**Tổng**|**21/30**|**25/30**|Không suy ra tăng chuyển đổi thực tế.|

## 5. Mốc hiệu năng mobile

[21 lượt đo](audit-images/v2/lighthouse.json) Lighthouse 12.4.0, Chrome headless, mô phỏng mobile, trung vị từng chỉ số của 3 lượt tải lạnh mỗi URL. Repo phục vụ dist trên localhost với gzip và header theo cấu hình dự án. Cột cũ lấy từ [lần đo sau cập nhật Prompt 1](ui_ux_seo_audit.md). Cùng mã JS repo ở hai lần đo, có lượt kiểm khác chạy đồng thời nên chênh lệch nhỏ có thể là nhiễu. Không so trực tiếp tốc độ mạng localhost và Vercel.

|Trang|Điểm cũ / LCP giây|Điểm mới|LCP giây|CLS|TBT ms|LCP ≤ 2,5|
|---|---:|---:|---:|---:|---:|---|
|Trang chủ|92 / 2,94|96|2,655|0,00020|14|Trượt|
|Thực đơn|94 / 2,72|96|2,760|0,00121|23,5|Trượt|
|Bánh cuốn ký|99 / 1,73|96|2,333|0,00106|9,5|Đạt|
|Tin tức|93 / 2,84|99|1,886|0,00051|0|Đạt|
|Bài hướng dẫn đặt ký|95 / 2,63|95|2,687|0,00018|13,5|Trượt|
|Liên hệ|97 / 2,12|100|1,361|0,00007|0|Đạt|
|Vercel cũ, trang chủ|—|97|2,470|0|25|Đạt|

- **CLS** đạt ≤0,1 trên các mẫu. Điểm giảm mạnh nhất 3 điểm ở trang ký, trong giới hạn 5. Chưa đo Lighthouse hai bài còn lại, 404 hay từng URL con Vercel vì bản đang chạy trả cùng trang chủ.
- **INP mô phỏng** bằng web-vitals 4.2.4 trong môi trường kiểm riêng, 390×844, không giảm CPU, mở/đóng menu và chạm bốn ảnh, 6 tương tác mỗi phiên. [Repo](audit-images/v2/interaction.json) 64, 48, 64 ms, trung vị **64 ms**. [Vercel](audit-images/v2/additional.json) 64, 48, 48 ms, trung vị **48 ms** sau khi thử lại lượt chờ tải hết bị timeout với mốc DOMContentLoaded. Đều dưới 200 ms trong mẫu. **INP p75 của khách thật và INP trang con chưa kiểm**. TBT không thay thế INP.
- **JS chính** repo 283.845 B, gzip 82,41 kB theo Vite. Vercel 393.926 B, truyền khoảng 127.890 B. CSS repo 41,54 kB, gzip 7,43 kB. Khung Google Maps hiện có ở components/GoogleMapEmbed.jsx:9–16 vẫn tải JS riêng trên Liên hệ, khoảng 466.692 B truyền thêm trong mẫu Lighthouse dù đã thử chặn. Không tính lượng này vào bundle chính. Không thêm tài nguyên ngoài. Nếu yêu cầu loại mọi tải ngoài bao gồm cả iframe, phương án chờ duyệt là chỉ giữ link Maps.

## 6. Hiệu ứng đề xuất

Ước lượng tăng gzip nếu triển khai, không phải số đo bản thử. Chưa thêm byte nào.

|Hiệu ứng và vị trí|Lợi ích|Hiện trạng và cách làm|kB tăng|Rủi ro|Ưu tiên|
|---|---|---|---:|---|---|
|Hơi nước trên bánh ở hero|Gợi món nóng|Chưa có. Hoãn. Nếu thử sau này, dùng nét SVG nội bộ và CSS trên lớp riêng chỉ ở ảnh bánh.|0 hiện tại, thử 0,5–1|Che ảnh thật, động liên tục gây phân tâm|P2 hoãn|
|Trượt khi cuộn ở các khối|Gợi thứ tự đọc, lợi ích thấp|Không thêm. Giữ nội dung prerender hiện ngay, không dùng opacity 0 chờ JS.|0|Ẩn thông tin, khó chịu khi cuộn|P2 bỏ|
|Phản hồi chạm thẻ món|Biết nút đã nhận chạm|Đã có hover nâng thẻ và :active trên nút. Bỏ nâng thẻ tĩnh, chỉ đổi màu/viền trên điều khiển thật.|0–0,2|Thẻ tĩnh dễ bị hiểu nhầm là link|P1|
|Chuyển món ở hero|Nhận ra món và giá mới|Giữ button aria-pressed, hiện giá ngay cạnh ảnh khi cần. Sau khi đạt LCP mới cân nhắc mờ chuyển 120–160ms sau khi ảnh mới giải mã, giữ kích thước cố định.|0,3–0,9|Chạm nhanh có thể lệch ảnh và giá, tải thêm ảnh|P1 giá, P2 chuyển ảnh|
|Thanh Gọi – Zalo – Chỉ đường dưới 768px|Liên hệ một chạm suốt khi xem món|Đã có sections/ContactDock.jsx:4–14. Sửa vùng quan sát nút thật, giữ safe area và khoảng cuối, không tạo thanh thứ hai.|0–0,5|Nhấp nháy ở ranh giới, che focus|P1|

**Không dùng Three.js.** Không có nhu cầu xoay vật thể hoặc tương tác không gian. CSS/SVG đủ cho lớp hơi và phản hồi nút, ít phức tạp hơn việc tải thêm trình dựng hình và quản lý canvas trên điện thoại. Không đề xuất bản thử 3D, không giả lập món.

**Điều kiện duyệt sau mỗi thay đổi** — giữ CSP, chỉ dùng tài nguyên cục bộ cho UI, không âm thanh tự phát, không chiếm cuộn, ảnh và chữ chính có sẵn trong HTML. Khi prefers-reduced-motion bật, bỏ cả dịch, phóng và chuyển mờ. Kiểm lại lint, build, ảnh trước/sau 8 cỡ và bàn phím. Đo lại cùng kịch bản, LCP ≤2,5s, CLS ≤0,1, INP ≤200ms, không giảm quá 5 điểm Lighthouse từng trang so với mốc mới. Ghi riêng dữ liệu thực địa khi có.

## 7. Ảnh đối chiếu

R là repo, V là [Vercel](https://banh-cuon-nong-ngoc-dung.vercel.app/). Mỗi ô có hai ảnh đầu trang. Liên kết “dài” mở toàn trang repo ở 1440. [Thư mục 170 ảnh và dữ liệu đo](audit-images/v2/) còn có ảnh dài 320 và trạng thái tương tác.

|URL|320×640|390×844|768×1024|1024×768|1440×900|
|---|---|---|---|---|---|
|/ [dài](audit-images/v2/full-0-1440.jpg)|[R](audit-images/v2/0-320.jpg) · [V](audit-images/v2/live-0-320.jpg)|[R](audit-images/v2/0-390.jpg) · [V](audit-images/v2/live-0-390.jpg)|[R](audit-images/v2/0-768.jpg) · [V](audit-images/v2/live-0-768.jpg)|[R](audit-images/v2/0-1024.jpg) · [V](audit-images/v2/live-0-1024.jpg)|[R](audit-images/v2/0-1440.jpg) · [V](audit-images/v2/live-0-1440.jpg)|
|/thuc-don/ [dài](audit-images/v2/full-1-1440.jpg)|[R](audit-images/v2/1-320.jpg) · [V](audit-images/v2/live-1-320.jpg)|[R](audit-images/v2/1-390.jpg) · [V](audit-images/v2/live-1-390.jpg)|[R](audit-images/v2/1-768.jpg) · [V](audit-images/v2/live-1-768.jpg)|[R](audit-images/v2/1-1024.jpg) · [V](audit-images/v2/live-1-1024.jpg)|[R](audit-images/v2/1-1440.jpg) · [V](audit-images/v2/live-1-1440.jpg)|
|/banh-cuon-ky/ [dài](audit-images/v2/full-2-1440.jpg)|[R](audit-images/v2/2-320.jpg) · [V](audit-images/v2/live-2-320.jpg)|[R](audit-images/v2/2-390.jpg) · [V](audit-images/v2/live-2-390.jpg)|[R](audit-images/v2/2-768.jpg) · [V](audit-images/v2/live-2-768.jpg)|[R](audit-images/v2/2-1024.jpg) · [V](audit-images/v2/live-2-1024.jpg)|[R](audit-images/v2/2-1440.jpg) · [V](audit-images/v2/live-2-1440.jpg)|
|/tin-tuc/ [dài](audit-images/v2/full-3-1440.jpg)|[R](audit-images/v2/3-320.jpg) · [V](audit-images/v2/live-3-320.jpg)|[R](audit-images/v2/3-390.jpg) · [V](audit-images/v2/live-3-390.jpg)|[R](audit-images/v2/3-768.jpg) · [V](audit-images/v2/live-3-768.jpg)|[R](audit-images/v2/3-1024.jpg) · [V](audit-images/v2/live-3-1024.jpg)|[R](audit-images/v2/3-1440.jpg) · [V](audit-images/v2/live-3-1440.jpg)|
|/lien-he/ [dài](audit-images/v2/full-4-1440.jpg)|[R](audit-images/v2/4-320.jpg) · [V](audit-images/v2/live-4-320.jpg)|[R](audit-images/v2/4-390.jpg) · [V](audit-images/v2/live-4-390.jpg)|[R](audit-images/v2/4-768.jpg) · [V](audit-images/v2/live-4-768.jpg)|[R](audit-images/v2/4-1024.jpg) · [V](audit-images/v2/live-4-1024.jpg)|[R](audit-images/v2/4-1440.jpg) · [V](audit-images/v2/live-4-1440.jpg)|
|/tin-tuc/huong-dan-dat-banh-cuon-ky-long-phuoc/ [dài](audit-images/v2/full-5-1440.jpg)|[R](audit-images/v2/5-320.jpg) · [V](audit-images/v2/live-5-320.jpg)|[R](audit-images/v2/5-390.jpg) · [V](audit-images/v2/live-5-390.jpg)|[R](audit-images/v2/5-768.jpg) · [V](audit-images/v2/live-5-768.jpg)|[R](audit-images/v2/5-1024.jpg) · [V](audit-images/v2/live-5-1024.jpg)|[R](audit-images/v2/5-1440.jpg) · [V](audit-images/v2/live-5-1440.jpg)|
|/tin-tuc/so-sanh-bun-moc-cu-cai-va-suon-non/ [dài](audit-images/v2/full-6-1440.jpg)|[R](audit-images/v2/6-320.jpg) · [V](audit-images/v2/live-6-320.jpg)|[R](audit-images/v2/6-390.jpg) · [V](audit-images/v2/live-6-390.jpg)|[R](audit-images/v2/6-768.jpg) · [V](audit-images/v2/live-6-768.jpg)|[R](audit-images/v2/6-1024.jpg) · [V](audit-images/v2/live-6-1024.jpg)|[R](audit-images/v2/6-1440.jpg) · [V](audit-images/v2/live-6-1440.jpg)|
|/tin-tuc/thuc-don-4-mon-nong-ngoc-dung/ [dài](audit-images/v2/full-7-1440.jpg)|[R](audit-images/v2/7-320.jpg) · [V](audit-images/v2/live-7-320.jpg)|[R](audit-images/v2/7-390.jpg) · [V](audit-images/v2/live-7-390.jpg)|[R](audit-images/v2/7-768.jpg) · [V](audit-images/v2/live-7-768.jpg)|[R](audit-images/v2/7-1024.jpg) · [V](audit-images/v2/live-7-1024.jpg)|[R](audit-images/v2/7-1440.jpg) · [V](audit-images/v2/live-7-1440.jpg)|
|/missing/ [dài](audit-images/v2/full-8-1440.jpg)|[R](audit-images/v2/8-320.jpg) · [V](audit-images/v2/live-8-320.jpg)|[R](audit-images/v2/8-390.jpg) · [V](audit-images/v2/live-8-390.jpg)|[R](audit-images/v2/8-768.jpg) · [V](audit-images/v2/live-8-768.jpg)|[R](audit-images/v2/8-1024.jpg) · [V](audit-images/v2/live-8-1024.jpg)|[R](audit-images/v2/8-1440.jpg) · [V](audit-images/v2/live-8-1440.jpg)|

## 8. Ba việc nên làm trước sau khi duyệt

1. **P0 · Xác minh bản phát hành.** Chuẩn bị preview đủ tệp từ repo khi được phép. Kiểm đúng nội dung cho 8 URL, sitemap XML, 404 thật và các đích liên hệ trên điện thoại trước khi phát hành.
2. **P1 · Giữ giá và liên hệ trong tầm nhìn.** Làm lần lượt chú thích giá khi đổi món, điều kiện hiện thanh dưới, viền focus và chế độ giảm chuyển động. Tái hiện đúng các tình huống ở mục 2 trước và sau từng việc.
3. **P1 · Đưa ba trang trượt LCP về ≤2,5s.** Xác định phần tử LCP và thời gian tải, giải mã, hiển thị. Chỉ chỉnh ảnh, ưu tiên tải hoặc font khi có bằng chứng. Đo lại trước khi cân nhắc hiệu ứng.

Đang chờ duyệt. Không cần xác nhận lại giá chả, lịch tuần, nhận đặt sớm hoặc đích liên hệ đã cung cấp.
