# Vũ Trụ Mực 03 · Ba về rồi

Bản HyperFrames 0.10.41 theo [kịch bản V3](../kich-ban-v3.md). 13 cảnh, 120 đoạn, 1920 × 1080, 30 fps. Bản đọc Hải Đăng giữ tốc độ tự nhiên. Bản dựng dài **04:41.533** sau khi căn theo từng câu.

## Xem trước

Mở [xem-thu.html](xem-thu.html) trong Chrome. Bấm **Xem 43 giây** để phát cảnh 11 và 12 tới đầu cảnh 13. Dùng phím cách để phát hoặc dừng, ← → để lùi hoặc tiến một hình. Chọn cảnh và bấm vào câu bên dưới hình để xem đúng đoạn. Có thể bật **Lặp cảnh** và **Chép mã đoạn** khi cần sửa.

| Mã | Bắt đầu | Xem cảnh | Hình | Lời và tiếng |
|---|---|---|---|---|
| 01 | 00:00.000 | [Ba có ăn hành không?](xem-thu.html#01.01) | [JS](scenes/01.js) | [JSON](scenes/01.json) |
| 02 | 00:09.933 | [Cái nút bên cạnh chữ báo lại](xem-thu.html#02.01) | [JS](scenes/02.js) | [JSON](scenes/02.json) |
| 03 | 00:23.167 | [Thêm tí nữa](xem-thu.html#03.01) | [JS](scenes/03.js) | [JSON](scenes/03.json) |
| 04 | 00:39.867 | [Có mười lăm phút thôi mà](xem-thu.html#04.01) | [JS](scenes/04.js) | [JSON](scenes/04.json) |
| 05 | 00:59.467 | [Lễ cưới · Hai cái siết tay](xem-thu.html#05.01) | [JS](scenes/05.js) | [JSON](scenes/05.json) |
| 06 | 01:25.167 | [Lần thu thứ hai · Tiếng khóc đầu tiên](xem-thu.html#06.01) | [JS](scenes/06.js) | [JSON](scenes/06.json) |
| 07 | 01:43.933 | [Sinh nhật năm tuổi · Cây nến để dành](xem-thu.html#07.01) | [JS](scenes/07.js) | [JSON](scenes/07.json) |
| 08 | 02:07.900 | [Lớp Một và lần đầu được hát chính](xem-thu.html#08.01) | [JS](scenes/08.js) | [JSON](scenes/08.json) |
| 09 | 02:59.767 | [Bốn tiếng cuối · Ca trực đêm](xem-thu.html#09.01) | [JS](scenes/09.js) | [JSON](scenes/09.json) |
| 10 | 03:13.767 | [Mười một lần](xem-thu.html#10.01) | [JS](scenes/10.js) | [JSON](scenes/10.json) |
| 11 | 03:24.933 | [Bà cũng sợ](xem-thu.html#11.01) | [JS](scenes/11.js) | [JSON](scenes/11.json) |
| 12 | 03:47.933 | [Lần thứ mười hai](xem-thu.html#12.01) | [JS](scenes/12.js) | [JSON](scenes/12.json) |
| 13 | 04:07.933 | [Lần này ba nghe](xem-thu.html#13.01) | [JS](scenes/13.js) | [JSON](scenes/13.json) |

## Chạy lệnh trong thư mục vay-thoi-gian/v3

| Lệnh | Kết quả |
|---|---|
| `npm run build` | Xuất toàn tập vào `out/vay-thoi-gian-v3.mp4` |
| `npm run scene -- 05` | Xuất cảnh 05. Đổi số từ 01 đến 13 để chọn cảnh |
| `npm run climax` | Xuất riêng `out/cao-trao-43s-v3.mp4` |
| `npm run check` | Cập nhật bản xem thử, phụ đề và kiểm tra HyperFrames |
| `npm run audio && npm run check` | Áp dụng thay đổi lời, thời lượng và hiệu ứng |
| `node tools/check.mjs --all` | Kiểm tra toàn bộ khung hình, không xuất video |

Phụ đề có trên hình và có [tệp SRT](../loi-v3.srt) riêng. Bản này kèm WAV. Chạy `npm ci`, `npm run audio` rồi `npm run check` để tạo trang xem thử. Ở máy mới, cài Node từ 22.19, FFmpeg, Python có NumPy, chạy `npm ci` và `npm run setup:browser`. Đổi lời cần VieNeu ONNX với giọng Hải Đăng. Đặt WHATIF_PYTHON nếu môi trường khác ~/Tools/VieNeu-TTS/.venv/bin/python.

## Chỉnh từng cảnh

Trong JSON, text là phụ đề, read là cách đọc riêng nếu có. Khi sửa lời nhớ cập nhật cả read. frames là thời lượng dựng, motionFrames là thời lượng gốc cho động tác và fx. captionFrames cho phép ẩn chữ trong khoảng lặng. Chỉnh hình trong JS tương ứng. Chương trình tự tạo assets/film.js.

- [Bộ đếm](src/family.js) giữ nhãn AUTO và số nợ đồng bộ với Mực. 96 lần vay 15 phút tạo thành 24 giờ. Sau lễ cưới, ngày sinh, sinh nhật năm tuổi, ngày vào lớp Một, lần khoe tin vui và đêm ở viện, số dư lần lượt là 20, 16, 12, 8, 4 và 0 giờ.
- Cảnh 08 có hai mốc riêng. [Ngày nhập học](xem-thu.html#08.01) bắt đầu lúc 02:07.900. [Tin được hát chính](xem-thu.html#08.10) bắt đầu lúc 02:29.467. Đối chiếu [Bông đổi ghế](xem-thu.html#08.16) với [ba xin nghe lại](xem-thu.html#13.13).
- [Phòng bệnh](scenes/09.js) dùng chung cho các cảnh cuối. Giữ 690 khung ở cảnh 11 và 600 khung ở cảnh 12. Đồng hồ đếm từ 43 đến 1. Câu 12.06 bắt đầu ở giây 41,5. Đồng hồ qua 0 ở 13.01.
- [Bản phối](tools/mix.py) dùng hai nốt đi lên khi vay, hai nốt đi xuống khi thu và hơi hít vào lúc tỉnh. Cảnh 11–12 tắt nhạc nền. Đoạn hát cuối dùng lời đọc, giai điệu và tiếng ngân tổng hợp.
