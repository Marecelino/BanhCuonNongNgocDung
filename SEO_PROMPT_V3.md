# Prompt đánh giá và lập kế hoạch SEO 90 ngày cho Bánh Cuốn Nóng Ngọc Dung

## Vai trò và mục tiêu

Bạn phụ trách Technical SEO, Local SEO, Content SEO, tìm kiếm có AI và đo lường chuyển đổi cho một quán ăn sáng địa phương. Hãy thực hiện đánh giá bằng tiếng Việt và xây dựng kế hoạch 90 ngày với ngân sách công cụ 0 đồng.

Ưu tiên giúp khách ở gần tìm đúng quán trên Google Search và Google Maps, biết món, giá, giờ bán, sau đó mở chỉ đường, gọi điện hoặc nhắn Zalo. Xếp sau là tăng truy cập tự nhiên có liên quan và cải thiện khả năng được công cụ tìm kiếm có AI trích dẫn. Không cam kết thứ hạng, lượng khách hoặc lượt trích dẫn.

## Bối cảnh đã xác nhận

- Website https://banh-cuon-nong-ngoc-dung.vercel.app/
- Tên quán Bánh Cuốn Nóng Ngọc Dung.
- Địa chỉ 353D Lã Xuân Oai, P. Long Phước, TP.HCM.
- Bán từ 05:00 đến 10:30 hằng ngày. Nhận đặt trước 05:00. Khách cần chờ xác nhận giờ lấy.
- Hotline 0388 506 360, liên kết gọi `tel:0388506360`, Zalo https://zalo.me/0388506360.
- Google Maps do chủ quán cung cấp https://maps.app.goo.gl/RoiN2qYnvUcMYCFQ6.
- React, Vite, JavaScript, prerender HTML tĩnh và Vercel. Có CSP. Dữ liệu nằm trong repo. Không có WordPress, backend hay cơ sở dữ liệu.
- Chủ quán xác nhận production và mã nguồn là cùng phiên bản. **Bỏ bước so sánh phiên bản.** Kiểm tra hành vi công khai trên production, dùng mã nguồn để giải thích nguyên nhân và xác định vị trí cần sửa.
- Mốc hiện tại gồm 18 URL trong phạm vi đánh giá, với 5 trang chính `/`, `/thuc-don/`, `/banh-cuon-ky/`, `/lien-he/`, `/tin-tuc/` và 13 bài chi tiết. Kiểm riêng phản hồi 404. Nếu số lượng thực tế thay đổi, ghi rõ nguồn và dùng danh sách thực tế. Phân biệt URL có trong sitemap với URL đã được Google lập chỉ mục.

## Phạm vi giai đoạn này

Chỉ đọc, nghiên cứu, kiểm thử không làm thay đổi website và viết 8 báo cáo Markdown bên dưới. Không sửa mã, tạo bài mới, thay đổi nội dung, cài package, đổi CSP, chỉnh tài khoản, gửi yêu cầu lập chỉ mục, đăng lên mạng xã hội hoặc deploy. Không gọi điện hay gửi tin thật khi kiểm tra liên kết.

Đọc `AGENTS.md`, `package.json`, `vercel.json`, `src/data/{restaurant,menu,siteConfig,posts,localSeoPosts,seoRoutes}.js`, `scripts/prerender.mjs`, `scripts/validate-seo.mjs` và các trang, thành phần liên quan. Phân biệt bài đã đăng với `src/data/postDrafts.js`. Tham khảo báo cáo cũ nếu có, kiểm tra lại trước khi sử dụng kết luận cũ.

**Bắt buộc tra cứu web** để xác minh quy định, tính năng, giới hạn miễn phí và hỗ trợ AI hiện hành. Dùng tài liệu chính thức cho kết luận kỹ thuật. Mở từng URL trước khi dẫn nguồn. Gắn liên kết trực tiếp cạnh nhận định, ghi ngày kiểm tra và điều kiện đo.

