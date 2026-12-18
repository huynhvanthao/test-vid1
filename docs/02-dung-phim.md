# 02 · Dựng và sửa tập HyperFrames

## Chuẩn bị

Làm theo [cách tạo tập](../README.md). Dùng thư mục tap/ten-tap làm thư mục chạy lệnh. Hai cảnh thử chỉ để kiểm tra hình, giọng, phụ đề và thao tác chuyển cảnh. Giữ bản mẫu trong khung/ nguyên vẹn.

| Thành phần | Thiết lập |
|---|---|
| Dựng | HyperFrames 0.10.41, GSAP 3.15.1, Node ≥ 22.19 theo package.json. Bộ đã thử với Node 24.14.1. Chạy `npm ci` lần đầu ở từng tập. |
| Xem thử | Chrome, mở trực tiếp xem-thu.html sau khi tạo dữ liệu. Không cần máy chủ. Nếu cần trình duyệt cho HyperFrames, có lệnh `npm run setup:browser`. |
| Âm thanh có sẵn | Python với NumPy. Lời được lưu trong voice/. Bản mẫu có hai câu. Bản tham khảo V3 có những WAV đang được dùng. |
| Câu mới | Trên máy gốc, Python 3.12.16, NumPy 2.3.4, vieneu 3.8.7, onnxruntime 1.24.4. VieNeu dùng backend ONNX và giọng Hải Đăng. |
| Xuất cuối | Cài FFmpeg trên máy xuất. Chỉ xuất khi chủ kênh yêu cầu. |

Kiểm tra môi trường thực tế trên máy hiện tại bằng lệnh dưới đây. Nếu dùng Python khác, thay đường dẫn trong dòng đầu. tools/audio.mjs tìm WHATIF_PYTHON trước, tiếp theo là đường dẫn dưới, cuối cùng là python3.

```bash
export WHATIF_PYTHON="$HOME/Tools/VieNeu-TTS/.venv/bin/python"
node -v
"$WHATIF_PYTHON" -c 'import numpy, vieneu, onnxruntime; print(numpy.__version__)'
ffmpeg -version
```

Trên máy khác, môi trường Python phải có NumPy để phối lại WAV. Muốn sinh lời mới cần cả VieNeu, mô hình ONNX và giọng Hải Đăng. tools/voice.py mặc định dùng HF_HUB_OFFLINE=1. Nếu thiếu mô hình, chuẩn bị bộ nhớ đệm của VieNeu trên máy đó trước. Trong môi trường cho phép tải mô hình, có thể thử `HF_HUB_OFFLINE=0 npm run audio` sau khi cài VieNeu. Không tự thay giọng khi thiếu mô hình. Giữ lại WAV cũ và ghi rõ câu nào chưa tạo được. Tệp cài và trọng số mô hình không đi kèm bộ này.

## Bản đồ mã nguồn

| Sửa gì | Sửa ở đâu |
|---|---|
| Lời và thời gian | scenes/NN.json, mỗi cảnh một tệp. tools/story.mjs tính mã và thời gian. |
| Khung hình | scenes/NN.js đăng ký directors['NN']. Vẽ từ thời gian hiện tại, tua về cùng mốc phải ra cùng hình. |
| Hình nhân vật và chuyển động | src/art.js định nghĩa màu, đầu, biểu cảm. src/motion.js xử lý cơ thể, tay chân, quỹ đạo. |
| Không gian | src/stage.js điều khiển ống kính. src/sets.js và src/edit.js chứa phông, ghế, vật dụng. src/family.js có overlay, accents và mốc starts. |
| Phụ đề, chọn nhịp hình | src/play.js. tools/prepare.mjs ghép mã theo thứ tự trong danh sách files. Thêm tệp dùng chung thì đăng ký tại đây. src/book.js là ví dụ đạo cụ lưu lại, không được nạp mặc định. |
| Tiếng | tools/audio.mjs gọi voice.py khi thiếu WAV rồi chạy mix.py. tools/player.js cấp âm thanh cho bản xem thử. |
| Xem và xuất | xem-thu.html dành cho duyệt. index.html là đầu vào HyperFrames. Giữ data-composition-id và khóa window.__timelines trùng nhau. |
| Tệp sinh tự động | assets/film.js, assets/mix.wav, assets/preview-audio.js, assets/gsap.min.js và out/tap-moi.srt. Sửa nguồn rồi chạy lại lệnh, tránh chỉnh tay tệp sinh. |

