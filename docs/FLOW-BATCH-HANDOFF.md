# Flow: bàn giao prompt và nhận toàn bộ ảnh

Quy trình mặc định theo chủ repo ngày 10/11/2026, áp dụng mọi project. Đây là quy tắc làm việc, không phải chức năng gửi hàng loạt tự động của Flow.

## 1. Chuẩn bị một file prompt đầy đủ

Đọc đúng script, voice/timing, storyboard và phong cách hiện hành của project. Biên tập prompt cho từng đoạn lời, hành động và nhịp chuyển cảnh; không chia đều thời lượng nếu lệch nội dung. Với lời dài, bổ sung góc cận/phản ứng/chi tiết phù hợp thay vì giảm ảnh hoặc giữ một hình quá lâu. Nếu chưa có voice, ghi thời gian dự kiến; không gọi là đã đồng bộ.

Lưu toàn bộ prompt chính tại `projects/<project>/hinh/prompt-copy-paste-full.txt`, UTF-8. Đầu file ghi phiên bản, nguồn script/voice/hash khi có, tổng cảnh, phong cách/nhân vật/bảng màu đã chốt. Mỗi block có ID cố định, đoạn lời liên quan, mốc câu/thời gian, mô tả ngắn để đối chiếu, sau đó phần PROMPT dễ copy riêng. Đổi nội dung không được âm thầm đổi ID đã dùng; ghi quan hệ phiên bản nếu phải thêm/tách cảnh. Bảng cảnh máy đọc được có thể đi kèm nhưng file text là nơi bàn giao đủ prompt.

```text
CANH-001 | Mở đầu: hóa đơn sau câu trả lời
LỜI/MỐC: câu 1–2 | thời gian theo voice nếu đã có
PROMPT:
[Prompt đầy đủ: nhân vật, hành động, bối cảnh, bố cục, màu, phong cách.
Tự đủ ngữ cảnh, không phụ thuộc câu “như ảnh trước”. Không vẽ ID/số cảnh.]

CANH-002 | ...
LỜI/MỐC: ...
PROMPT:
...
```

Mỗi prompt tạo một ảnh x1, mặc định video dài 16:9 trừ khi project chốt khác. Tạo hết bộ không có nghĩa chọn x2/x4 hay giảm số cảnh. Không yêu cầu model vẽ số thứ tự để nhận diện; dùng ID trong nhãn block và hồ sơ. Chỉ đưa chữ vào hình khi nội dung yêu cầu, ưu tiên chèn chữ chính xác lúc dựng. Không tự đổi cài đặt xác nhận trước khi tạo.

**Quy tắc nhịp cảnh (chủ repo chốt 11/11/2026):** Mỗi cảnh nên phủ khoảng **10 giây** lời đọc. Khi một đoạn lời dài hơn 10 giây, tách thành nhiều cảnh (góc wide, close-up, phản ứng) thay vì giữ một hình quá lâu. Không giảm số cảnh để tiết kiệm lượt. Timing phải khóa theo voice đã có; thiếu voice thì ghi thời gian dự kiến.

## 2. Chủ repo tạo và tải ảnh

Chủ repo dùng các prompt lần lượt trên Flow, có thể tạo hết bộ rồi tải một hoặc nhiều ZIP/thư mục. Không bắt đổi tên từng ảnh hoặc chia nhóm 20. Nếu tải lại cùng tên ZIP, kiểm hash/nội dung bản mới; không suy rằng đó là bản cũ. Không tự gửi tạo ảnh hay upload ảnh tham chiếu chỉ vì đang chuẩn bị prompt.

## 3. Assistant đối chiếu và đánh số

Kiểm kê ảnh đọc được, hash, trùng chính xác và ảnh gần giống cần xem; xem nội dung thực tế để so với từng prompt. Tên tải, timestamp và thứ tự ZIP chỉ là gợi ý. Gán ID theo hành động, vật thể, bối cảnh, góc nhìn và đoạn lời; đủ N ảnh không chứng minh đủ N cảnh đúng.

Lưu hồ sơ tại `hinh/kiem-tra-thu-tu/`: nguồn ZIP và hash, tên ảnh gốc/hash, ID đích, căn cứ gán, mức chắc/chưa chắc, ID thiếu/trùng/sai. Nêu rõ khi nhiều ảnh có thể thay thế nhau, không khẳng định thứ tự tạo gốc. Kiểm tra ảnh đầu ra đọc được, ID duy nhất và đầy đủ; giữ nguyên phần mở rộng đúng định dạng.

Bộ chính tại `hinh/anh-xep-theo-noi-dung/canh-001.<ext>`…; xây bộ đối chiếu trước khi thay bộ hiện hành, bảo toàn nguồn và lịch sử. Không tự xóa file hoặc ghi đè ảnh chưa rõ nguồn. Gói ZIP bàn giao đã sắp thứ tự có thể nằm trong `hinh/`. Cập nhật README/project.yaml và đường dẫn/hash phụ thuộc; không tạo project song song.

## 4. Thiếu ảnh và chuyển dựng

Chỉ rõ ID thiếu/trùng/mơ hồ và viết một file `hinh/prompt-can-tao-lai.txt` nếu cần. Không tự lấp bằng ảnh bất kỳ hoặc khẳng định khớp hoàn toàn khi chỉ là cảnh nối. Báo cáo ngắn phần đủ và phần còn cần làm; chủ repo không cần tự giải bài toán sắp ảnh.

Dựng theo voice thực tế và bảng gán hiện hành; giữ đủ cảnh cần thiết, ghi lại ảnh tái sử dụng nếu có. Đối chiếu đủ ảnh, đồng bộ lời, kiểm kỹ thuật và duyệt mỹ thuật/nghe là các bước khác nhau; không tự điền approved. Đọc AGENTS.md và tài liệu kiểm dựng tương ứng trước sản xuất.
