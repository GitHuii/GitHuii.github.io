# Research: Trang hồ sơ cá nhân

## Nền tảng
- **Chọn**: React 19 + TypeScript + Vite 8, xuất tĩnh lên GitHub Pages.
- **Vì sao**: nhiều trạng thái giao diện (slider, story, tab) và thư viện hiệu ứng đi kèm tốt; quy trình phát hành
  hiện tại giữ nguyên.
- **Đã cân nhắc**: giữ Vue (được, nhưng trang chính viết lại hoàn toàn nên không lợi gì nhiều); Next.js (thừa cho
  một trang tĩnh).
- **Hệ quả**: `/meal` vẫn là Vue, nên Vite chạy cả hai plugin; mã Vue chỉ vào gói của `/meal`.

## Hiệu ứng tham khảo từ WebDev For You
Đọc từ mã trang demo công khai, dựng lại bằng mã riêng, không chép tài nguyên của họ.

| Mẫu | Cơ chế | Dùng ở |
|---|---|---|
| #143 | Ảnh tròn đặt quanh một trục, xoay mỗi bước, chữ đổi theo | Slider Workout |
| #153 | Ảnh bóp về một hình tròn nhỏ, đổi slide, mở lại | Tin nổi bật |
| #159 | Chữ số cuộn khi thẻ được chọn | Con số kết quả của dự án |
| #155 | Lưới ô vuông co giãn lan từ tâm | Nút gửi email |

Slider dự án là ba thẻ xếp theo chiều sâu, dùng CSS 3D. Không cần three.js hay GSAP.

## Ảnh
- **Chọn**: ảnh trên Pexels và Unsplash theo gu Pinterest của chủ trang (tối, tương phản mạnh), tải về, nén WebP, lưu
  trong repo. Trang gốc của cả 11 ảnh đều ghi được dùng miễn phí.
- **Ảnh hiện màu gốc.** Bản đầu chuyển đen trắng bằng CSS, chủ trang thấy quá xám nên đã bỏ.
- **Tranh game của Riot**: quy định tại https://www.riotgames.com/en/legal cho dự án miễn phí, phi thương mại dùng tranh của họ,
  không cho dùng logo, bắt buộc ghi dòng thông báo. Dòng này nằm ngay dưới slider game. Nếu trang bán hàng hay thu phí thì phải gỡ tranh.
- **Pinterest**: nút tải của Pinterest không kèm quyền đăng lại, và 30 trên 33 pin gym đã xem chỉ ghi "người dùng tải
  lên". Vì vậy chỉ dùng Pinterest để tham khảo gu ảnh.

## Chữ
- **Chọn**: Be Vietnam Pro, tự lưu trữ. Thiết kế cho tiếng Việt nên dấu chồng không bị cắt (skill ui-ux-pro-max gợi ý).

## Quote đề xuất (chờ chủ trang duyệt)

| Phần | Câu | Tác giả, nguồn | Đối chiếu |
|---|---|---|---|
| Dự án AI | "We can only see a short distance ahead, but we can see plenty there that needs to be done." | Alan Turing, "Computing Machinery and Intelligence", Mind, 1950 | Đã đọc trong bản gốc |
| Gym | "It is a disgrace to grow old through sheer carelessness before seeing what manner of man you may become by developing your bodily strength and beauty to their highest limit." | Socrates, theo Xenophon, Memorabilia, bản dịch của E. C. Marchant, 1923 | Đã đọc trong bản số hoá Perseus |

- Bản dịch tiếng Việt:
  - Turing: "Ta chỉ nhìn được một quãng ngắn phía trước, nhưng đã thấy ở đó rất nhiều việc cần làm."
  - Socrates: "Thật đáng hổ thẹn nếu già đi vì buông thả mà chưa từng thấy mình có thể khoẻ và đẹp đến mức nào."
- Đã loại: câu "give me a fixed gear" của Henri Desgrange (1902). Các nguồn chỉ chép lại nhau, chưa tìm được bản gốc.
- Chưa có quote cho phần giải trí.
