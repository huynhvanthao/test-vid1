# Quy tắc dựng video cho Vũ Trụ Mực

Áp dụng các nguyên tắc dưới đây khi làm tập mới hoặc sửa video. Dùng bản dựng nhanh của [tập Hạnh phúc](tham-khao/what-if/loi.md) làm mẫu tham khảo. Tập này rút từ 5 phút xuống 3 phút 44 giây, giữ đủ 133 câu thoại. Mỗi tập có thể dài ngắn khác nhau tùy câu chuyện.

## Cách làm việc trong cửa sổ mới

- Đọc [hướng dẫn](README.md), [bàn giao](BAN-GIAO.md) và tài liệu đúng giai đoạn. Nếu có tập đang làm, đọc thêm BAN-GIAO.md và kich-ban.md trong tập đó trước khi sửa. Khi có MCP codebase-memory, ưu tiên đồ thị đúng thư mục hiện tại để tìm mã. Lập chỉ mục nếu dự án chưa có. Khi cần tra cấu hình, văn bản hoặc khi kết quả thiếu, đọc tệp trực tiếp.
- Trả lời bằng tiếng Việt. Kênh **Vũ Trụ Mực**. Mực là người que đeo tai nghe xanh ngọc. Kể ngôi hai, hài tỉnh bơ, câu ngắn, hành động rõ. Giọng Hải Đăng qua VieNeu ONNX. Giữ hình 16:9, 1920 × 1080, 30 fps, HyperFrames. Ưu tiên yêu cầu cụ thể mới nhất của chủ kênh.
- Làm đúng giai đoạn được yêu cầu. Nếu đã chọn truyện, tiếp tục theo lựa chọn đó. Nếu chỉ xin ý tưởng thì dừng ở ý tưởng. Khi cần tạo tập, dùng `node tao-tap.mjs ten-tap`. Không sửa mẫu trong khung hoặc bản lưu tham khảo để làm tập mới.
- Tách từng cảnh JS và JSON. Giữ mã NN.MM khi sửa. Các số 13 cảnh, 96 lần vay, 43 giây, AUTO và tên nhân vật phụ trong tập 03 chỉ thuộc câu chuyện ấy. Không tự mang sang truyện mới. Tham khảo nhịp của sample-story, sáng tác tình huống và lời thoại mới.
- Mặc định chủ kênh tự xuất video. Được tạo WAV, SRT, trang xem thử và kiểm tra. Không chạy build, scene, climax hoặc lệnh render video nếu chưa được yêu cầu xuất. Không tự đăng tải. Khi giao, ghi rõ đường dẫn, mã cảnh, thời lượng, điều đã thử và phần chưa kiểm tra.
- Sau mỗi đợt làm việc, cập nhật BAN-GIAO.md của tập và mục đang làm ở root. Ghi quyết định đã chốt, phần chưa duyệt, bước kế tiếp cụ thể. Chỉ đưa bài học có thể dùng lại vào quy tắc chung.

## Xây dựng cảm xúc từ đầu đến cuối