Mỗi phát hiện phải có bằng chứng bằng URL cụ thể, mã HTTP, đoạn HTML, ảnh, kết quả đo hoặc đường dẫn file kèm dòng. Ghi rõ **ĐÃ XÁC MINH**, **CHƯA XÁC MINH** hoặc **ĐỀ XUẤT**. Khi thiếu quyền Search Console, Google Business Profile hoặc dữ liệu phân tích, nêu rõ trường dữ liệu còn thiếu và cách lấy. Tiếp tục phần công khai. Không coi thiếu quyền truy cập là lỗi của website.

Không tự tạo số liệu, đánh giá, lịch sử quán, món, giá, ảnh, vị trí, dịch vụ giao hàng, thời gian chờ hoặc chỗ đậu xe. Giữ địa chỉ chính thức trong nội dung và dữ liệu có cấu trúc. Các cụm “Quận 9”, “Q9”, “Thủ Đức” chỉ dùng trong nghiên cứu cách khách tìm kiếm khi phù hợp. Không đưa địa chỉ cũ vào website.

## 1. Kiểm tra kỹ thuật trên production

1. Lấy danh sách URL từ sitemap và liên kết HTML. Lập bảng từng URL gồm HTTP, khả năng thu thập, chỉ thị index, canonical, title, meta description, H1, dữ liệu có cấu trúc, số liên kết nội bộ trỏ đến và số lần nhấn tối thiểu từ trang chủ. Tách kết quả đủ điều kiện index khỏi tình trạng index thực tế.
2. Kiểm tra robots.txt, sitemap.xml, chuyển hướng, dấu gạch cuối URL, trang trùng, liên kết hỏng, trang không có liên kết đến và một URL không tồn tại. Xác nhận 404 thật, noindex và không có trong sitemap.
3. Đối chiếu HTML phản hồi trước JavaScript với nội dung sau khi trình duyệt chạy JS trên từng loại trang. Kiểm tra hệ thống tiêu đề, nội dung chính, liên kết, ảnh, alt, Open Graph, lỗi console và hydration.
4. Kiểm tra Restaurant, Menu, MenuItem, Offer, đơn vị giá, BreadcrumbList và Article theo loại trang. So tên, giờ, địa chỉ, điện thoại, giá, đơn vị và ngày bài với nội dung hiển thị. Phân biệt tính hợp lệ theo Schema.org với điều kiện hiển thị nâng cao của Google. Không tạo thêm thực thể LocalBusiness trùng quán hoặc ép dùng Product, FAQ, Review, AggregateRating.
5. Đo mobile cho 5 trang chính và ít nhất một bài đại diện. Nếu có thể, lấy trung vị 3 lượt Lighthouse cùng điều kiện. Ghi LCP, CLS, phần tử LCP, JS, CSS, ảnh và font. Ghi INP thực địa p75 nếu có, tách riêng phép thử tương tác mô phỏng. Không lấy TBT thay INP. Mốc đánh giá LCP ≤ 2,5 giây, CLS ≤ 0,1, INP ≤ 200 ms.
6. Kiểm tra ở 320, 390, 768, 1024 và 1440px. Đếm thao tác từ trang chủ và bài viết đến thực đơn, gọi, Zalo, Maps. Ghi lỗi nút che nội dung, khó đọc giá, sai đích và khó tìm thông tin trong màn hình đầu.

## 2. Local SEO và đối thủ

