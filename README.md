# Vũ Trụ Mực · Bắt đầu ở thư mục mới

Bộ này dùng để tiếp tục kênh trong một cửa sổ Codex mới. Có thể viết ngay mà không cần cài phần mềm. Để dựng phim, dùng thư mục **khung** làm mẫu qua lệnh tạo tập. Bản tham khảo cuối cùng là **Vay thời gian V3**.

## Mở lần đầu

1. Giải nén một lần vào nơi muốn làm việc. Mở **chính thư mục có AGENTS.md, BAN-GIAO.md và tao-tap.mjs** bằng Codex. Nếu đang xem bản gốc trong vid1, có thể chép cả thư mục bo-khoi-dau sang chỗ mới. Không cần mang vid0 hay vid1 theo.
2. Dán câu dưới đây vào cửa sổ mới. Thay câu cuối nếu đã có đề tài. Codex đọc được các tệp khi mở đúng thư mục.
3. Mỗi lần kết thúc công việc, lưu trạng thái vào sổ bàn giao. Lần sau chỉ cần mở lại cùng thư mục và dùng câu lệnh tiếp tục.

> Đọc AGENTS.md, BAN-GIAO.md và README.md ở root. Làm theo tài liệu tương ứng trong docs. Đây là kênh Vũ Trụ Mực. Nếu có tập đang làm thì tiếp tục đúng việc kế tiếp đã ghi. Nếu chưa có, đọc tham-khao/sample-story.txt và kịch bản V3 rồi gợi ý 10 chủ đề mới cho tập 04, ghi rõ cú lật để tôi chọn. Không render video.

**Khi có sẵn ý tưởng**

> Đọc quy tắc và sổ bàn giao ở root. Tạo tập mới với đề tài […]. Trước tiên viết kịch bản tiếng Việt theo mẫu, chia mã từng cảnh, có hài, cài chi tiết sớm và gợi lại bằng hành động ở kết. Lưu trong tap/. Chưa dựng video.

**Khi kịch bản đã duyệt**

> Dùng bản kịch bản đã duyệt trong thư mục tập đang làm. Dựng HyperFrames theo docs/02-dung-phim.md. Dùng giọng Hải Đăng, rà lại mã cảnh, khớp tiếng và chuyển động, tạo trang xem thử cùng SRT. Không xuất video. Ghi kết quả và bước tiếp vào sổ bàn giao.

**Khi sửa một cảnh**

> Tiếp tục theo BAN-GIAO.md. Sửa đoạn [NN.MM] để […]. Giữ những mốc đã khóa. Xem cả trước và sau điểm cắt. Cập nhật các tệp bị ảnh hưởng, kiểm tra rồi ghi lại phần sửa. Không render.

## Tìm đúng tài liệu

| Cần làm gì | Mở tệp |
|---|---|
| Nắm nguyên tắc xuyên suốt và điều đã chốt | [AGENTS.md](AGENTS.md) · [BAN-GIAO.md](BAN-GIAO.md) |
| Chọn chủ đề, viết thoại, tạo bất ngờ và cảm xúc | [01 · Kể chuyện](docs/01-ke-chuyen.md) · [Mẫu kịch bản](mau/kich-ban.md) |
| Dựng, sửa cảnh, giọng đọc, chuyển động và âm thanh | [02 · Dựng phim](docs/02-dung-phim.md) |
| Rà chất lượng, chuẩn bị thumbnail, mô tả, chuyển cửa sổ | [03 · Bàn giao](docs/03-ban-giao.md) · [Mẫu sổ](mau/BAN-GIAO.md) |
| Mở ví dụ | [Hai cảnh mẫu](khung/xem-thu.html) · [Kịch bản V3](tham-khao/vay-thoi-gian/kich-ban-v3.md) · [Mục lục tài nguyên](docs/03-ban-giao.md#tai-nguyen) |

## Khởi tạo tập khi đã có tên

Chạy từ root. Có thể để Codex thực hiện. Chọn tên thư mục ngắn, chữ thường không dấu, số và gạch nối. Lệnh dừng nếu tên đã có. Ví dụ dưới đây chỉ để thử, không ấn định chủ đề.

```bash
node tao-tap.mjs buc-thu-ngay-mai
cd tap/buc-thu-ngay-mai
npm ci
npm run audio
npm run check
node tools/check.mjs --all
```

Mở xem-thu.html bằng Chrome. Ban đầu có **hai cảnh đối thoại mẫu dài 5,433 giây**. Thay cả JS và JSON của hai cảnh khi dựng truyện thật. Đổi tiêu đề trong hai tệp HTML cho đúng tập. Ghi đường dẫn tập vào BAN-GIAO.md ở root. Đã có thư mục tập thì mở tiếp thư mục đó, không chạy lại lệnh tạo. Các lệnh trên không xuất MP4.

**Mang sang máy khác** — Bộ này kèm mã nguồn, tệp khóa npm và tiếng mẫu. Node, Chrome, FFmpeg, Python, môi trường VieNeu và trọng số giọng đọc được cài riêng trên máy. Bản ZIP là ảnh chụp lúc bàn giao. Sau khi có tập mới, hãy chuyển cả thư mục đang làm gồm tap/ và hai sổ bàn giao. Bản ZIP ban đầu không tự cập nhật.
