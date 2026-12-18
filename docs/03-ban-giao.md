# 03 · Duyệt, xuất bản và tiếp tục

## Ba lượt duyệt

**Xem như người lần đầu** — Phát từ đầu không dừng. Ghi mã đầu tiên khiến người xem phải đoán chuyện gì vừa xảy ra. Hỏi luật thế giới là gì, ai đang đợi ai, nhân vật đã đánh mất điều gì và vì sao câu cuối có ý nghĩa. Nếu câu trả lời yếu, ưu tiên sửa cảnh đặt vấn đề, chuỗi nguyên nhân hoặc phản ứng.

**Xem tắt tiếng** — Kiểm tra nhận ra Mực, hướng nhìn của nhân vật phụ, chuyển trạng thái, số dư, đạo cụ và chữ trên màn hình nhỏ. Rà từng khung quanh điểm chạm sàn, đạp chân, hãm đà, cầm và buông vật. Xem thêm cảnh trước và sau nếu sửa một cảnh. Nếu sửa mã chung, kiểm tra các cảnh khác dùng cùng hàm.

**Nghe và xem ở tốc độ thật** — Lời rõ, không cắt âm cuối. Nhắm mắt phân biệt thành công, thất bại hoặc đổi trạng thái. So đoạn yên nhất với đoạn dồn dập nhất ở cùng âm lượng. Kiểm tra âm thanh vừa chạm vật, khoảng lặng trước cú lật và hình cuối sau khi phụ đề tắt.

| Điều kiện | Bằng chứng ghi vào sổ |
|---|---|
| Nguồn đúng phiên bản | Tệp kịch bản chuẩn, mã đã sửa, mốc khóa, câu cuối |
| Dựng khớp | Số cảnh, số đoạn, số khung / 30, thời lượng, nhãn đầu và cuối, SRT |
| Kiểm tra tự động | Kết quả npm run check và node tools/check.mjs --all. Ghi thêm kiểm tra riêng của tập nếu có. |
| Kiểm tra thủ công | Ghi đoạn thực sự đã xem, đã nghe, lỗi còn lại. Kiểm tra khung hợp lệ không chứng minh diễn xuất tự nhiên. |
| Giao | Liên kết xem thử, lệnh xuất cho chủ kênh, phần chưa duyệt, việc kế tiếp |

## Thumbnail và mô tả khi được yêu cầu

Làm năm phương án đơn giản, mỗi ảnh đặt một câu hỏi khác nhau. Ví dụ một vật bất thường, nét mặt trái với hoàn cảnh, chênh lệch kích thước, hai lựa chọn hoặc một con số bí ẩn. Chọn chi tiết có thật trong tập. Khung ngang 16:9, một điểm nhìn chính, ít chữ và tương phản rõ. Thu nhỏ đến cỡ điện thoại và thử che tựa. Nếu đã đoán được bí mật hoặc phải đọc đoạn giải thích mới hiểu ảnh, làm lại. Lưu bản chỉnh sửa, ảnh sử dụng và bảng xem chung trong thumbnails/ của tập.

Viết hai tệp mo-ta-video-vi.txt và mo-ta-video-en.txt. Dùng một câu hỏi mở, một tình huống gây cười và một điều bỏ ngỏ. Dịch tự nhiên theo ngữ cảnh, giữ chính xác tên nhân vật, con số và cơ chế. Để câu hỏi thảo luận ở mô tả hoặc bình luận ghim. Không tiết lộ cú lật. Watermark là tài sản riêng cho kênh, không tự ghép vào cuối phim.

## Lệnh dành cho chủ kênh

Chạy trong thư mục tập. Các lệnh dưới đây **có xuất video**. Theo thói quen hiện tại, Codex dừng sau xem thử và kiểm tra.

| Nhu cầu | Lệnh | Kết quả trong khung tập mới |
|---|---|---|
| Một cảnh | `npm run scene -- 02` | out/canh-02.mp4 |
| Toàn bộ | `npm run build` | out/tap-moi.mp4 |

Khi cần đổi tên tệp xuất, sửa đường dẫn trong package.json và tên SRT trong tools/prepare.mjs rồi cập nhật hướng dẫn tập. Riêng tập 03 có tên và lệnh khác, xem [README của V3](../tham-khao/vay-thoi-gian/v3/README.md).

## Chuyển cửa sổ lần tiếp theo

1. Chốt tệp chuẩn. Ghi lần sửa gần nhất, lý do, mã cảnh, kết quả và một việc kế tiếp vào BAN-GIAO.md của tập. Ghi cả việc chủ kênh chưa duyệt.
2. Gắn liên kết đến tập ở [sổ root](../BAN-GIAO.md). Khi có thay đổi quy tắc chung, ghi điều kiện áp dụng và một ví dụ ở [AGENTS.md](../AGENTS.md). Thông số riêng để trong sổ của tập.
3. Mở lại thư mục gốc có AGENTS.md. Khi đổi máy, chép cả tap/, voice/, các bản vẽ, nguồn âm thanh bổ sung và tài liệu. Có thể tạo lại node_modules, bộ nhớ đệm HyperFrames và assets sinh tự động. Giữ bản xuất nếu cần lưu trữ. Tránh chia sẻ khóa, tài khoản và tệp môi trường riêng.
4. Dùng câu “Đọc AGENTS.md và BAN-GIAO.md ở root, mở đúng tập đang làm rồi tiếp tục từ việc kế tiếp. Không render.” Nếu điều đã chốt và yêu cầu mới khác nhau, cập nhật sổ theo yêu cầu mới.

<a id="tai-nguyen"></a>
## Tài nguyên

- [Mực bản phác thảo](../tham-khao/nguoi-que/svg/03-muc.svg) · [Nhóm bạn](../tham-khao/ban-cua-muc/5-ban-cua-muc.png) · [Giới thiệu kênh](../tham-khao/vu-tru-muc/mo-ta-kenh.txt) · [Watermark](../tham-khao/vu-tru-muc/watermark-vu-tru-muc.png)
- [Thumbnail tập 01](../tham-khao/what-if/thumbnails/5-mau-HP.png) · [Tập 02](../tham-khao/ban-sao-song-ho/thumbnails/5-mau-BS.png) · [Tập 03](../tham-khao/vay-thoi-gian/thumbnails/5-mau-VT.png). Đây là ví dụ bố cục từ lúc thiết kế. Kiểm tra lại con số với kịch bản cuối trước khi dùng.
- [Mô tả Việt](../tham-khao/ban-sao-song-ho/mo-ta-video-vi.txt) · [Mô tả Anh](../tham-khao/ban-sao-song-ho/mo-ta-video-en.txt) · [Mẫu chuẩn bị xuất bản](../mau/xuat-ban.md)
- [SRT đã chốt tập 03](../tham-khao/vay-thoi-gian/loi-v3.srt) · [Mã chạy cảnh 10 tập 01](../tham-khao/what-if/scenes/10.js). Tập 01 và 02 là trích đoạn tham khảo. Tập 03 có nguồn dựng đầy đủ để tạo lại bản xem thử sau cài đặt.