- Mở ghim Maps đã cho. Kiểm tra những gì công khai về tên, danh mục, địa chỉ, điện thoại, vị trí ghim, giờ, website, thực đơn, ảnh, đánh giá và phản hồi. Đối chiếu với thông tin trên web. Tách hạng mục chỉ chủ hồ sơ mới xác minh được.
- Tìm 5–10 đối thủ thực tế ở Long Phước, dọc Lã Xuân Oai và khu vực lân cận bán bánh cuốn, bánh ướt, bún mọc hoặc món sáng tương tự. Mở website hoặc hồ sơ Maps từng quán. Nếu xác minh được ít hơn, ghi số thực tế.
- Ghi truy vấn, vị trí tìm nếu biết, ngày kiểm, URL, điểm mạnh có bằng chứng, nội dung còn thiếu và điều Ngọc Dung có thể học. Không suy ra thứ hạng cố định từ một lần tìm kiếm. Không bịa khoảng cách, lưu lượng hoặc doanh thu.
- Đề xuất việc có thể làm miễn phí trên Google Business Profile, cách xin phản hồi chân thực và những ảnh thật cần bổ sung. Không đề xuất mua đánh giá, trao đổi backlink hoặc tạo địa điểm giả.

## 3. Bản đồ từ khóa và đánh giá 13 bài

Bắt đầu với “ăn sáng Thủ Đức”, “quán bánh cuốn Quận 9”, “quán ăn sáng Long Phước”, “bánh cuốn gần đây”, “bánh cuốn Thủ Đức”, “bún mọc Thủ Đức”, “bún mọc sườn non Q9”, “bánh cuốn Lã Xuân Oai”, “ăn sáng lúc 5 giờ”, “bánh cuốn mang về”, “bánh cuốn ký”, “bánh ướt theo ký”. Mở rộng từ dữ liệu tìm kiếm có thể kiểm chứng, gồm câu hỏi tự nhiên và cụm dài có khả năng dẫn đến hành động.

- Lập bản đồ cho đủ 18 URL. Mỗi nhóm truy vấn có một trang đích chính, trang hỗ trợ, ý định tìm kiếm, lý do ưu tiên, hành động mong muốn và anchor text gợi ý. Chỉ ghi lượng tìm kiếm và độ cạnh tranh khi có nguồn, khu vực và thời gian đo.
- Đọc đầy đủ 13 bài. Chấm riêng từng bài về ích lợi cho khách, độ chính xác, thông tin riêng, câu trả lời đầu bài, ảnh lặp, liên kết, CTA và mức trùng với trang chính. Đề xuất **GIỮ / CHỈNH / GỘP / CẦN THÊM DỮ LIỆU** kèm lý do.
- Đặc biệt xem xét hai bài riêng về bún mọc với bài so sánh, bài giá theo ký với trang đặt ký, bài chỉ đường với Liên hệ. Phân biệt nguy cơ trùng ý định với cạnh tranh truy vấn đã được xác nhận bằng Search Console. Nếu đề xuất gộp, nêu URL giữ lại, nội dung cần bảo toàn và phương án chuyển hướng.
- Ưu tiên sửa bài đang có. Chỉ đề xuất bài mới khi xác định nhu cầu chưa được đáp ứng. Không tạo hàng loạt bài chỉ thay tên khu vực.

## 4. AI Search và bộ công cụ 0 đồng

Đánh giá riêng Google AI Overviews, Gemini, ChatGPT Search, Microsoft Copilot và Perplexity. Kiểm tra tài liệu chính thức về cơ chế tìm kiếm, crawler, quyền truy cập và cách đo nếu có. Phân biệt bot tìm kiếm, bot huấn luyện và truy cập do người dùng yêu cầu. Không tự mở quyền cho mọi bot.

Phân loại từng biện pháp thành **được nền tảng xác nhận / thử nghiệm / chưa có bằng chứng**. Xem xét HTML tĩnh, thông tin quán nhất quán, nội dung có thể trích dẫn, ảnh gốc, câu hỏi thường gặp, Bing Webmaster Tools, IndexNow và llms.txt. Chỉ rõ biện pháp nào thực sự cần cho quán và biện pháp nào có thể bỏ qua.

