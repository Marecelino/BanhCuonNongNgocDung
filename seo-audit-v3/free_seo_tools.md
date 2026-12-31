# Bảy công cụ trong ngân sách 0 đồng

30/12/2026 · Giờ Việt Nam · [Tổng quan và mã URL](seo_audit_v3.md) · [Lịch 90 ngày](seo_90_day_plan.md) · [Phiếu công việc](seo_implementation_plan.md)

**ĐÃ XÁC MINH** · Kiểm tài liệu và chức năng repo, không đăng ký dịch vụ. **CHƯA XÁC MINH** · Quyền và hạn mức còn lại của từng tài khoản. Chi phí dưới đây tính cho cách dùng đề xuất, chưa tính công người làm, máy và mạng. Không dùng API trả phí.

|Ưu tiên · công cụ|Chức năng và cách dùng|Miễn phí, giới hạn, quyền|Lập trình, CSP và tốc độ|
|---|---|---|---|
|P1 · [validate:seo của dự án](../scripts/validate-seo.mjs)|Sau duyệt chạy npm run build có kiểm SEO, hoặc npm run validate:seo với dist mới. Xem [scripts](../package.json) dòng 7–15.|Miễn phí nội bộ, cần repo, Node và bản build. Kiểm file, giá, link, canonical. Không chứng minh HTTP Vercel hay index.|Đã có, giữ. Ngoài trang, không thêm JS, không đổi CSP.|
|P1 · [Search Console](https://support.google.com/webmasters/answer/9128668?hl=en)|Xem [hiệu suất](https://support.google.com/webmasters/answer/7576553?hl=en) theo truy vấn và URL, [kiểm URL](https://support.google.com/webmasters/answer/9012289?hl=en) và xem sitemap. Ưu tiên U01–05.|Miễn phí, cần quyền property của đúng host. Có truy vấn ẩn và giới hạn kiểm URL, không dùng số hiển thị thay lượng tìm toàn thị trường.|Dùng ngoài web với quyền sẵn có. Nếu phải xác minh mới, duyệt riêng. Không cần gắn tracker.|
|P0 · [Google Business Profile](https://business.google.com/en-all/business-profile/)|Đọc hồ sơ, đối chiếu ghim, xuất [hiệu suất](https://support.google.com/business/answer/9918094?hl=en) theo kỳ.|Miễn phí cho doanh nghiệp đủ điều kiện. Cần quản lý hồ sơ đã xác minh để lấy dữ liệu riêng. Trường menu tùy hồ sơ, tương tác không chứng minh đơn.|Ngoài trang, không lập trình, không thêm tải hay đổi CSP.|
|P2 · [Bing Webmaster Tools](https://blogs.bing.com/webmaster/2019/8/Bing-Webmaster-Tools-simplifies-site-verification-using-Domain-Connect/)|Kiểm crawl, index và [trang được dẫn](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview).|Miễn phí, cần xác minh hoặc được phân quyền. Tùy độ phủ dữ liệu, báo cáo AI gộp nhiều bề mặt.|Ngoài trang, dùng quyền có sẵn. Không nhúng mã, không ảnh hưởng CSP hoặc tải trang.|
|P1 · [PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about)|Nhập sáu URL mẫu, chọn mobile, ghi riêng URL và origin, lưu kỳ CrUX.|Giao diện miễn phí với URL công khai, cần đủ mẫu thực địa 28 ngày. Không có dữ liệu thì ghi thiếu, không suy từ lab.|Ngoài trang, không lập trình, không thay CSP. Mỗi lần thử tạo lượt tải kiểm tra.|
|P1 · [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview)|Chạy mobile 3 lần cùng phiên bản, lấy trung vị và xem phần tử LCP. [Ngưỡng thực địa](https://web.dev/articles/vitals).|Mã nguồn mở miễn phí, cần máy chạy trình duyệt. Kết quả phụ thuộc môi trường, không cung cấp INP p75 thực của khách.|Chạy ngoài trang. Không đổi CSP, không thêm tải thường trực.|
|P2 · [Google Analytics 4](https://marketingplatform.google.com/about/analytics/) tiêu chuẩn, chỉ cân nhắc|Nếu có quyền, kiểm báo cáo sự kiện đã tồn tại. Chỉ xét triển khai khi duyệt riêng [đặc tả đo](seo_90_day_plan.md).|Bản tiêu chuẩn miễn phí có [giới hạn thu thập](https://support.google.com/analytics/answer/9267744?hl=en), gồm 25 tham số mỗi sự kiện. Cần quyền quản trị phù hợp để cấu hình.|Thu thập mới cần lập trình, script và request ngoài, có thể tăng JS và ảnh hưởng tương tác. **Không nhúng trong phạm vi hiện tại**.|

## Cách dùng ít công nhất · ĐỀ XUẤT

Chủ quán bắt đầu bằng GBP và GSC. Nhóm web dùng bộ kiểm có sẵn và Lighthouse sau mỗi đợt được duyệt, PSI cho dữ liệu thực địa. Mỗi tháng xem Bing nếu có quyền. Thiếu quyền thì xin xuất báo cáo tổng hợp, không xin mật khẩu.

[Chính sách hiện tại](../vercel.json) dòng 22–25 giới hạn script theo self và inline, kết nối theo self, ảnh theo self và data. Đối chiếu [hướng dẫn CSP của Google](https://developers.google.com/tag-platform/security/guides/csp), không giả định thẻ GA4 ngoài miền chạy được. Không nới CSP, thêm proxy hay chèn tag. Ưu tiên nhật ký tổng hợp tại quán và kiểm sự kiện thử cục bộ. Nếu cần đo web thật, phải giải quyết riêng quyền riêng tư, [cấm gửi thông tin nhận dạng](https://support.google.com/analytics/answer/6366371?hl=en), ngân sách tải và kiến trúc được duyệt. Khi chưa có bộ thu, bốn số liệu web là **chưa đo**.

Không cần thêm tiện ích cho sitemap, thẻ meta hay JSON-LD. Xem [đánh giá AI](ai_search_strategy.md) trước khi cân nhắc thông báo URL.