## Viết một cảnh

Đánh số JSON liên tục 01–99. Chỉ đặt tệp JSON của cảnh trong scenes/. Tên tệp, id, mã shot và khóa directors phải đồng bộ. Mã NN.MM được tính từ số cảnh và thứ tự trong beats. Khi đã giao bản duyệt, ưu tiên sửa trong đoạn hiện có. Nếu thêm giữa danh sách, cập nhật các mã bị dịch trong JS, ghi chú, liên kết và kiểm tra.

Ví dụ thêm cảnh 03 vào hai cảnh thử. Tạo scenes/03.json như sau.

```json
{
  "id": "03",
  "title": "Chạy tới",
  "bpm": 132,
  "beats": [
    {
      "shot": "03.01",
      "role": "Mực",
      "text": "Con kể lại cho ba nghe một lần nữa nha.",
      "frames": 135,
      "fx": ["paper@0.2"]
    }
  ]
}
```

Tạo scenes/03.js tương ứng. Ví dụ để thử giọng và chuyển động. Khi viết cảnh thật, chọn hiệu ứng đúng vật trong khung.

```js
directors['03'] = ({t}) => shot('home',
  actor('muc', 0, 562, {
    route: travel(t, 0, 2, 240, 684, 6, true),
    talk: true,
    mood: 'smile'
  })
)
```

- **text** là lời trên phụ đề. **read** tùy chọn để sửa phát âm, ngắt câu, đọc số. Khi đổi text phải rà read. **role** ghi người nói. Khung dùng một giọng Hải Đăng cho tất cả vai. Dùng cách diễn, ngữ điệu và phản ứng để phân biệt. Chỉ dẫn hình không đưa vào text.
- **frames** là số khung dựng thực. 30 khung bằng một giây. **motionFrames** mặc định bằng frames. Giữ số khung động tác gốc khi căn lại độ dài đoạn. **captionFrames** nằm từ 0 đến frames, phù hợp cho khoảng lặng cuối câu. Để im sau lời, tăng frames và giữ captionFrames ngắn hơn. Một đoạn hoàn toàn im cần xử lý riêng luồng WAV và phụ đề vì khung hiện yêu cầu text.
- **fx** chứa tên hiệu ứng và độ trễ tính bằng giây trên thời gian động tác của đoạn. Mốc thật so với đầu đoạn bằng độ trễ × frames / motionFrames. Xem hàm fire trong mix.py. Các tên có sẵn gồm tap, shoe, knock, paper, cloth, ping, tick, pair và triple. Không gắn cùng tiếng cho hai kết quả trái ngược.
- **bpm** ở cấp cảnh điều khiển nhạc nền của khung. 0 hoặc bỏ trống để tắt. 30–240 để có nhạc, từ 130 chuyển sang tiết tấu nhanh. Dùng tai để chỉnh độ dày nhạc. Bản V3 tham khảo có bản phối riêng theo mã cảnh.
- Đối số trong hàm dựng gồm **s** là shot, **b** là dữ liệu câu, **t** là giây động tác trong cảnh, **u** là giây động tác trong câu, **p** là tiến độ đã làm mượt 0–1, **elapsed** là giây thật trong câu. Dùng elapsed hoặc thời gian toàn phim cho đồng hồ thật. Giữ hàm thuần theo mốc thời gian. Tránh cộng dồn vị trí theo số lần vẽ.

## Hình ảnh và chuyển động

