# Prompt cho Skydive · Kiểm tra và thiết lập Google Search Console

Hãy thực hiện trực tiếp một lần trên trình duyệt của bạn cho Bánh Cuốn Nóng Ngọc Dung. Mục tiêu là kiểm tra cấu hình, gửi đúng sitemap nếu thiếu và lấy mốc SEO ngày 0. Đừng chỉ trả lời bằng hướng dẫn.

## Phạm vi được phép

- Chỉ làm trên tài sản URL-prefix chính xác https://banh-cuon-nong-ngoc-dung.vercel.app/ trong Google Search Console. Bắt đầu tại [Hiệu suất theo quốc gia](https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Fbanh-cuon-nong-ngoc-dung.vercel.app%2F&breakdown=country).
- Được đọc dữ liệu, đặt bộ lọc báo cáo tạm thời và xuất báo cáo tổng hợp riêng tư trong phiên này. Thay đổi duy nhất được phép là gửi sitemap chính xác một lần nếu đáp ứng toàn bộ điều kiện ở bước 2.
- Không sửa website, DNS, Vercel, CSP, Google Business Profile, Analytics, quyền người dùng, liên kết tài khoản hay cài đặt AI. Không tạo tài sản mới, xóa sitemap, yêu cầu lập chỉ mục, yêu cầu xóa URL hoặc xác nhận đã sửa lỗi. Không tạo tác vụ định kỳ, dùng dịch vụ trả phí, đăng hoặc chia sẻ dữ liệu ra ngoài.
- Nếu Google yêu cầu đăng nhập, xác thực hai bước hoặc CAPTCHA, dừng phần tài khoản và để tôi tự thao tác trong trình duyệt. Không xin mật khẩu, mã xác thực hay cookie trong chat. Nếu không thể tiếp quản, báo trở ngại. Tiếp tục kiểm tra công khai độc lập khi có thể.

## 1. Xác nhận đúng tài sản

Kiểm tra bộ chọn tài sản, giao thức HTTPS, hostname và đường dẫn gốc. Trong Cài đặt, đọc trạng thái xác minh và quyền hiện có nếu giao diện cho phép. Không ghi tên hay email tài khoản. Nếu thiếu quyền, chỉ thực hiện các bước đọc có thể làm. Nếu sai tài sản và không có tài sản đúng trong danh sách, dừng thao tác tài khoản và báo rõ.

## 2. Kiểm tra và gửi sitemap có điều kiện

1. Mở https://banh-cuon-nong-ngoc-dung.vercel.app/robots.txt và https://banh-cuon-nong-ngoc-dung.vercel.app/sitemap.xml công khai. Kiểm khai báo Sitemap, phản hồi HTTP nếu quan sát được, XML hợp lệ, danh sách loc duy nhất cùng host HTTPS, không có 404, URL nháp hay miền khác. Mốc dự kiến gồm 5 trang chính và 13 bài. Không tự dựng URL bài. Nếu số lượng khác 18, ghi danh sách chênh lệch có thể xác định và chỉ đọc cho đến khi tôi xác nhận.
2. Vào Lập chỉ mục → Sơ đồ trang web (Sitemaps). Kiểm toàn bộ danh sách, kể cả phân trang. Ghi URL, ngày gửi, lần đọc cuối, trạng thái, số trang phát hiện và lỗi nếu có. Lưu trạng thái trước mọi thay đổi.
3. Nếu sitemap đã có, kể cả đang xử lý hoặc lỗi, không gửi lại. Mở chi tiết lỗi và ghi nguyên nhân Google báo. Nếu không chắc danh sách đầy đủ hoặc sitemap đã nằm trong sitemap index, chỉ báo cáo.
4. Chỉ khi đúng tài sản đã xác minh, có quyền chủ sở hữu, kiểm tra công khai đạt, danh sách đầy đủ và sitemap chưa có, hãy gửi đúng https://banh-cuon-nong-ngoc-dung.vercel.app/sitemap.xml một lần. Nếu ô nhập đã có tiền tố tên miền, chỉ gõ sitemap.xml. Kiểm tra URL hoàn chỉnh ngay trước khi nhấn Gửi. Không lặp nếu hết thời gian chờ. Mở lại danh sách và ghi trạng thái thực tế. Phân biệt đã gửi, đã đọc thành công và đã lập chỉ mục.