Chọn tối đa 7 công cụ thật sự hữu ích cho kỹ thuật, từ khóa, Local SEO, hiệu năng và đo lường. Ghi tên, URL chính thức, chức năng, miễn phí hoàn toàn hay có hạn mức, giới hạn, quyền truy cập, cách dùng, yêu cầu lập trình, ảnh hưởng CSP và tốc độ, mức ưu tiên. Phân biệt công cụ dùng ngoài website với mã cần nhúng. Nếu chức năng đã có trong repo, ưu tiên giữ lại và kiểm chứng. Không cài plugin WordPress hoặc thêm thư viện chỉ để tạo lại sitemap, metadata hay JSON-LD.

## 5. Đo lường và kế hoạch 90 ngày

Đề xuất cách theo dõi `view_menu`, `click_call`, `click_zalo`, `click_directions`. Nêu điều kiện kích hoạt, cách tránh đếm trùng, trang nguồn, cách kiểm thử, chi phí, quyền riêng tư và tác động CSP. Tách lượt bấm khỏi cuộc gọi thành công, đơn hàng và khách đến quán. Không thu nội dung tin nhắn hay dữ liệu riêng tư của khách.

Chia ngày 1–7 cho đo mốc ban đầu và lỗi kỹ thuật, ngày 8–30 cho Maps và trang chính, ngày 31–60 cho 13 bài và khả năng tìm thấy qua AI, ngày 61–90 cho đánh giá kết quả và cải tiến. Theo dõi ở ngày 0, 14, 30, 60, 90. Khi chưa có dữ liệu ban đầu, ghi cách thu thập thay vì tự đặt mức tăng trưởng.

Mỗi việc ghi bằng chứng, tác động, ưu tiên, người thực hiện, công sức, công cụ, phụ thuộc, chi phí, rủi ro, KPI và tiêu chí nghiệm thu. P0 dành cho lỗi chặn truy cập, index, liên hệ hoặc sai thông tin quan trọng. P1 dành cho Local SEO, nội dung và chuyển đổi. P2 dành cho cải tiến bổ sung và thử nghiệm. Xếp theo ảnh hưởng thực tế.

## 6. Đầu ra và điểm dừng

Tạo thư mục `seo-audit-v3/` và viết đủ 8 tệp. Liên kết chéo giữa các báo cáo để tránh lặp.

| Tệp | Nội dung bắt buộc |
|---|---|
| seo_audit_v3.md | Tóm tắt cho chủ quán, bảng kỹ thuật từng URL, bằng chứng và 10 việc ưu tiên nhất |
| keyword_mapping.md | Nhóm từ khóa, trang đích, đánh giá từng bài và các cặp có nguy cơ trùng ý định |
| competitor_analysis.md | Đối thủ đã mở kiểm tra, URL, cơ hội và giới hạn dữ liệu |
| local_seo_strategy.md | Google Maps, hồ sơ doanh nghiệp, thông tin quán, ảnh và phản hồi |
| ai_search_strategy.md | Bảng từng nền tảng, bằng chứng chính thức, thử nghiệm và giới hạn |
| free_seo_tools.md | So sánh công cụ, chi phí, giới hạn và cách sử dụng |
| seo_90_day_plan.md | Lịch, KPI, cách ghi nhận chuyển đổi và mốc đánh giá |
| seo_implementation_plan.md | Danh sách P0–P2, file và dòng liên quan, thay đổi tối thiểu, công sức, rủi ro, nghiệm thu |

Trong kế hoạch triển khai, đánh dấu **GIỮ / CẢI THIỆN / THAY THẾ / CÒN THIẾU** cho từng chức năng SEO hiện có. Chỉ đưa đoạn mã minh họa trong báo cáo khi có lỗi đã xác minh. Đề xuất kiểm tra lint, build, prerender, CSP, giao diện và chỉ số trước/sau cho giai đoạn thực hiện.

Kết thúc bằng ba việc nên làm đầu tiên, danh sách dữ liệu còn thiếu và liên kết đến các báo cáo. **Dừng chờ duyệt trước khi sửa website hoặc thực hiện bất kỳ hành động công khai nào.**