Sân khấu SVG 1280 × 720, đầu ra 1920 × 1080, 30 fps. Giữ nền xanh đêm, đường nét rõ và phụ kiện nhận diện. Mực dùng mã muc, tai nghe xanh ngọc #29e6ca. Các màu nhấn gồm vàng #ffc667, hồng #ff769d, xanh #65caff, tím #b195ff. Có các mã chop, tach, dao, la, sao, linh, mom, bong. Xem [mẫu bạn của Mực](../tham-khao/ban-cua-muc/5-ban-cua-muc.png). Ưu tiên diện mạo trong khung dựng khi khác phác thảo ban đầu.

- Gọi shot(place, objects, zoom, x, y) để phông và nhân vật cùng hệ máy quay. Các phông có sẵn gồm home, cafe, park, school, gate, concert và ward. Hàm shot đã áp hệ số khoảng 0,79 ở góc rộng. Tránh thu nhỏ lần hai. Canh phần mặt và vật quan trọng khỏi vùng phụ đề phía dưới.
- actor(id,x,y,options) lấy mặt sàn thường ở y=562. Dùng dir=-1 để quay trái, sit=1 để ngồi, hand và left cho hai tay, hold cho vật, lean và tilt để nghiêng thân và đầu. Nhân vật phụ cần nhìn theo sự kiện, đổi nét mặt, dừng tay hoặc né chỗ. Chọn một phản ứng có lý do thay vì lắc đồng loạt.
- travel(t,start,duration,from,to,steps,run) tính quãng đường và pha bước. Truyền toàn bộ kết quả qua route. Giữ chân trụ đứng yên theo sàn, tay đánh ngược chân. Xem [quy tắc tiếp xúc](../AGENTS.md) trước khi thay bộ chuyển động. Nếu đạo cụ rời tay, chuyển từ tọa độ tay sang tọa độ cảnh ngay ở khung buông.
- Khi có chỉ số, ghi nhật ký biến cố theo mã đoạn rồi tính trạng thái từ thời gian hiện tại. Đặt nhãn cạnh chủ thể, kết hợp cử động mắt, màu, chữ và âm thanh chuyển trạng thái. Thử tua từ cuối về đầu. Xem ví dụ riêng của V3 trong [family.js](../tham-khao/vay-thoi-gian/v3/src/family.js).

## Căn tiếng, thời gian và sửa lỗi

1. Chạy `npm run audio`. Công cụ băm giọng và câu đọc để dùng lại WAV. Đổi câu sẽ phát sinh WAV tương ứng. Giữ nguyên tốc độ giọng. Đo thời lượng WAV rồi dành thêm khoảng thở. Bộ phối kiểm tra độ dài lời không vượt frames / 30 trừ 0,025 giây.
2. Nếu báo “Tăng frames”, tăng thời lượng đoạn hoặc rút câu. Nếu có đoạn khóa thời gian, cân lại trong cùng khoảng khóa. Không kéo giãn toàn tập. Chốt tổng bằng số khung nguyên. Ví dụ V3 có 690 + 600 = 1.290 khung. Bộ kiểm tra riêng của V3 còn xác nhận 1.032.000 mẫu ở 24 kHz. Tập mới có mốc khóa khác thì viết kiểm tra riêng trong tools/check.mjs.
3. Chạy `npm run check` rồi `node tools/check.mjs --all`. Nếu chỉ đổi hình, thường chỉ cần hai lệnh này. Nếu đổi lời, frames, fx, nhạc hoặc read thì phối lại trước. Giữ tệp WAV PCM mono 24 kHz, 16 bit để hình miệng và Web Audio khớp nhau.
4. Mở xem-thu.html, tải lại trang sau khi sửa. Dùng #NN.MM để nhảy tới câu, phím cách để phát hoặc dừng, ← → để rà từng hình, Lặp cảnh và Chép mã đoạn để phản hồi. Nếu hình cũ, kiểm tra đường dẫn tập và tải lại. Nếu không nghe, bấm Phát và kiểm tra assets/preview-audio.js.
5. Nếu có lỗi tên trùng, nhớ các tệp JS được ghép cùng phạm vi. Dùng tên riêng hoặc định nghĩa hàm ở trong hàm cảnh. Nếu chuyển cảnh bị giật, rà khung cuối của cảnh trước và khung đầu cảnh sau, hướng nhìn, bàn chân, tay và vật đang cầm.
