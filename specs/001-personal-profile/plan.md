# Implementation Plan: Trang hồ sơ cá nhân huii.id.vn

**Branch**: `feat/personal-profile` | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)

## Summary

Thay trang chính viết bằng Vue bằng một hồ sơ kiểu mạng xã hội trên nền trắng pha phấn, ảnh màu gốc. Có VI/EN. Hai trang
riêng giữ nguyên. Mỗi phần một kiểu tương tác, tự viết, không thêm thư viện:

| Phần | Tương tác | Cách làm |
|---|---|---|
| Thanh trên cùng | Kính lỏng bẻ cong nền ở viền, giọt kính chảy theo mục đang xem hoặc đang rê | `backdrop-filter` với bộ lọc SVG và bản đồ khúc xạ vẽ bằng canvas (`src/lib/glass.ts`, `src/components/Glass.tsx`); Safari và Firefox dùng kính mờ |
| Ảnh bìa | Công tắc bật tắt đèn neon, ảnh trôi nhẹ theo chuột | CSS filter và keyframes |
| Công việc | Màu tràn vào từ phía chuột đi qua, thước năm chung tỉ lệ | CSS, vị trí thanh tính từ `period` |
| Kỹ năng | Đồ thị 3D kéo xoay, bấm nút thì đường liên quan sáng lên | Canvas 2D tự chiếu phối cảnh, xếp nút bằng lực đẩy và kéo trong `src/lib/graph.ts` |
| Dự án | Thẻ xếp chồng khi cuộn | `position: sticky`, độ thu nhỏ tính theo cuộn |
| Quote | Chữ sáng dần theo cuộn | Biến CSS `--p` |
| Cà phê | Vệt loang theo chuột lộ ly còn lại | SVG mask với các hình tròn nối đuôi, làm nhoè rồi tăng tương phản |
| Workout | Xoay tay theo vòng tròn, có đà, hít vào mục gần nhất | requestAnimationFrame |
| Game | Ba tấm gập như bình phong, tấm đang chọn mở rộng; kéo, bấm, phím | CSS `flex-grow` và `rotateY`, `src/lib/useSlider.ts` |
| Footer | Bóng mạng xã hội rơi, ném được | Vật lý hình tròn tự viết trong `src/lib/balls.ts` |

Mọi vòng lặp chỉ chạy khi phần đó đang hiện trên màn hình. Bật giảm chuyển động thì tất cả về trạng thái cuối.

## Technical Context

**Language/Version**: TypeScript 6, React 19, Node 24 khi phát triển (CI dùng Node 22)

**Primary Dependencies**: Vite 8, lucide-react, @fontsource/be-vietnam-pro; Vue 3 và Tailwind chỉ cho `/meal`

**Storage**: nội dung tĩnh trong `src/data/`; lựa chọn ngôn ngữ trong `localStorage`

**Testing**: lint, typecheck, build; kiểm tra giao diện trên trình duyệt theo quickstart.md

**Target Platform**: Trình duyệt hiện đại trên điện thoại và máy tính; GitHub Pages

**Project Type**: web tĩnh nhiều trang (main, meal)

**Performance Goals**: chữ phần đầu hiện trong 2 giây trên 4G; hiệu ứng chỉ dùng transform, opacity, clip-path và mask; tranh game chỉ tải khi mở tới

**Constraints**: không cuộn ngang từ 360px

**Scale/Scope**: một trang, 9 phần, 11 ảnh, 15 tranh game

## Constitution Check

| Nguyên tắc | Cách đáp ứng | Đạt |
|---|---|---|
| I. Tối giản, nền sáng | Nền trắng pha phấn, chữ than chì; ảnh giữ màu gốc | Có |
| II. Nội dung thật | Số liệu chép từ CV; ảnh minh hoạ có nhãn và nguồn; quote có nguồn | Có |
| III. Chuyển động có chủ đích | Mỗi phần một tương tác gắn với nội dung, có nút và phím; tôn trọng giảm chuyển động | Có |
| IV. Nhẹ và đọc được | Không cần thư viện 3D hay thư viện hiệu ứng; ảnh WebP hai cỡ | Có |
| V. Trang riêng | Không sửa `src/meal`, `meal/`, `public/meal`, `public/ontapdtdm`; so build trước và sau | Có |

## Project Structure

### Documentation (this feature)

```text
specs/001-personal-profile/
├── spec.md, plan.md, research.md, data-model.md, quickstart.md, tasks.md
├── review/                 # các bảng ảnh đã gửi duyệt
└── checklists/requirements.md
```

Không có `contracts/` vì trang không có API.

### Source Code (repository root)

```text
index.html                       # trang chính
meal/, src/meal/                 # giữ nguyên (Vue)
public/meal/, public/ontapdtdm/  # giữ nguyên
public/photos/                   # ảnh trang chính
src/
├── main.tsx, App.tsx
├── data/                        # types.ts, profile.ts (nội dung), photos.ts (ảnh)
├── lib/                         # i18n.tsx, hooks.ts, balls.ts
├── components/                  # TopBar, ProfileHeader, SocialLinks, Highlights, StoryViewer,
│                                # Projects, Metric, QuoteBlock, Work, Skills, Coffee, Workout, Games,
│                                # Contact, SocialPit, Picture, SliderControls
└── styles/                      # base.css và một tệp cho mỗi phần
```

**Structure Decision**: Giữ một dự án Vite với hai đầu vào `main` và `meal`, chỉ thay mã của `main`.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Hai framework trong một repo | `/meal` đang chạy bằng Vue và phải giữ nguyên | Viết lại `/meal` sang React là thay đổi trang riêng, trái nguyên tắc V |
