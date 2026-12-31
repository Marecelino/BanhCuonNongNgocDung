# Mốc ngày 0 · 31/12/2026

[Tổng quan](seo_audit_v3.md) · [Kế hoạch 90 ngày](seo_90_day_plan.md) · [Triển khai](seo_implementation_plan.md)

**Quyết định** · Giữ canonical, robots và sitemap hiện tại. Không gửi lại sitemap. Kiểm lại ba URL trong GSC bằng liên kết nguyên văn từ XML. Chưa cần sửa website từ dữ liệu này. Hai việc Maps vẫn theo [kế hoạch địa phương](local_seo_strategy.md).

## Nguồn và thời điểm

- **Theo báo cáo Skydive do chủ quán gửi**, 06:09–06:11 giờ Việt Nam. Tài sản URL-prefix đúng, đã xác minh chủ sở hữu. Sitemaps từ 0 lên 1, gửi và đọc thành công ngày 31/12, phát hiện 18 URL. Không phát hiện vấn đề bảo mật hoặc thao tác thủ công. CrUX mobile cập nhật 29/12 chưa đủ dữ liệu. Không truy cập trực tiếp tài khoản trong lần đối chiếu này.
- Báo cáo Trang ngày 28/12 cho tất cả URL Google biết ghi 1 đã index, 0 chưa index, chỉ có trang chủ với lần crawl 22/12. Inspection trang chủ trước khi gửi sitemap ghi Googlebot smartphone lúc 14:17:29 ngày 28/12, fetch thành công, cho phép crawl và index, không thấy canonical khai báo nhưng Google chọn đúng URL gốc. Giữ riêng hai mốc. [Inspection bản lưu khác kiểm tra trực tiếp](https://support.google.com/webmasters/answer/9012289?hl=en).
- **Đã kiểm trực tiếp** · 06:12 giờ Việt Nam. GET công khai [sitemap.xml](https://banh-cuon-nong-ngoc-dung.vercel.app/sitemap.xml) trả 200, 18 loc duy nhất. [robots.txt](https://banh-cuon-nong-ngoc-dung.vercel.app/robots.txt) cho phép / và khai báo sitemap. Phân tích HTML trước JS. Mỗi trang có đúng một canonical tuyệt đối bằng URL yêu cầu, meta robots index, follow, không có X-Robots-Tag hay Link HTTP. Trang chủ khai báo https://banh-cuon-nong-ngoc-dung.vercel.app/ trong HTML. Không xác định được nguyên nhân khác biệt với bản lưu. Phép GET không thay thế kiểm tra trực tiếp bằng Googlebot.

## Đối chiếu theo URL

U là Google chưa biết URL, D là đã phát hiện nhưng chưa lập chỉ mục. Với U/D, lần crawl, fetch, quyền crawl/index và canonical đều không áp dụng trong bản lưu. D có sitemap giới thiệu, U chưa thấy. Trừ hai dòng ghi trước gửi, các dòng còn lại được báo sau gửi.

|URL sitemap|HTTP · canonical hiện tại|Inspection do Skydive báo|
|---|---|---|
|[U01](https://banh-cuon-nong-ngoc-dung.vercel.app/) /|200 · tự trỏ|Index trước gửi|
|[U02](https://banh-cuon-nong-ngoc-dung.vercel.app/thuc-don/) /thuc-don/|200 · tự trỏ|U|
|[U03](https://banh-cuon-nong-ngoc-dung.vercel.app/banh-cuon-ky/) /banh-cuon-ky/|200 · tự trỏ|U trước gửi|
|[U04](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/) /tin-tuc/|200 · tự trỏ|U|
|[U05](https://banh-cuon-nong-ngoc-dung.vercel.app/lien-he/) /lien-he/|200 · tự trỏ|D|
|[U06](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/an-sang-long-phuoc-tu-5-gio/) /tin-tuc/an-sang-long-phuoc-tu-5-gio/|200 · tự trỏ|U|
|[U07](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/bun-moc-thu-duc-cha-cu-cai-trang/) /tin-tuc/bun-moc-thu-duc-cha-cu-cai-trang/|200 · tự trỏ|D|
|[U08](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/banh-cuon-thu-duc-mot-phan-co-gi/) /tin-tuc/banh-cuon-thu-duc-mot-phan-co-gi/|200 · tự trỏ|D|
|[U09](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/bun-cha-ha-noi-long-phuoc/) /tin-tuc/bun-cha-ha-noi-long-phuoc/|200 · tự trỏ|U ?|
|[U10](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/an-sang-thu-duc-hai-nguoi/) /tin-tuc/an-sang-thu-duc-hai-nguoi/|200 · tự trỏ|D|
|[U11](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/bun-moc-suon-non-q9-ngoc-dung/) /tin-tuc/bun-moc-suon-non-q9-ngoc-dung/|200 · tự trỏ|U|
|[U12](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/banh-cuon-gan-day-chi-duong-ngoc-dung/) /tin-tuc/banh-cuon-gan-day-chi-duong-ngoc-dung/|200 · tự trỏ|D|
|[U13](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/banh-uot-theo-ky-long-phuoc/) /tin-tuc/banh-uot-theo-ky-long-phuoc/|200 · tự trỏ|D ?|
|[U14](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/banh-cuon-mang-ve-la-xuan-oai/) /tin-tuc/banh-cuon-mang-ve-la-xuan-oai/|200 · tự trỏ|D|
|[U15](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/cha-an-kem-banh-cuon-mieng-hay-cay/) /tin-tuc/cha-an-kem-banh-cuon-mieng-hay-cay/|200 · tự trỏ|D|
|[U16](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/huong-dan-dat-banh-cuon-ky-long-phuoc/) /tin-tuc/huong-dan-dat-banh-cuon-ky-long-phuoc/|200 · tự trỏ|U ?|
|[U17](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/thuc-don-4-mon-nong-ngoc-dung/) /tin-tuc/thuc-don-4-mon-nong-ngoc-dung/|200 · tự trỏ|U|
|[U18](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/so-sanh-bun-moc-cu-cai-va-suon-non/) /tin-tuc/so-sanh-bun-moc-cu-cai-va-suon-non/|200 · tự trỏ|D|

**Dấu ?** · U09, U13, U16 ghi đuôi `long-phước/` trong báo cáo. GET ba biến thể có dấu đều trả 404. XML dùng `long-phuoc/`. Có thể chỉ sai khi chép lại. Không gán U/D cho ba URL đúng đến khi xác nhận đường dẫn Inspection. Trong 15 dòng khớp có 1 đã index, 6 U và 8 D. Đây là các lần quan sát khác thời điểm, chưa phải tỷ lệ index sau gửi.

## Hiệu suất Web

Kỳ gần 01–28/12/2026 so với kỳ danh nghĩa 03–30/11, chỉ có 15–30/11 theo Skydive. Không điền 0 cho ngày thiếu. Không cộng nhóm hoặc suy tăng trưởng từ 28 ngày so với 16 ngày.

|Phạm vi|Nhấp gần / trước|Hiển thị|CTR|Vị trí trung bình|Nguồn|
|---|---|---|---|---|---|
|Toàn bộ|0 / 0|15 / 6|0% / 0%|3,7 / 5,2|Skydive|
|Việt Nam|0 / 0|13 / 6|0% / 0%|4,2 / 5,2|Skydive|
|Việt Nam di động|0 / 0|12 / 5|0% / 0%|4,08 / 5,8|CSV Quốc gia và Thiết bị|

**Đã đọc cả sáu CSV trong ZIP Performance-on-Search-2026-12-31** tại Downloads, không sao chép dữ liệu gốc vào repo. Bộ lọc xác nhận Web, Việt Nam, di động, 28 ngày vừa qua. Không có bảng ngày để xác nhận độc lập ngày đầu và cuối. Hình thức xuất hiện chỉ có hàng tiêu đề. Trang chỉ có / và Cụm từ tìm kiếm chỉ có “ngọc dung”, mỗi bảng 1 hiển thị kỳ gần, 0 nhấp, vị trí 3. Hai dòng thuộc hai chiều khác nhau, không suy ra chúng là cùng một lượt. Chênh lệch 12 với 1 có ngay trong bản xuất. Dùng 12 làm mốc tổng di động, không phân bổ 11 còn lại.

Theo [Google về chênh lệch dữ liệu](https://support.google.com/webmasters/answer/17010575?hl=en), truy vấn hiếm có thể bị ẩn. [Cách tổng hợp](https://support.google.com/webmasters/answer/7576553?hl=en) cũng khác giữa tài sản và trang. Chưa đủ bằng chứng giải thích cụ thể chênh lệch bảng Trang. Với Việt Nam mọi thiết bị, 13 so với 1 mới có báo cáo, chưa có ZIP. Toàn bộ quốc gia ghi / có 15 hiển thị và hai truy vấn “ảnh bánh cuốn”, “ngọc dung” mỗi cụm 1 theo Skydive. Chưa dùng mẫu này để đổi tiêu đề, gộp bài hoặc suy lượng khách.

## Prompt kiểm lại cho Skydive · chỉ đọc

> Mở đúng tài sản URL-prefix https://banh-cuon-nong-ngoc-dung.vercel.app/ trong Search Console. Chỉ đọc, không gửi sitemap hay yêu cầu lập chỉ mục, không sửa quyền hay website. Mở sitemap.xml trên host này, sao chép trực tiếp từng loc dưới đây vào Kiểm tra URL. Không dịch hoặc thêm dấu. Trả nguyên văn URL hiển thị ở đầu kết quả, trạng thái bản lưu, lần crawl, sitemap giới thiệu và hai canonical. Nếu hiển thị khác URL nhập, ghi riêng cả hai.
>
> - https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/bun-cha-ha-noi-long-phuoc/
> - https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/banh-uot-theo-ky-long-phuoc/
> - https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/huong-dan-dat-banh-cuon-ky-long-phuoc/
> - https://banh-cuon-nong-ngoc-dung.vercel.app/
> - https://banh-cuon-nong-ngoc-dung.vercel.app/thuc-don/
> - https://banh-cuon-nong-ngoc-dung.vercel.app/banh-cuon-ky/
> - https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/
> - https://banh-cuon-nong-ngoc-dung.vercel.app/lien-he/
>
> Với trang chủ xem HTML bản đã thu thập nếu có, sau đó kiểm tra trực tiếp và tìm thẻ canonical trong HTML đã kiểm. Ghi hai kết quả riêng. Không suy ra canonical Google chọn từ phép thử trực tiếp. Trong Hiệu suất Web, dùng đúng 01–28/12/2026, không bật so sánh, lọc Việt Nam và di động, bỏ mọi bộ lọc trang và truy vấn. Ghi tổng biểu đồ, tổng theo ngày, bảng Trang và Truy vấn riêng. Xuất ZIP riêng tư nếu được, ghi thời điểm cập nhật và bộ lọc, khôi phục giao diện ban đầu. Không chia sẻ công khai. Nếu cần đăng nhập, để chủ tài khoản thao tác.

**Mốc tiếp theo** · Ngày 14 là 14/01/2027, ngày 30 là 30/01, ngày 60 là 01/03, ngày 90 là 31/03. So cùng cửa sổ đủ ngày, ghi rõ ngày cập nhật thực tế và kiểm lại đủ 18 URL khi GSC đã cập nhật.