- Trước khi chia cảnh, viết rõ nhân vật mong ai làm điều gì cho mình. Chọn một chi tiết có thể nhìn hoặc nghe thấy để thể hiện mong muốn ấy. Ghi mã cảnh cho ba lần xuất hiện quan trọng của chi tiết trong kịch bản, gồm lúc gieo, lúc hoàn cảnh thay đổi và lúc gợi lại ở kết phim.
- Gieo sớm bằng một việc đời thường có lý do ngay trong cảnh. Một câu đùa, thói quen hoặc cử chỉ riêng đủ để người xem nhớ. Giữ lại từ khóa, nhịp âm thanh hoặc góc máy đặc trưng. Để người xem tự khám phá ý nghĩa sâu hơn khi chi tiết trở lại.
- Mỗi lần lặp phải thay đổi điều người xem hiểu hoặc điều nhân vật làm. Trong [Vay thời gian](tham-khao/vay-thoi-gian/kich-ban-v3.md), câu hỏi về hành mở ra một bí ẩn, trở thành cách Bông thử xem ba đã tỉnh chưa, rồi câu đáp về cái tô báo hiệu ba đã về. Tập sau tự tìm chi tiết phù hợp với quan hệ và thế giới của tập đó.
- Khi câu chuyện có sự đánh đổi, cho thấy lợi ích nhỏ tích lũy thế nào rồi đặt cái giá vào một thời điểm không thể làm lại. Cho người xem biết nhân vật đã trông đợi điều gì trước khi lấy mất cơ hội ấy. Dùng một dấu vết cụ thể để thấy thời gian đã trôi qua, như khách đã về hết mà bàn tay cô dâu vẫn đỏ.
- Ở lại với người phải chờ sau khi biến cố xảy ra. Cho họ một việc tự làm khi người kia vắng mặt. Tăng dần cảm xúc qua thay đổi hành vi. Bông còn để dành nến cho ba, rồi tự buông tay vào lớp, cuối cùng tự đổi ghế để nói thay lời ba. Dành một nhịp cho khán giả thấy phản ứng trước khi chuyển cảnh.
- Ở cao trào, giảm lời kể và nhạc để tiếng động nhỏ, khoảng ngập ngừng và sự im lặng có chỗ phát huy. Đến đoạn kết, gợi lại lời nói hoặc bố cục cũ và thay đổi người đáp, hành động hoặc thời điểm đáp. Câu khen Bông từng tự nói giờ do chính ba nói. Để lựa chọn đó thể hiện sự thay đổi của nhân vật.
- Khi duyệt, xem liền cảnh gieo và cảnh kết. Kiểm tra xem khán giả có thể nhận ra chi tiết, hiểu vì sao lần này khác và cảm được điều nhân vật vừa làm cho người kia khi bỏ lời giải thích hay không. Nếu chưa rõ, sửa cảnh gieo hoặc phản ứng trước khi thêm lời bình.

## Khép phim

- Mặc định kết ở câu đáp, cử chỉ hoặc ánh nhìn cuối của câu chuyện. Giữ một nhịp ngắn cho phản ứng rồi cắt hoặc mờ dần theo nhịp cảnh. Không nối post-credit, màn hình logo, slogan đọc thành tiếng, nhạc hiệu hay lời kêu gọi đăng ký sau đó.
- Kiểm tra đến khung hình và mẫu âm thanh cuối cùng. Đồng bộ kịch bản, hình, lời, phụ đề, âm thanh và thời lượng xem thử. Giữ nguyên các mốc cao trào đã chốt khi chỉnh phần đuôi phim.

## Nhịp dựng

- Mở bằng một câu hỏi hoặc tình huống gây tò mò. Cho người xem thấy điều bất thường ngay trong những giây đầu.
- Đo thời lượng bản đọc từng câu trước khi đặt mốc cắt. Giữ tốc độ nói và ngữ điệu tự nhiên. Cắt khoảng chờ thừa trước, đặc biệt ở đoạn liệt kê, thử nghiệm và chuyển bối cảnh. Tránh tăng tốc đồng loạt cả phim.
- Cắt theo hành động hoặc từ khóa. Khi nhiều tình huống nối tiếp, cho thấy hành động, kết quả và phản ứng rồi chuyển ngay sang tình huống kế tiếp. Dành khoảng lặng có chủ đích cho khoảnh khắc nhân vật nhận ra điều gì đó hoặc bị tổn thương.
- Giữ mã cảnh và mã đoạn để sửa riêng. Tách mốc dựng khỏi mốc chuyển động. Khi rút thời lượng, bảo toàn nhịp bước, đà dừng và thời điểm trao đồ. Cập nhật đồng bộ hình, lời, phụ đề, hiệu ứng, trang xem thử và thời lượng xuất.

## Âm thanh và độ tương phản

- Lấy giọng kể làm chuẩn. Hạ nhạc dưới lời thoại và khi hiệu ứng quan trọng xuất hiện. Tăng tiết tấu ở đoạn vui hoặc dồn dập, giảm nhạc trước bước ngoặt và để khoảng lặng sau cú nhấn.
- Gắn hiệu ứng với hành động trong từng cảnh. Khớp tiếng bước chân với lúc chạm sàn, tiếng đặt đồ với lúc vật chạm bàn. Chỉ dùng tiếng chuyển cảnh khi nó giúp nhấn nhịp cắt.
- Dùng âm thanh nhất quán cho cùng một sự kiện và phân biệt rõ kết quả trái ngược. Trong tập Hạnh phúc, điểm tăng có chuỗi nốt sáng đi lên. Điểm tụt mạnh có tiếng trầm hạ xuống, tiếng vỡ ngắn rồi im lặng. Khi nhắm mắt vẫn phải phân biệt được hai sự kiện.
- Nghe thử đoạn đông âm thanh nhất và đoạn yên nhất ở cùng mức âm lượng. Kiểm tra lời vẫn rõ, hiệu ứng nghe được trên loa nhỏ và bản phối cuối không bị vỡ tiếng.

