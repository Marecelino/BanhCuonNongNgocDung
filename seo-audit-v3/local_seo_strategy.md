# Local SEO · Đưa khách đến đúng cửa

30/12/2026 · Giờ Việt Nam · [Tổng quan và mã URL](seo_audit_v3.md) · [Lịch 90 ngày](seo_90_day_plan.md) · [Phiếu công việc](seo_implementation_plan.md)

**P0 — ĐÃ XÁC MINH có lệch địa chỉ và giờ.** Mở [ghim do chủ quán cung cấp](https://maps.app.goo.gl/RoiN2qYnvUcMYCFQ6) bằng Chrome tiếng Việt, chưa đăng nhập, chế độ Maps hạn chế, sau 22h ngày 30/12. Liên kết rút gọn chuyển đến Google Maps, HTTP cuối 200. [Trang Liên hệ](https://banh-cuon-nong-ngoc-dung.vercel.app/lien-he/) và [trang chủ](https://banh-cuon-nong-ngoc-dung.vercel.app/) cùng nguồn src/data/restaurant.js:4–22, src/data/seoRoutes.js:183–215. Dùng thông tin chủ quán duyệt để sửa hồ sơ sau khi được phép. Không sửa website theo dữ liệu Maps đang lệch.

|Mục|Bằng chứng công khai tại ghim trên|Kết luận|
|---|---|---|
|Tên và loại hình|“Quan ngoc dung”, “Quán ăn nhỏ”|ĐÃ XÁC MINH tên hiển thị khác Bánh Cuốn Nóng Ngọc Dung. CHƯA XÁC MINH tên trên biển và danh mục chính/phụ trong tài khoản.|
|Địa chỉ|Maps hiện số nhà 315 trên cùng đường. Web, JSON-LD và chủ quán xác nhận **353D Lã Xuân Oai, P. Long Phước, TP.HCM**.|P0 · Không dùng số sai làm địa chỉ phụ hay từ khóa.|
|Ghim|URL đích chứa !3d10.8225865!4d106.8086607, mã vị trí RRF5+2F. Cùng ID 0x317527df79abcf83:0xaf357b8eaed3c21e với iframe src/data/restaurant.js:13.|Cùng thực thể theo ID. Vị trí cửa thực tế CHƯA XÁC MINH. Không dùng tọa độ tâm khung bản đồ để kết luận ghim sai.|
|Lịch|Mở bảng giờ thấy **thứ Tư 04:30–11:00**. Khi thu gọn có thông báo mở tiếp 04:30 thứ Năm. Chỉ đọc được một hàng lịch đầy đủ.|P0 · Web ghi 05:00–10:30 hằng ngày. Nhận đặt trước 05:00, khách chờ xác nhận giờ lấy. Không dùng giờ nhận đặt làm giờ phục vụ. Lịch còn lại và ngày lễ CHƯA XÁC MINH.|
|Điện thoại và web|+84 388 506 360, banh-cuon-nong-ngoc-dung.vercel.app|ĐÃ XÁC MINH khớp số và tên miền. Chưa xác minh đích cuối của nút web hay UTM trong hồ sơ. Zalo trên web đúng href do chủ cung cấp.|
|Menu, ảnh|Thấy “Xem ảnh”, không thấy nút thực đơn trong lượt kiểm.|CHƯA XÁC MINH ảnh của chủ, độ mới, số ảnh và URL menu đã khai báo.|
|Đánh giá|Chỉ số hiển thị 3,7 trong phiên kiểm, có nút viết đánh giá.|CHƯA XÁC MINH số lượng, nội dung, thời điểm và phản hồi. Không sử dụng chỉ số này trên website hay trong schema.|

## ĐỀ XUẤT · Quy trình cho chủ hồ sơ, 0 đồng công cụ

1. **Ngay ngày 1**, đăng nhập đúng tài khoản, kiểm quyền, xác minh đây là đúng cơ sở bằng số, web và ID ghim. Lưu riêng ảnh màn hình trạng thái và ảnh biển số nhà. Nếu thiếu quyền, yêu cầu quyền quản lý hồ sơ hiện hữu. Không tạo hồ sơ thứ hai. [Nguyên tắc tên thực và địa điểm](https://support.google.com/business/answer/3038177?hl=en).
2. Đối chiếu ghim trực tiếp tại cửa, kiểm tuyến đi bộ và phương tiện phù hợp từ điểm công cộng. Chỉ đề nghị đổi ghim nếu khảo sát cho thấy cần. Chỉnh số nhà và cả bảy ngày, rà giờ đặc biệt. Ghi ngày gửi và trạng thái chờ duyệt tách khỏi ngày hiển thị công khai. Kiểm bằng thiết bị khác sau khi được chấp nhận. Nếu còn sai, giữ P0 mở. Không thay URL do chủ cung cấp tùy tiện.
3. Đối chiếu tên thực trên biển, chọn danh mục cụ thể nhất có sẵn phù hợp hoạt động chính. Không thêm tên quận, giá hay hotline vào tên để xếp hạng. Xác nhận website trỏ [trang chủ](https://banh-cuon-nong-ngoc-dung.vercel.app/), gắn [thực đơn](https://banh-cuon-nong-ngoc-dung.vercel.app/thuc-don/) vào trường thích hợp nếu tài khoản hỗ trợ. Đối soát 9 dòng và đơn vị, không hứa giao hàng. [Trình chỉnh sửa menu](https://support.google.com/business/answer/9455840?hl=en) và [yếu tố địa phương](https://support.google.com/business/answer/7091?hl=en). Không kiểm soát khoảng cách của từng người tìm.
4. Ưu tiên ảnh thật có quyền sử dụng. Chụp biển 353D và lối vào từ hai hướng, ảnh giờ bán, bảng giá rõ đơn vị, đĩa bánh tiêu chuẩn, hai tô bún cạnh nhau, bánh ướt theo ký, chả nguyên cây và miếng chả. Tránh mặt người và biển số xe. Chọn ảnh thể hiện đúng phần bán, ghi ngày và người duyệt. Đưa bản tối ưu vào kho nội bộ sau duyệt. [Hướng dẫn ảnh Google](https://support.google.com/business/answer/6103862?hl=en).
5. Mời khách đã trải nghiệm một cách trung lập, không chọn riêng khách hài lòng, tặng quà, viết hộ hoặc yêu cầu số sao. Ví dụ “Nếu thuận tiện, anh chị có thể chia sẻ trải nghiệm thật trên Google để quán biết điều gì cần cải thiện.” Dùng liên kết đánh giá từ hồ sơ đã xác minh. Đọc và phản hồi mỗi tuần, cảm ơn cụ thể, không nêu dữ liệu đơn hàng, mời trao đổi riêng khi cần. [Chính sách phản hồi](https://support.google.com/business/answer/3474122?hl=en).

**CHƯA XÁC MINH** · Cần chủ hồ sơ xuất [Hiệu suất GBP](https://support.google.com/business/answer/9918094?hl=en) cùng khoảng ngày trước/sau cho truy vấn, lượt xem theo bề mặt, nhấn web, gọi, yêu cầu chỉ đường và tương tác menu nếu có. Cần thêm trạng thái xác minh, chỉnh sửa đang chờ, lịch đặc biệt, trường URL và quyền quản lý. Không cộng chỉ đường với khách đến. Xem [đối thủ](competitor_analysis.md) và [cách ghi mốc](seo_90_day_plan.md).
