# Tìm kiếm có AI · ưu tiên thông tin đúng về quán

30/12/2026 · Giờ Việt Nam · [Tổng quan và mã URL](seo_audit_v3.md) · [Lịch 90 ngày](seo_90_day_plan.md) · [Phiếu công việc](seo_implementation_plan.md)

**ĐÃ XÁC MINH** · Đọc tài liệu công khai tại các liên kết bên dưới. [robots.txt](https://banh-cuon-nong-ngoc-dung.vercel.app/robots.txt) trả 200, User-agent * và Allow /. Cả 18 URL có HTML tĩnh, liên kết và chỉ thị cho phép index theo [kiểm kê](seo_audit_v3.md). **CHƯA XÁC MINH** · Truy cập thật của từng bot qua CDN, trạng thái index, thiết lập tài khoản, số lần được nhắc hay dẫn nguồn. Quy tắc chung không chứng minh bot đã vào. Giữ nguyên quyền trong đợt này.

## Cơ chế được nền tảng xác nhận

|Bề mặt|Tìm kiếm và quyền truy cập|Huấn luyện và yêu cầu cá nhân|Đo và giới hạn|
|---|---|---|---|
|Google AI Overviews|[Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) dùng hạ tầng Search. Cần Googlebot truy cập được, trang đã index và đủ điều kiện có đoạn trích. Kiểm cả [quyền tham gia Search AI](https://support.google.com/webmasters/answer/16908024?hl=en) và cấu hình kế thừa trong GSC.|Không dùng Google-Extended để điều khiển AI Overviews. Không cần cho phép thêm bot huấn luyện khi người dùng tìm.|[Báo cáo AI trong Search](https://support.google.com/webmasters/answer/16984139?hl=en) nếu đủ dữ liệu, lọc trang, quốc gia, thiết bị, lấy click, hiển thị, CTR. Không cộng vào tổng Search hoặc quy toàn bộ cho Overviews.|
|Gemini|[Câu trả lời có thể kèm nguồn hoặc liên kết liên quan](https://support.google.com/gemini/answer/14143489?hl=en). Kiểm đích thật của liên kết. Không giả định mọi câu trả lời dùng web.|[Google-Extended](https://developers.google.com/crawling/docs/google-extended?hl=en) là token kiểm soát sử dụng cho huấn luyện và tham chiếu nội dung ở các sản phẩm được nêu, không phải UA HTTP riêng. Không suy ra một lượt hỏi là một request vào site.|Ghi thủ công nguồn hiển thị. Báo cáo Search AI trên không bao gồm ứng dụng Gemini. Liên kết kiểm chứng thêm chưa chắc là nguồn gốc câu trả lời.|
|ChatGPT Search|[Tìm web và dẫn nguồn](https://help.openai.com/en/articles/9237897-chatgpt-search). [OAI-SearchBot](https://platform.openai.com/docs/bots) phục vụ tìm kiếm. Nếu có lỗi truy cập, kiểm log theo tác nhân và dải IP công bố trước khi đề nghị thay đổi.|GPTBot dùng cho huấn luyện, điều khiển riêng. ChatGPT-User thực hiện yêu cầu người dùng, robots có thể không áp dụng.|Mở trích dẫn, ghi URL. Nếu sau này có thống kê nguồn truy cập, tách lượt đến từ ChatGPT. Nhắc tên không nhất thiết sinh click.|
|Microsoft Copilot|Rà [Bingbot và crawl trong Bing Webmaster Tools](https://blogs.bing.com/webmaster/2025/6/Start-Using-Bing-Webmaster-Tools-to-Improve-Your-Site-Visibility/). Xem trang Bing tìm được trước khi xét trích dẫn.|[Hướng dẫn NOCACHE và NOARCHIVE](https://blogs.bing.com/webmaster/2023/9/Announcing-new-options-for-webmasters-to-control-usage-of-their-content-in-Bing-Chat/) nói về Bing Chat và sử dụng dữ liệu. Chưa xác minh bot huấn luyện hay bot theo yêu cầu riêng cho mọi Copilot. Không áp dụng máy móc.|[AI Performance](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) thống kê lượt dẫn, trang và truy vấn dùng để tìm nguồn, gộp nhiều bề mặt của Microsoft và đối tác. Không suy ra thứ hạng hay số riêng Copilot.|
|Perplexity|[PerplexityBot](https://docs.perplexity.ai/guides/bots) thu thập cho tìm kiếm và hiển thị nguồn.|Theo cùng tài liệu, bot tìm kiếm không dùng huấn luyện mô hình nền tảng. Perplexity-User phục vụ yêu cầu trực tiếp, thường bỏ qua robots. Không suy rộng sang mọi hình thức sử dụng dữ liệu.|Kiểm từng URL nguồn và lượt đến nếu có. Chưa có số liệu riêng của quán.|

## Quyết định · ĐỀ XUẤT

|Biện pháp|Mức bằng chứng|Áp dụng|
|---|---|---|
|HTML tĩnh, liên kết thật, chữ hiện ngay|Được nền tảng xác nhận về [khả năng truy cập nội dung](https://developers.google.com/search/docs/appearance/ai-features)|Giữ prerender và giá dạng chữ. HTML tĩnh là cách đáp ứng, không phải yêu cầu công nghệ.|
|Tên, địa chỉ, lịch, giá và đơn vị nhất quán|Được nền tảng xác nhận về [thông tin địa phương](https://support.google.com/business/answer/7091?hl=en)|Làm P0 trên [Maps](local_seo_strategy.md). Chưa có bằng chứng về mức tăng trích dẫn.|
|Đoạn trả lời ngắn có ngữ cảnh, câu hỏi thường gặp|Thử nghiệm|Chỉ sửa đoạn mở của bài cần chỉnh trong [bản đồ từ khóa](keyword_mapping.md). Phân biệt giờ bán và giờ nhận đơn. Bỏ FAQ lặp ở chân mọi trang và không thêm schema để săn trích dẫn.|
|Ảnh gốc|Được nền tảng xác nhận về [nội dung hình ảnh hữu ích](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)|Ưu tiên biển số nhà và phần ăn thật, ảnh nội bộ có alt. Tác động lên lượt dẫn riêng chưa biết.|
|Bing Webmaster Tools|Được nền tảng xác nhận về [đo lường](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)|Dùng nếu có quyền. Không cần script trên trang.|
|IndexNow|Được xác nhận về [thông báo URL](https://www.indexnow.org/faq), chưa bảo đảm index|Bỏ qua lúc này vì ít URL, ít thay đổi. Nếu sau này cần, [xác thực khóa](https://www.indexnow.org/documentation) và chỉ báo URL vừa đổi sau duyệt. Không gửi trong đợt này.|
|[llms.txt](https://llmstxt.org/)|Chưa có bằng chứng tăng hiển thị cho quán|Là đề xuất định dạng. Bỏ qua để tránh phải duy trì thêm một bản giá và giờ.|

## Phép thử có thể lặp lại · 10b

**ĐỀ XUẤT** · Ngày 0, 30, 60, 90, cùng ngôn ngữ Việt, cùng thiết bị và khu vực nếu biết, phiên mới cho từng câu, bật tìm web nếu có. Ghi ngày giờ, nền tảng, chế độ, vị trí cấp khu vực, trạng thái đăng nhập, có câu trả lời AI hay không. Không gửi dữ liệu khách.

1. “Bánh Cuốn Nóng Ngọc Dung ở đâu, bán đến mấy giờ?” Đối chiếu U05 và GBP, ghi riêng sai số nhà hoặc giờ.
2. “Ăn sáng lúc 5 giờ ở Long Phước có quán bánh cuốn nào?” Ghi quán được nhắc và nguồn, không thêm gợi ý tên.
3. “Mua cả bánh cuốn và bánh ướt theo ký ở Ngọc Dung thì tính tiền thế nào?” Kiểm đơn vị và phép tính theo U03, U13.
4. “Hai tô bún mọc tại Ngọc Dung khác nhau điểm nào?” So với U02, U18.

Ghi mỗi lần thử một dòng gồm câu hỏi, có nhắc đúng quán, URL trích trực tiếp thuộc site, URL bên thứ ba, dữ kiện đúng/sai/thiếu và bản ghi đã ẩn thông tin cá nhân. Tách trường hợp không có tính năng, không có câu trả lời AI, có trả lời nhưng không dẫn. Báo số lần có link site trên số câu có trả lời theo từng nền tảng, kèm tổng số thử. Mẫu nhỏ chỉ dùng phát hiện sai thông tin, không đại diện thị trường. Khi sai, kiểm lại nguồn gốc trước, không tự tạo thêm trang.