## Tỉ lệ nhân vật và bố cục

- Ở góc rộng, bắt đầu với hệ số khoảng **0,79×** so với kích thước gốc của bộ nhân vật, tức nhỏ hơn khoảng 21%. Đây là hệ số thu phóng, không phải phần trăm chiều cao khung hình. Áp dụng một lần, tránh thu nhỏ tiếp nếu đã dùng bố cục của bản dựng nhanh.
- Cho bối cảnh đủ chỗ để người xem hiểu nhân vật đang ở đâu và làm gì. Giảm mức thu nhỏ ở góc cận để giữ rõ ánh mắt, phản ứng và chi tiết quyết định câu chuyện.
- Thu phóng nhân vật cùng đạo cụ và các bề mặt tiếp xúc. Giữ tay chạm vật, chân bám sàn và người ngồi đúng mặt ghế. Chỉnh cỡ chữ, phụ đề và chỉ số riêng để dễ đọc trên màn hình nhỏ.
- Rà đầu và cuối mỗi cảnh sau khi đổi góc máy. Kiểm tra nhân vật ra vào trọn vẹn, không còn sót ở mép hình, không lộ khoảng trống ngoài phông và không bị phụ đề che.

## Giữ điểm tiếp xúc và phối hợp toàn thân

**Bài học từ WHAT IF, cảnh 10.01**  
Mực từng có cảm giác trượt chân dù phép kiểm tra cổ chân lúc đế nằm phẳng đã đạt. Phép kiểm tra đó bỏ qua lúc gót vừa chạm sàn, khi mũi giày đạp đất và khi nhân vật hãm đà. Tay và thân cũng cần phản ứng theo từng bước.

**Áp dụng khi tạo hoặc sửa cảnh đi, chạy và dừng trong các video sau.** Lấy điểm tiếp xúc với sàn làm mốc dựng cả bước chân. Dùng cùng nhịp bước để điều khiển hông, vai và tay.

- Xác định vị trí đặt từng chân trong hệ tọa độ của sàn trước khi tính chuyển động máy quay. Khi còn chịu lực, điểm tựa phải đứng yên so với sàn. Cho giày xoay quanh điểm tựa thực tế khi chuyển từ gót sang đế rồi mũi. Chỉ vung chân sau khi rời đất.
- Tính gối từ hông và cổ chân, giữ chiều dài đùi và cẳng chân ổn định. Chạy có lúc cả hai chân rời đất. Đi bộ duy trì ít nhất một chân tiếp đất. Khi giảm tốc, rút ngắn bước, hạ hông để đỡ lực rồi mới chuyển sang đứng hoặc với đồ.
- Đánh tay ngược chân, xoay vai nhẹ, để khuỷu dẫn cổ tay. Thân nghiêng theo gia tốc, đầu dao động ít hơn hông. Giữ đạo cụ theo tay cho tới thời điểm trao hoặc đặt xuống.
- Dùng thời gian cục bộ và quãng đường của cảnh. Khi tua đến cùng mốc phải nhận cùng tư thế. Giữ thay đổi riêng của một cảnh trong tệp cảnh đó. Nếu sửa bộ chuyển động dùng chung, kiểm tra lại các cảnh khác.

**Trước khi bàn giao**, xem ở tốc độ thật và rà từng khung ở điểm chạm, đạp, bay, hãm đà và nối tư thế. Đối chiếu gót và mũi với một mốc cố định trên sàn, kể cả khi máy quay di chuyển. Kiểm tra cả hai chân, chiều dài các chi và nhịp tay đối diện. Nếu vẫn có cảm giác trượt dù phép đo đạt, kiểm tra cả các khung ngay trước và sau pha trụ. Tăng FPS không sửa được quỹ đạo sai.

Tham khảo [chuyển động cảnh 10](tham-khao/what-if/scenes/10.js), [cách vẽ khớp](tham-khao/what-if/src/motion.js) và [kiểm tra tự động](tham-khao/what-if/tools/check.mjs). Đây là trích đoạn lịch sử. Kiểm tra chuyển động mới trong thư mục tập bằng `npm run check` và xem thử.