## 3. Kiểm tra lập chỉ mục

- Mở báo cáo Trang (Pages), ghi số trang đã lập chỉ mục, chưa lập chỉ mục, thời điểm cập nhật và từng nhóm lý do. Tách toàn bộ trang Google biết khỏi trang trong sitemap.
- Dùng Kiểm tra URL (URL Inspection) cho từng URL chính thức trong XML, ưu tiên /, /thuc-don/, /banh-cuon-ky/, /lien-he/, /tin-tuc/ rồi các bài còn lại. Đọc bản Google đã lưu trước. Ghi từng URL, trạng thái index, lý do, lần crawl cuối, cho phép crawl/index, canonical khai báo và canonical Google chọn. Trường không hiển thị ghi “chưa kiểm”.
- Chỉ kiểm tra trực tiếp (Test live URL) nếu trang chính báo lỗi cần phân biệt với tình trạng hiện tại. Ghi riêng kết quả, không coi live test thành công là đã index. Nếu gặp giới hạn, lưu danh sách còn lại rồi dừng bước này.
- Xem Thao tác thủ công, Vấn đề bảo mật và Core Web Vitals mobile nếu có quyền. Ghi nguyên văn cảnh báo hoặc tình trạng thiếu mẫu. Không tự sửa.

## 4. Lấy số liệu ban đầu

- Trong Hiệu suất → Kết quả tìm kiếm, loại Web, bỏ bộ lọc tạm không liên quan. Xem 28 ngày đủ dữ liệu gần nhất so với 28 ngày trước đó. Ghi ngày đầu, cuối và ngày cập nhật. Nếu website mới, nêu khoảng thực có dữ liệu. Không coi ngày thiếu là 0.
- Ghi ba nhóm riêng gồm tất cả quốc gia và thiết bị, Việt Nam mọi thiết bị, Việt Nam trên di động. Tab Quốc gia chỉ là cách phân nhóm. Dùng bộ lọc Quốc gia = Việt Nam cho hai nhóm sau. Không cộng các nhóm chồng nhau.
- Mỗi nhóm ghi lượt nhấp, lượt hiển thị, CTR, vị trí trung bình và các trang, truy vấn nổi bật nếu có. Với nhóm Việt Nam di động, kiểm thêm các cụm bánh cuốn, bánh ướt, bún mọc, bún chả, Long Phước, Lã Xuân Oai và Ngọc Dung. Đối chiếu trang nhận hiển thị. Không suy ra lượng tìm toàn thị trường, khách đến quán hoặc số đơn từ các chỉ số này.
- Không xuất dữ liệu nhận dạng cá nhân. Loại truy vấn chứa thông tin riêng tư. Không bật liên kết chia sẻ. Kết thúc bằng việc trả bộ lọc tạm về trạng thái ban đầu.

## 5. Trả kết quả ngay trong phiên

Trả lời bằng tiếng Việt, kèm ngày giờ và nguồn từng số liệu. Dùng các nhãn ĐÃ KIỂM, ĐÃ THỰC HIỆN, CHƯA KIỂM và CẦN CHỦ QUÁN. Nêu rõ có gửi sitemap hay không, lý do và kết quả trước/sau. Lập bảng từng URL và bảng ba nhóm hiệu suất ngay trong báo cáo, đính kèm CSV riêng tư nếu được hỗ trợ. Tóm tắt ba việc ưu tiên, chỉ ra vấn đề nào phải sửa ở website và vấn đề nào chỉ cần theo dõi. Không báo hoàn tất khi thiếu bằng chứng. Dừng sau khi trả báo cáo.
