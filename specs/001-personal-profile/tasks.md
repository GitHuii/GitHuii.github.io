# Tasks: Trang hồ sơ cá nhân huii.id.vn

**Input**: Design documents from `/specs/001-personal-profile/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md

## Phase 1: Setup

- [x] T001 Cập nhật dependencies và script `typecheck` trong package.json; bỏ three và gsap; giữ Vue cho `/meal`
- [x] T002 Thêm plugin React vào vite.config.js, thêm tsconfig.json, cập nhật eslint.config.js
- [x] T003 Xoá mã Vue cũ của trang chính
- [x] T004 [P] Nén ảnh bảng 4 vào public/photos/

## Phase 2: Foundational

- [x] T005 Kiểu dữ liệu src/data/types.ts, ảnh và nguồn src/data/photos.ts, nội dung VI/EN src/data/profile.ts
- [x] T006 [P] Màu, chữ, khoảng cách trong src/styles/base.css
- [x] T007 [P] Ngôn ngữ src/lib/i18n.tsx, slider dùng chung src/lib/useSlider.ts, hook src/lib/hooks.ts
- [x] T008 [P] Ảnh dùng chung src/components/Picture.tsx

## Phase 3: User Story 1 - Biết Huy là ai (P1)

- [x] T009 [US1] index.html: tiêu đề, mô tả, thẻ chia sẻ
- [x] T010 [US1] Thanh trên cùng có mục lục và nút VI/EN trong src/components/TopBar.tsx
- [x] T011 [US1] Ảnh bìa và hồ sơ trong src/components/ProfileHeader.tsx
- [x] T012 [US1] Nút mạng xã hội trong src/components/SocialLinks.tsx

## Phase 4: User Story 2 - Năng lực AI (P1)

- [x] T013 [US2] Slider dự án 3D trong src/components/Projects.tsx, số liệu trong src/components/Metric.tsx
- [x] T014 [P] [US2] Kinh nghiệm, học vấn trong src/components/Work.tsx
- [x] T015 [P] [US2] Kỹ năng trong src/components/Skills.tsx

## Phase 5: User Story 3 - Sở thích (P2)

- [x] T016 [US3] Slider Workout quay, gồm mục fixed gear, trong src/components/Workout.tsx
- [x] T017 [P] [US3] Slider 4 game trong src/components/Games.tsx, cà phê trong src/components/OffHours.tsx
- [x] T018 [US3] Bỏ Moodboard nhúng Pinterest theo yêu cầu của chủ trang
- [x] T019 [P] [US3] Quote trong src/components/Quote.tsx

## Phase 6: User Story 4 - Tin nổi bật (P3)

- [x] T020 [US4] Vòng tròn nổi bật trong src/components/Highlights.tsx
- [x] T021 [US4] Xem toàn màn hình với hiệu ứng thu/mở hình tròn trong src/components/StoryViewer.tsx

## Phase 7: Polish

- [x] T022 Liên hệ, nguồn ảnh trong src/components/Contact.tsx
- [x] T023 README.md: chạy dự án và cách thay ảnh
- [x] T024 Kiểm tra theo quickstart.md, gồm so `/meal` và `/ontapdtdm` với bản cũ

## Phase 8: Phản hồi sau bản dựng thứ hai

- [x] T025 Tranh Viego, linh thú TFT, Jett cỡ lớn vào public/games/, bỏ LoR
- [x] T026 Nền phấn và màu mới trong src/styles/base.css
- [x] T027 Thứ tự phần trong src/App.tsx và src/data/ui.ts
- [x] T028 [P] Công tắc đèn neon trong src/components/ProfileHeader.tsx
- [x] T029 [P] [US2] Thẻ dự án xếp chồng trong src/components/Projects.tsx
- [x] T030 [P] Quote sáng dần trong src/components/QuoteBlock.tsx
- [x] T031 [P] [US3] Cà phê loang trong src/components/Coffee.tsx
- [x] T032 [P] [US3] Workout xoay tay có đà trong src/components/Workout.tsx
- [x] T033 [P] [US3] Slider ba game gập như bình phong và Riot ID trong src/components/Games.tsx
- [x] T034 [US1] Footer và khu ghim mạng xã hội trong src/components/Contact.tsx, src/components/SocialPit.tsx, src/lib/balls.ts
- [x] T036 [US2] Đồ thị kỹ năng 3D trong src/components/SkillGraph.tsx, src/components/Skills.tsx, src/lib/graph.ts
- [x] T037 [US2] Công việc với thước năm trong src/components/Work.tsx
- [x] T035 Kiểm tra lại theo quickstart.md ở các bề rộng và khi giảm chuyển động

## Phase 9: Hoàn thiện ảnh, giao diện và phát hành

- [x] T038 Tuyển chọn và tối ưu bộ ảnh Pinterest WebP (coding, coffee, 5 ảnh workout tông xám tối, game) vào `public/photos/`, bỏ mục Xoa phấn, cập nhật `share.jpg` và `src/data/photos.ts`
- [x] T039 Thay 3 splash art Riot chính thức (Classic Viego, Chibi Prestige Café Cuties Gwen, Jett) vào `public/games/` và `src/data/games.ts`
- [x] T040 [US2] Thiết kế lại bộ 3 thẻ dự án xếp chồng bỏ nền xanh (3 tông trung tính + khung số liệu + stack pill) trong `src/components/Projects.tsx` và `src/styles/projects.css`
- [x] T041 [P] Cài `@fontsource/cormorant-garamond`, làm quote nghệ thuật trong dấu `“` `”`, đưa quote nhịp sống lên sau Cà phê (`src/components/QuoteBlock.tsx`, `src/App.tsx`)
- [x] T042 [P] Gộp Cà phê, Workout, Giải trí vào mục `Sở thích` trên TopBar (5 mục căn giữa chuẩn) với `src/components/InterestsHeader.tsx`, `src/components/TopBar.tsx`, `src/styles/profile.css`
- [x] T043 [P] Viết lại bio, nội dung Cà phê (bỏ "Không sữa") và Workout trong `src/data/profile.ts`, `src/components/Coffee.tsx`, `src/components/Workout.tsx`
- [x] T044 [US1] Thiết kế lại phần Liên hệ & Footer (`src/components/Contact.tsx`, `src/styles/sections.css`) và gắn đủ 6 link MXH (GitHub, Facebook, Instagram, TikTok, LinkedIn, Discord; bỏ Threads, YouTube)
- [x] T045 Kiểm tra cuối cùng (`lint`, `typecheck`, `build`, `/meal/`, `/ontapdtdm/`, đối chiếu EN/VI)
- [x] T046 Gộp nhánh `feat/personal-profile` vào `main` và đẩy lên `origin/main` để GitHub Pages tự động phát hành

## Dependencies & Execution Order

Phase 1 → Phase 2 → các user story. US1 và US2 độc lập; US4 dùng lại slide của US3. T024 làm cuối. Phase 8: T025 đến T027 trước, các việc [P] độc lập, T035 cuối.
