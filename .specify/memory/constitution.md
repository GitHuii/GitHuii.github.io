<!--
Sync Impact Report
- Version: 1.0.0 → 1.1.0
- Nguyên tắc sửa: I (nền trắng pha phấn), II (tranh game), theo yêu cầu của chủ trang ngày 2026-12-27
- Template cần sửa theo: không
- Việc còn treo: không
-->
# Hiến chương dự án huii.id.vn

## Core Principles

### I. Tối giản, nền sáng
Nền trắng pha màu phấn là chủ đạo, chữ than chì. Màu mạnh đến từ ảnh, không từ khung giao diện. Khoảng trắng và cỡ
chữ tạo phân cấp; không thêm hoạ tiết, huy hiệu hay nhãn trang trí không mang thông tin.

### II. Nội dung thật
Mọi con số, chức danh, mốc thời gian PHẢI khớp CV. Không tự bịa sở thích cụ thể, thành tích hay trích dẫn.
Ảnh minh hoạ PHẢI được ghi rõ là minh hoạ, có giấy phép tự do và có ghi nguồn. Tranh game dùng theo quy định của hãng, kèm dòng thông báo bắt buộc.

### III. Chuyển động có chủ đích
Hiệu ứng PHẢI giúp xem hoặc chuyển nội dung. Mọi slider dùng được bằng chuột, cảm ứng và bàn phím.
Khi người xem bật "giảm chuyển động", nội dung hiện ngay và không có gì tự chạy.

### IV. Nhẹ và luôn đọc được
3D chỉ tải khi cần; nếu 3D không chạy được, trang vẫn đủ nội dung. Không cuộn ngang ở bề rộng từ 360px.
Tương phản chữ tối thiểu 4.5:1.

### V. Không ảnh hưởng trang riêng
`/meal` và `/ontapdtdm` là sản phẩm độc lập. Mọi thay đổi ở trang chính PHẢI giữ nguyên đường dẫn, mã nguồn và
giao diện của hai trang này.

## Ràng buộc kỹ thuật
Trang tĩnh, chạy trên GitHub Pages, giữ tên miền trong `CNAME`. Nội dung cá nhân nằm ở một nơi
(`src/data/profile.ts`) để sửa không cần động vào giao diện. Không đưa số điện thoại lên trang.

## Quy trình
Tính năng mới đi theo: specify → plan → tasks → implement → converge. Trước khi phát hành PHẢI build sạch, kiểm
tra ở 375px và 1440px, và mở được cả ba trang. Push lên `main` là phát hành, nên chỉ làm khi chủ trang đồng ý.

## Governance
Hiến chương này đứng trên các thói quen khác của dự án. Sửa đổi cần ghi lý do và tăng phiên bản theo semver.

**Version**: 1.1.0 | **Ratified**: 2026-12-27 | **Last Amended**: 2026-12-27
