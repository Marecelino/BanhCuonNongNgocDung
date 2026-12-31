# Đánh giá SEO · Bánh Cuốn Nóng Ngọc Dung

30/12/2026 · Giờ Việt Nam · [Lịch 90 ngày](seo_90_day_plan.md) · [Phiếu công việc](seo_implementation_plan.md)

**Ưu tiên số một là sửa thông tin trên Maps.** [Ghim đang dùng](https://maps.app.goo.gl/RoiN2qYnvUcMYCFQ6) hiện số nhà khác 353D và giờ thứ Tư 04:30–11:00. [Website](https://banh-cuon-nong-ngoc-dung.vercel.app/) ghi đúng 353D Lã Xuân Oai, P. Long Phước, TP.HCM, 05:00–10:30 hằng ngày. Khách có thể đến sai cửa hoặc ngoài giờ. Tách việc sửa hồ sơ khỏi kiểm vị trí ghim thật. [Chi tiết và giới hạn kiểm chứng](local_seo_strategy.md).

**ĐÃ XÁC MINH** · Không phát hiện lỗi chặn crawl hay liên hệ trên 18 trang trong lượt kiểm. **CHƯA XÁC MINH** · Google đã index bao nhiêu trang, truy vấn nào mang khách đến, lượt chuyển đổi và chỉ số thực địa. Không có phiên tài khoản được cấp. Không xem thiếu số liệu là lỗi. Không thay đổi website, hồ sơ hay yêu cầu index.

## 10 việc ưu tiên · ĐỀ XUẤT

|Thứ tự|Việc và tác động|Căn cứ|
|---|---|---|
|1 · P0|Sửa số nhà trong hồ sơ hiện hữu, kiểm điểm đến tại cửa.|[Maps và địa chỉ](local_seo_strategy.md)|
|2 · P0|Đối chiếu cả tuần và sửa giờ bán, làm rõ giờ nhận đơn.|[Hàng lịch đọc được](local_seo_strategy.md)|
|3 · P1|Lưu số liệu ban đầu ngay trước khi sửa nếu có quyền, không trì hoãn P0.|[Mốc ngày 0](seo_90_day_plan.md)|
|4 · P1|Kiểm 18 URL trong Search Console, ưu tiên 5 trang chính.|[Bảng URL bên dưới](#kiem-ke)|
|5 · P1|Rà tên, ngành và liên kết website, menu trong GBP.|[6 hồ sơ đối chiếu](competitor_analysis.md)|
|6 · P1|Đặc tả, thử bốn sự kiện khi được duyệt. Tách click khỏi đơn.|[Kế hoạch đo](seo_90_day_plan.md)|
|7 · P1|Xin ảnh thật mặt tiền, bảng giá và đơn vị bán, xử lý ảnh lặp.|[Bản đồ nội dung](keyword_mapping.md)|
|8 · P1|Rà phản hồi khách thật định kỳ, không khuyến khích bằng ưu đãi.|[Quy trình địa phương](local_seo_strategy.md)|
|9 · P1|Phân vai 13 bài với trang giao dịch, ưu tiên bài chỉ đường, bánh ký và bún.|[Chấm từng bài](keyword_mapping.md)|
|10 · P2|Đo lại đợt tải chậm và khả năng được dẫn nguồn, chỉ thử thay đổi khi có bằng chứng.|[AI Search](ai_search_strategy.md) · [Công cụ](free_seo_tools.md)|

<a id="kiem-ke"></a>
## Kiểm kê production

ĐÃ XÁC MINH · GET công khai bằng Chromium/Playwright, không đăng nhập. [robots.txt](https://banh-cuon-nong-ngoc-dung.vercel.app/robots.txt) 200 có `User-agent: *`, `Allow: /` và một Sitemap. [sitemap.xml](https://banh-cuon-nong-ngoc-dung.vercel.app/sitemap.xml) 200, 18 loc. Hợp các đích cùng tên miền trong thẻ a của 18 HTML sau khi bỏ fragment cũng đúng 18 trang. Tính một phiếu từ mỗi trang nguồn khác nhau, loại tự trỏ, đường đi ngắn nhất theo liên kết HTML, kể cả menu thu gọn. Không phải số thao tác chạm thực tế. Không có trang mồ côi, đích nội bộ hỏng hay fragment thiếu trong mẫu. Không kiểm giao dịch trong ứng dụng bên ngoài.

**Cách đọc bảng.** Nhấn mã U để mở URL nguồn. “Cho phép” theo robots công khai, không mô phỏng IP Googlebot. “Tự trỏ” nghĩa canonical tuyệt đối bằng chính URL liên kết. Không thấy X-Robots-Tag trên các trang 200. Mọi hàng đủ điều kiện kỹ thuật sơ bộ, trạng thái index Google của **từng hàng CHƯA XÁC MINH**. [Sitemap chỉ hỗ trợ khám phá](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview). Cần [URL Inspection](https://support.google.com/webmasters/answer/9012289?hl=en) lấy lần crawl, canonical Google chọn, tình trạng index và lý do loại.

|URL|HTTP · crawl · robots meta|Canonical|Title|Meta description|H1|JSON-LD cấp đầu|Trang trỏ đến|Nhấn HTML|
|---|---|---|---|---|---|---|---:|---:|
|[U01](https://banh-cuon-nong-ngoc-dung.vercel.app/) /|200 · cho phép · index, follow|Tự trỏ|Bánh Cuốn Nóng Ngọc Dung — 353D Lã Xuân Oai, Long Phước|Bánh Cuốn Nóng Ngọc Dung tại 353D Lã Xuân Oai, Long Phước. Bánh cuốn nóng, bún chả Hà Nội, bún mọc từ 30.000đ. Mở cửa 05:00–10:30 hằng ngày.|Bánh cuốn nóng & món ngon buổi sáng|WebSite + Restaurant|17|0|
|[U02](https://banh-cuon-nong-ngoc-dung.vercel.app/thuc-don/) /thuc-don/|200 · cho phép · index, follow|Tự trỏ|Thực đơn & Bảng giá &#124; Bánh Cuốn Nóng Ngọc Dung|Xem thực đơn và bảng giá Bánh Cuốn Nóng Ngọc Dung: món nóng 30.000đ–40.000đ, bánh cuốn ký 60.000đ, bánh ướt ký 50.000đ tại 353D Lã Xuân Oai, Long Phước.|Thực đơn và giá|BreadcrumbList + Menu|17|1|
|[U03](https://banh-cuon-nong-ngoc-dung.vercel.app/banh-cuon-ky/) /banh-cuon-ky/|200 · cho phép · index, follow|Tự trỏ|Bánh cuốn & Bánh ướt ký &#124; Ngọc Dung Long Phước|Bánh cuốn ký 60.000đ/ký, bánh ướt ký 50.000đ/ký tại 353D Lã Xuân Oai, Long Phước. Nhận đặt trước 05:00 qua Zalo hoặc gọi 0388 506 360.|Bánh cuốn & Bánh ướt ký đặt trước|BreadcrumbList + OfferCatalog|17|1|
|[U04](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/) /tin-tuc/|200 · cho phép · index, follow|Tự trỏ|Tin tức & Cập nhật &#124; Bánh Cuốn Nóng Ngọc Dung|Cập nhật thông báo, giới thiệu món ăn sáng và hướng dẫn đặt bánh cuốn ký tại Bánh Cuốn Nóng Ngọc Dung, 353D Lã Xuân Oai, phường Long Phước.|Tin tức và cẩm nang|BreadcrumbList + CollectionPage|17|1|
|[U05](https://banh-cuon-nong-ngoc-dung.vercel.app/lien-he/) /lien-he/|200 · cho phép · index, follow|Tự trỏ|Liên hệ & Chỉ đường &#124; Bánh Cuốn Nóng Ngọc Dung|Địa chỉ 353D Lã Xuân Oai, P. Long Phước, TP.HCM. Mở cửa 05:00–10:30 hằng ngày. Gọi 0388 506 360, chat Zalo hoặc mở bản đồ chỉ đường.|Liên hệ và chỉ đường|BreadcrumbList + Restaurant|17|1|
|[U06](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/an-sang-long-phuoc-tu-5-gio/) /tin-tuc/an-sang-long-phuoc-tu-5-gio/|200 · cho phép · index, follow|Tự trỏ|Quán ăn sáng Long Phước mở từ 5 giờ &#124; Ngọc Dung|Ngọc Dung mở cửa 05:00–10:30 mỗi ngày tại Long Phước, kể cả Chủ nhật. Xem cách hẹn lấy món nếu bạn cần ghé sớm trước giờ đi làm.|Quán ăn sáng ở Long Phước mở từ 5 giờ cả cuối tuần|BreadcrumbList + Article|4|1|
|[U07](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/bun-moc-thu-duc-cha-cu-cai-trang/) /tin-tuc/bun-moc-thu-duc-cha-cu-cai-trang/|200 · cho phép · index, follow|Tự trỏ|Bún mọc ở Thủ Đức &#124; Tô chả củ cải trắng tại Ngọc Dung|Tô bún mọc chả củ cải trắng tại Ngọc Dung giá 30.000đ, có mọc viên, chả lụa và nước dùng hầm xương. Xem món trước khi ghé Long Phước.|Thích nước dùng thanh, tô bún mọc chả củ cải trắng có gì?|BreadcrumbList + Article|4|2|
|[U08](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/banh-cuon-thu-duc-mot-phan-co-gi/) /tin-tuc/banh-cuon-thu-duc-mot-phan-co-gi/|200 · cho phép · index, follow|Tự trỏ|Bánh cuốn ở Thủ Đức &#124; Đĩa bánh nóng 30.000đ có gì?|Xem phần bánh cuốn nóng 30.000đ tại Ngọc Dung với hành phi, chả lụa, nem rán và rau sống. Tính tiền nếu bạn muốn gọi thêm một hoặc hai miếng chả.|Một phần bánh cuốn nóng 30.000đ ở Ngọc Dung có gì?|BreadcrumbList + Article|5|2|
|[U09](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/bun-cha-ha-noi-long-phuoc/) /tin-tuc/bun-cha-ha-noi-long-phuoc/|200 · cho phép · index, follow|Tự trỏ|Bún chả Hà Nội Long Phước &#124; Phần 30.000đ ở Ngọc Dung|Một phần bún chả Hà Nội giá 30.000đ ở Ngọc Dung có thịt nướng than hoa, đu đủ ngâm, rau sống và nước mắm chua ngọt. Xem gợi ý cách ăn.|Bún chả Hà Nội ở Long Phước ăn cùng những gì?|BreadcrumbList + Article|4|2|
|[U10](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/an-sang-thu-duc-hai-nguoi/) /tin-tuc/an-sang-thu-duc-hai-nguoi/|200 · cho phép · index, follow|Tự trỏ|Ăn sáng ở Thủ Đức cho hai người từ 60.000đ &#124; Ngọc Dung|Hai người ăn sáng ở Long Phước có thể chọn một đĩa bánh cuốn và một tô bún mọc với 60.000đ. Xem ba cách ghép món theo ngân sách tại Ngọc Dung.|Ăn sáng ở Thủ Đức cho hai người, 60.000đ gọi được gì?|BreadcrumbList + Article|4|2|
|[U11](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/bun-moc-suon-non-q9-ngoc-dung/) /tin-tuc/bun-moc-suon-non-q9-ngoc-dung/|200 · cho phép · index, follow|Tự trỏ|Bún mọc sườn non Q9 &#124; Tô 40.000đ ở Ngọc Dung có gì?|Một tô bún mọc sườn non ở Ngọc Dung có sườn ninh mềm, mọc mộc nhĩ và nước dùng đậm đà. Xem giá một tô và cách gọi mang về tại Long Phước.|Bún mọc sườn non ở Ngọc Dung có cả sườn lẫn mọc không?|BreadcrumbList + Article|3|2|
|[U12](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/banh-cuon-gan-day-chi-duong-ngoc-dung/) /tin-tuc/banh-cuon-gan-day-chi-duong-ngoc-dung/|200 · cho phép · index, follow|Tự trỏ|Bánh cuốn gần đây? Xem đường đến Ngọc Dung Long Phước|Mở bản đồ đến Bánh Cuốn Nóng Ngọc Dung tại 353D Lã Xuân Oai, Long Phước. Kiểm tra lộ trình từ vị trí của bạn và giờ đến trước khi ghé.|Tìm bánh cuốn gần đây, từ chỗ bạn đến Ngọc Dung mất bao lâu?|BreadcrumbList + Article|2|2|
|[U13](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/banh-uot-theo-ky-long-phuoc/) /tin-tuc/banh-uot-theo-ky-long-phuoc/|200 · cho phép · index, follow|Tự trỏ|Bánh ướt theo ký Long Phước &#124; Cách tính khi mua hai loại|Bánh ướt 50.000đ một ký, bánh cuốn 60.000đ một ký tại Ngọc Dung. Xem ví dụ tính tiền khi mua hai loại bánh cho gia đình và gọi thêm chả.|Mua cả bánh ướt và bánh cuốn theo ký, tính tiền thế nào?|BreadcrumbList + Article|3|2|
|[U14](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/banh-cuon-mang-ve-la-xuan-oai/) /tin-tuc/banh-cuon-mang-ve-la-xuan-oai/|200 · cho phép · index, follow|Tự trỏ|Tìm quán bánh cuốn Quận 9 để mua mang về &#124; Ngọc Dung|Mua bánh cuốn mang về tại Ngọc Dung, 353D Lã Xuân Oai, Long Phước. Xem cách ghi số phần, chả thêm và giờ ghé lấy để quán xác nhận qua Zalo.|Mua bánh cuốn mang về ở Lã Xuân Oai, gọi theo phần thế nào?|BreadcrumbList + Article|4|2|
|[U15](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/cha-an-kem-banh-cuon-mieng-hay-cay/) /tin-tuc/cha-an-kem-banh-cuon-mieng-hay-cay/|200 · cho phép · index, follow|Tự trỏ|Chả ăn kèm bánh cuốn &#124; Giá theo miếng và nguyên cây|Chả thêm 3.000đ mỗi miếng, chả lụa và chả quế chiên 90.000đ mỗi cây nửa ký tại Ngọc Dung. Xem cách ghi đúng đơn vị khi gọi món.|Ăn bánh cuốn nên gọi thêm chả theo miếng hay mua nguyên cây?|BreadcrumbList + Article|4|2|
|[U16](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/huong-dan-dat-banh-cuon-ky-long-phuoc/) /tin-tuc/huong-dan-dat-banh-cuon-ky-long-phuoc/|200 · cho phép · index, follow|Tự trỏ|Mẫu tin nhắn đặt bánh cuốn ký qua Zalo &#124; Ngọc Dung|Mẫu tin nhắn đặt bánh cuốn hoặc bánh ướt theo ký qua Zalo 0388 506 360. Ghi rõ loại bánh, số ký và giờ muốn ghé lấy tại Long Phước.|Nhắn Zalo đặt bánh theo ký cần ghi gì?|BreadcrumbList + Article|3|2|
|[U17](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/thuc-don-4-mon-nong-ngoc-dung/) /tin-tuc/thuc-don-4-mon-nong-ngoc-dung/|200 · cho phép · index, follow|Tự trỏ|Chọn món sáng ở Long Phước theo khẩu vị &#124; Ngọc Dung|Chọn món sáng tại Ngọc Dung, Long Phước theo sở thích của bạn. So sánh bánh cuốn, bún chả Hà Nội và hai lựa chọn bún mọc trước khi ghé quán.|Sáng nay chọn bánh cuốn, bún chả hay bún mọc?|BreadcrumbList + Article|5|2|
|[U18](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/so-sanh-bun-moc-cu-cai-va-suon-non/) /tin-tuc/so-sanh-bun-moc-cu-cai-va-suon-non/|200 · cho phép · index, follow|Tự trỏ|Bún mọc củ cải hay sườn non? So sánh hai tô &#124; Ngọc Dung|So sánh bún mọc chả củ cải trắng và bún mọc sườn non tại Ngọc Dung, Long Phước. Xem phần ăn kèm và chênh lệch giá để chọn tô hợp khẩu vị.|Bún mọc củ cải và sườn non khác nhau thế nào?|BreadcrumbList + Article|4|2|

### Biến thể và lỗi

- [HTTP gốc](http://banh-cuon-nong-ngoc-dung.vercel.app/) → 308 HTTPS. Cả 17 đường dẫn con khi bỏ dấu / cuối đều trả 308 về đường dẫn có /. Ví dụ [bỏ dấu cuối](https://banh-cuon-nong-ngoc-dung.vercel.app/thuc-don) → /thuc-don/. vercel.json:2.
- [index.html](https://banh-cuon-nong-ngoc-dung.vercel.app/index.html), [thực đơn/index.html](https://banh-cuon-nong-ngoc-dung.vercel.app/thuc-don/index.html) và [mẫu UTM](https://banh-cuon-nong-ngoc-dung.vercel.app/?utm_source=seo_v3) cùng trả 200 với canonical sạch. Hai alias HTML giữ đúng H1 sau JS. Đây là biến thể truy cập được, chưa có bằng chứng bị index trùng. Giữ canonical, chỉ xem xét chuyển hướng alias khi có nhu cầu, bảo toàn tham số hữu ích. [Tín hiệu canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), src/data/seoRoutes.js:18–29.
- [Đường dẫn lạ](https://banh-cuon-nong-ngoc-dung.vercel.app/kiem-tra-seo-v3-khong-ton-tai/) trả **404**, noindex, follow, không canonical, không schema và vắng trong sitemap. [Tệp 404 trực tiếp](https://banh-cuon-nong-ngoc-dung.vercel.app/404.html) trả 200 nhưng noindex, follow. Không suy từ tệp này rằng URL sai trả 200.

### HTML, JS và dữ liệu cấu trúc

ĐÃ XÁC MINH · Đối chiếu DOMParser của nội dung phản hồi với DOM sau JS ở 390px cho cả 19 URL. Khớp văn bản main đã chuẩn hóa khoảng trắng, nhãn và href của a, H1–H4, src/alt ảnh và meta OG. 18 title, 18 H1, 18 mô tả riêng, một H1/trang, không nhảy cấp đi xuống trong H1–H4. og:url trùng canonical. Mười đường dẫn tệp ảnh riêng trong img src và og:image đều GET thành công. Không có img thiếu thuộc tính alt. Không khẳng định mọi mô tả ảnh tối ưu. Hai ảnh liên quan U07 chưa xong sau 500 ms, kiểm lại sau decode còn 0 ảnh hỏng. Không thấy ngoại lệ hoặc cảnh báo hydration, console chỉ ghi 404 dự kiến. scripts/prerender.mjs:37–104,134–191 và src/main.jsx:12–18.

|Đối chiếu|Kết quả kiểm|
|---|---|
|U01, U05 · Restaurant|Cùng @id kết thúc /#restaurant, khớp tên, số +84388506360, địa chỉ 353D, đủ 7 ngày và 05:00–10:30. hasMap và sameAs trỏ Maps và Zalo. Thiếu liên kết hasMenu trực tiếp trong đối tượng, có thể bổ sung sau duyệt. Không nhân đôi LocalBusiness. src/data/seoRoutes.js:183–215.|
|U02 · Menu|MenuSection chứa 9 MenuItem và Offer VND. Bánh cuốn/bánh ướt nóng, bún chả Hà Nội và bún mọc chả củ cải trắng mỗi món 30.000đ, bún mọc sườn non 40.000đ. Bốn dòng không đặt đơn vị ngoài dữ liệu. Cùng giá trên U01 và U02. src/data/menu.js:4–66.|
|U02, U03 · Đơn vị|Bánh cuốn 60.000đ/1 ký, bánh ướt 50.000đ/1 ký, chả thêm 3.000đ/1 miếng, chả lụa và chả quế chiên 90.000đ/1 cây nửa ký. Khớp UI và 5 UnitPriceSpecification trên U02. U03 OfferCatalog chỉ có 2 giá bánh, dùng Product lồng trong itemOffered, món thêm hiện riêng. Không mở rộng Product. src/data/seoRoutes.js:9–16,262–291.|
|U02–U18 · BreadcrumbList|Có trên cả 17 trang con. U04 còn có CollectionPage. src/data/seoRoutes.js:218–231,292–308.|
|U06–U18 · Article|13 headline khớp H1, URL khớp canonical, datePublished khớp time đầu. U06–U15 ngày 30/12/2026, U16–U18 lần lượt 29, 28, 27/12. dateModified cả 13 là 30/12/2026. src/pages/NewsDetailPage.jsx:44–58 và src/data/seoRoutes.js:310–333.|

Đã đối chiếu cấu trúc với [MenuItem](https://schema.org/MenuItem) và [đơn vị giá](https://schema.org/UnitPriceSpecification). **CHƯA XÁC MINH** bằng trình kiểm Schema.org ngoài hoặc báo cáo kết quả nâng cao trong tài khoản. Hợp kiểu dữ liệu không bảo đảm có kết quả đặc biệt. Áp dụng [điều kiện Google](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [nhà hàng](https://developers.google.com/search/docs/appearance/structured-data/local-business) và [bài viết](https://developers.google.com/search/docs/appearance/structured-data/article). Không thêm đánh giá, sao hay FAQ để tìm cách lấy tính năng hiển thị.

## Hiệu năng mobile trên production

ĐÃ XÁC MINH · Lighthouse 12.4.0, Chrome headless, mobile mô phỏng mặc định, 3 vòng luân phiên mỗi URL, không chặn Maps, chờ tải tối đa 18 giây, ngưỡng yên mạng và CPU 500 ms. Một số lượt song song với kiểm trình duyệt. Trung vị theo từng cột, transferSize từng loại tài nguyên trên tất cả khung, kB thập phân, không gồm HTML. CSS 0 là không có transfer stylesheet riêng, CSS nội tuyến vẫn có dung lượng. Phần tử LCP do PerformanceObserver ở lượt riêng 390×844, không gán cho mọi lượt Lighthouse.

|Trang|Điểm|Ba LCP (s)|LCP giữa (s)|CLS|Lớp phần tử LCP|JS|CSS|Ảnh|Font|
|---|---:|---|---:|---:|---|---:|---:|---:|---:|
|[U01](https://banh-cuon-nong-ngoc-dung.vercel.app/)|99|1.856 / 2.305 / 1.608|1.856|0.00005|hero-showcase__img|545.5|0.0|246.8|68.0|
|[U02](https://banh-cuon-nong-ngoc-dung.vercel.app/thuc-don/)|99|1.636 / 3.038 / 2.107|2.107|0.00486|menu-dish-card__image|90.1|0.0|202.9|68.0|
|[U03](https://banh-cuon-nong-ngoc-dung.vercel.app/banh-cuon-ky/)|100|0.937 / 1.809 / 0.939|0.939|0.00106|page-hero__title|90.0|9.7|115.5|68.1|
|[U04](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/)|100|1.229 / 1.600 / 1.103|1.229|0.00954|news-card__excerpt|90.0|9.7|171.4|68.0|
|[U05](https://banh-cuon-nong-ngoc-dung.vercel.app/lien-he/)|100|1.309 / 1.311 / 1.046|1.309|0.00007|contact-info-item__value contact-info-item__value--address|556.6|9.7|7.7|68.4|
|[U06](https://banh-cuon-nong-ngoc-dung.vercel.app/tin-tuc/an-sang-long-phuoc-tu-5-gio/)|100|1.327 / 1.204 / 1.784|1.327|0.01888|article-header__cover-img|90.0|0.0|75.7|68.1|

- [Ngưỡng thực địa p75](https://web.dev/articles/vitals) LCP ≤2,5 s, CLS ≤0,1, INP ≤200 ms. Sáu trung vị lab đạt hai mốc đầu. U02 có một lượt 3,038 s. JS chính khoảng 90 kB truyền. U05 thấy maps.googleapis.com và maps.gstatic.com, U01 có iframe lazy và tổng JS dao động theo lượt đo. Không quy mọi byte ngoài bundle cho iframe nếu chưa tách theo host. src/components/GoogleMapEmbed.jsx:3–17. Đo tải ban đầu và khi cuộn tới bản đồ riêng.
- Thử chạm mô phỏng Chrome 390×844, giảm chuyển động, không hãm CPU, web-vitals có sẵn, một phiên mỗi trang. Mở/đóng menu rồi chọn bốn món U01 cho giá trị cuối 48 ms. U06 chỉ mở/đóng menu 40 ms. Không thay INP bằng TBT. **INP p75 thực địa và kết luận Core Web Vitals CHƯA XÁC MINH**. Cần báo cáo mobile 28 ngày, tách URL và origin theo [PSI](https://developers.google.com/speed/docs/insights/v5/about).

## Khách dùng điện thoại

- ĐÃ XÁC MINH · 19 URL × 320×640, 390×844, 768×1024, 1024×768 và 1440×900. Không có scrollWidth lớn hơn clientWidth hoặc a/button hiển thị nhỏ hơn 44×44 trong phép đo. U01 ở hai cỡ hẹp có giá, giờ, địa chỉ, Gọi, Xem thực đơn, Zalo và Chỉ đường ngay đầu. U02 thấy bốn mức giá nhanh, U05 có ba đích. Không phát hiện giá mất khỏi màn đầu U01. Kiểm hình học không thay thế thử với khách.
- U01 một chạm đến #thuc-don hoặc từng đích liên hệ. Mở /thuc-don/ qua menu mobile là hai chạm, hoặc một sau cuộn tới link. U06 một chạm Gọi ngay đầu, Zalo và Maps một sau cuộn, thực đơn hai qua menu hoặc một sau cuộn tới link. U07, U08, U09, U10 cũng có CTA thực đơn một chạm ở đầu. Không tính cuộn, hộp thoại hệ điều hành hay hoàn thành đơn. src/sections/HeroSection.jsx:29–44, SiteHeader.jsx:125–152, src/pages/NewsDetailPage.jsx:54–58,129–137.
- U01 ở y=930, 2754 có thanh ba nút. Tại y=3412 có ba nút trong luồng. U06 y=1735 thấy đồng thời ba nút trong bài và thanh dưới, tâm cả sáu bấm được. **ĐỀ XUẤT** giảm lặp nếu thử người dùng xác nhận khó chọn, giữ lối liên hệ. Không thấy che cố định ở các điểm mẫu. CHƯA XÁC MINH mọi vị trí cuộn và ứng dụng đích trên máy thật. Cả 18 HTML có đúng tel, Zalo, Maps đã duyệt. Không gọi, nhắn hay gửi dữ liệu khách thử.

**ĐÃ XÁC MINH** · Ngày 30/12/2026, npm run lint hoàn tất không báo lỗi. npm run build trong bản sao tạm dùng các phụ thuộc có sẵn trả mã 0, gồm prerender và kiểm SEO với 0 lỗi, 0 cảnh báo (package.json:7–15). Bản sao đã được dọn, giữ nguyên dist của dự án. Kiểm tra này không xác nhận trạng thái index của Google.

## Ba việc đầu tiên

1. Chủ quán lưu mốc GBP, đối chiếu số nhà và ghim ngay tại cửa.
2. Xác minh lịch tuần và đề nghị chỉnh hai sai lệch trên hồ sơ hiện hữu sau duyệt.
3. Xuất Search Console và chốt cách đếm bốn hành động trước các sửa đổi khác.

Còn thiếu quyền và xuất liệu GBP, GSC, Bing, đo hành động, p75, ảnh thực địa và kết quả đến quán. [Kế hoạch đo](seo_90_day_plan.md) quy định cách lấy. Dừng chờ duyệt.
