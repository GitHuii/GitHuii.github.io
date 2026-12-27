# Feature Specification: Trang hồ sơ cá nhân huii.id.vn

**Feature Branch**: `feat/personal-profile`

**Created**: 2026-12-27

**Status**: Completed

**Input**: "Xây dựng 1 trang web cá nhân, phong cách minimalist, màu trắng sáng chủ đạo, giống 1 profile mạng xã hội
của riêng tôi; không chỉ công việc mà có cả sở thích (gym, đạp xe fixed gear, và vài phần khác như game, phim).
Thích slider đẹp mắt hoặc 3D, tham khảo các mẫu của WebDev For You."

## Clarifications

### Session 2026-12-27

- Q: Trang chính giống mạng xã hội theo kiểu bố cục nào? → A: Hồ sơ (ảnh bìa, avatar, tin nổi bật) rồi cuộn xuống từng phần lớn, mỗi phần một slider hoặc hiệu ứng 3D riêng.
- Q: Ảnh bìa lớn ở đầu trang nên là gì? → A: Một ảnh chụp lớn, tĩnh, sau này thay bằng ảnh của Huy; 3D chỉ ở các slider bên dưới.
- Q: Trang chính dùng ngôn ngữ nào? → A: Tiếng Việt mặc định, có nút chuyển VI/EN.
- Q: Ngoài gym và fixed gear, phần giải trí nên có những gì? → A: Game của Riot (LoL, TFT, LoR, Valorant) và cà phê không đường, không sữa. Ảnh phải có chất nghệ thuật như trên Pinterest, ảnh tìm trước đó chưa đạt.
- Q: Ngoài email và GitHub, công khai thêm những gì? → A: Link các mạng xã hội khác, chủ trang gắn sau; chuẩn bị sẵn component nút cho phần này. Không chọn GPA và giải thưởng, chi tiết việc ở VinSOC, ảnh chân dung trong CV, nút tải CV.
- Bổ sung từ chủ trang: tướng LoL yêu thích là Viego (https://www.leagueoflegends.com/en-us/champions/viego/).
- Bổ sung từ chủ trang: trang có thêm các quote.
- Bổ sung từ chủ trang: đạp xe fixed gear chỉ là một ý nhỏ của phần Workout, nằm cùng component với gym, không có phần riêng.
- Bổ sung từ chủ trang: ảnh kiểu catalogue trên Unsplash chưa đạt; gu cần bám là ảnh trên Pinterest (tối, tương phản mạnh, chụp đêm, nhoè chuyển động).
- Bổ sung từ chủ trang: phần gym không dùng ảnh body (thay cho ý trước đó là ảnh vóc dáng kiểu David Laid); dùng tạ, phòng tập và góc nhìn người tập.
- Ảnh bìa và slider dùng ảnh có giấy phép tự do theo gu Pinterest (bảng ảnh 4, bìa số 2).
- Bổ sung từ chủ trang: bỏ phần Moodboard nhúng pin Pinterest sau khi xem bản dựng.
- Bổ sung từ chủ trang: ảnh đen trắng nhìn quá xám, đổi sang ảnh màu gốc; game của Riot trình bày bằng slider.

### Session 2026-12-27, sau khi xem bản dựng thứ hai

- Công việc và Dự án chỉ dùng một màu xanh phấn, không chia ba màu. Bong bóng xem ảnh ẩn ở phần Cà phê phồng to khi có tay.
- VinSOC: thêm một câu mô tả chung, thay cho quyết định ẩn hẳn trước đây.
- Công việc: chọn phương án C, tên lớn trên thước mỏng, một dãy năm chung, mô tả bấm mới mở.
- Thanh trên cùng làm kiểu kính lỏng. Vẫn trong suốt cả khi hệ điều hành tắt hiệu ứng trong suốt, vì chữ trên kính đã đạt tương phản.
- Game: quay lại hiệu ứng bình phong gập của bản trước, mỗi game một tranh, thêm Riot ID huiihehe#Huii.
- Phần Công việc và Kỹ năng quá nhàm: làm lại Công việc, Kỹ năng thành đồ thị 3D xoay được.
- Thứ tự phần: Công việc, Cà phê, Workout, Giải trí. Dự án và Kỹ năng thuộc mạch công việc nên đứng ngay sau Công việc.
- Nền trắng pha màu phấn, chữ than chì thay cho cặp trắng đen tuyệt đối.
- Hiệu ứng phải đa dạng và tương tác được, không lặp lại slider ngang.
- Footer làm lại, có chỗ ghim mạng xã hội thấy rõ. Khi xem trên máy mình, mạng chưa có link vẫn hiện dạng ô chờ; trang thật thì ẩn.
- Game: bỏ LoR. LoL dùng splash art các skin khác của Viego. TFT dùng linh thú nữ dễ thương như Gwen. Valorant là Jett. Dùng tranh lớn, không dùng hình tách nền.

### Session 2026-12-27, hoàn thiện tài sản ảnh và giao diện trước khi phát hành

- Toàn bộ bộ ảnh `public/photos/` được tuyển chọn lại từ Pinterest theo 4 chủ đề coding (ảnh bìa góc bàn lập trình ban đêm), coffee (cà phê đen nóng/đá tối giản), workout (5 mục tông xám tối, bỏ mục Xoa phấn) và game (bàn phím cơ custom tối giản).
- Mục Giải trí dùng 3 splash art chính thức của Riot độ phân giải cao: Viego gốc (Hắc Diệt Đế Vương), Gwen Tiệm Trà Ngọt Ngào Hàng Hiệu Tí Nị và Jett đặc vụ.
- Gộp Cà phê, Workout và Giải trí vào mục chung `Sở thích` trên TopBar (rút còn 5 mục và căn giữa chuẩn ở mọi bề rộng desktop/pane từ 560px trở lên).
- Thiết kế lại bộ 3 thẻ Dự án xếp chồng bỏ nền xanh sang 3 sắc trung tính phân lớp (trắng phấn, đá sáng, than chì tối) với khung biểu đồ riêng và tech stack dạng pill.
- Dùng font serif nghệ thuật Cormorant Garamond (nghiêng, hỗ trợ dấu tiếng Việt) kèm ngoặc kép `“` `”` cho các câu quote cá nhân; đặt câu quote nhịp sống ngay dưới phần Cà phê nối sang Workout.
- Viết lại bio, lời bình Cà phê (chỉ nhấn đen nguyên bản, không đường) và 5 slide Workout; thiết kế lại phần đầu Liên hệ dạng thẻ email kính mờ và chân trang gọn hơn, giữ nguyên hiệu ứng hố bóng `SocialPit`.
- Gắn đầy đủ 6 liên kết mạng xã hội thật (GitHub, Facebook, Instagram, TikTok, LinkedIn kèm icon chính thức, Discord) và bỏ Threads, YouTube.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Biết Huy là ai trong vài giây (Priority: P1)

Người ghé trang thấy ngay một hồ sơ kiểu mạng xã hội: ảnh bìa, ảnh đại diện, tên, nghề, nút liên hệ và mạng xã hội.

**Why this priority**: Đây là lý do trang tồn tại; thiếu nó các phần khác không có ngữ cảnh.

**Independent Test**: Mở trang, không cuộn, trả lời được: tên gì, làm nghề gì, thích gì, liên hệ ở đâu.

**Acceptance Scenarios**:

1. **Given** lần đầu mở trang trên điện thoại hoặc máy tính, **When** trang hiện ra, **Then** tên, nghề, giới thiệu
   ngắn và nút liên hệ nằm trong khoảng một màn hình rưỡi đầu tiên.
2. **Given** ảnh bìa đang là ảnh minh hoạ, **When** chủ trang thay bằng ảnh của mình, **Then** chỉ cần đổi ở nơi chứa nội dung.

---

### User Story 2 - Xem năng lực AI (Priority: P1)

Nhà tuyển dụng xem dự án, kết quả đo được, kinh nghiệm, kỹ năng, nơi học và mở được mã nguồn.

**Why this priority**: Người xem quan trọng nhất về nghề nghiệp cần bằng chứng, không chỉ lời giới thiệu.

**Independent Test**: Từ đầu trang, tìm được kết quả của một dự án và mở mã nguồn trong 3 thao tác.

**Acceptance Scenarios**:

1. **Given** khu dự án, **When** cuộn trang, **Then** các thẻ dự án xếp chồng lên nhau, mỗi thẻ đủ số liệu và mô tả.
2. **Given** một dự án, **When** bấm mở mã nguồn, **Then** đúng kho mã của dự án đó mở ở tab mới.

---

### User Story 3 - Khám phá sở thích (Priority: P2)

Bạn bè hoặc người lạ xem phần Workout (gym là chính, fixed gear là một ý nhỏ bên trong) và phần giải trí.

**Why this priority**: Phần khiến trang khác một portfolio thông thường.

**Independent Test**: Chỉ với phần này, người xem biết Huy tập gym là chính, có đạp fixed gear, và làm gì lúc rảnh.

**Acceptance Scenarios**:

1. **Given** vòng quay Workout, **When** xoay tay theo vòng tròn rồi thả, **Then** các ảnh tròn quay theo đà như bánh tạ, dừng ở mục gần nhất và chữ đổi theo.
2. **Given** slider Workout, **When** quay đến mục fixed gear, **Then** mục này hiện trong cùng khung và cùng hiệu ứng với các mục gym.
3. **Given** phần cà phê, **When** rê chuột hoặc chạm vào ảnh, **Then** vệt loang mở ra ly cà phê còn lại; nút Nóng/Đá cho kết quả tương tự.
4. **Given** phần game, **When** chọn game hoặc chọn tranh, **Then** tranh mới mở ra từ chỗ vừa bấm, mỗi game một kiểu mở riêng.
5. **Given** ảnh chưa phải của Huy, **When** xem, **Then** có ghi rõ là ảnh minh hoạ.

---

### User Story 4 - Xem nhanh kiểu "tin nổi bật" (Priority: P3)

Người xem bấm vào vòng tròn nổi bật dưới tên để xem toàn màn hình từng chủ đề như xem story.

**Why this priority**: Tăng cảm giác mạng xã hội, nhưng trang vẫn đủ dùng khi chưa có.

**Independent Test**: Bấm một vòng tròn, chuyển qua các ảnh, đóng lại và quay về đúng chỗ cũ.

**Acceptance Scenarios**:

1. **Given** đang xem story, **When** nhấn Esc hoặc nút đóng, **Then** story đóng và tiêu điểm về vòng tròn vừa bấm.
2. **Given** đang xem ảnh cuối, **When** sang tiếp, **Then** story đóng lại.

### Edge Cases

- Bật "giảm chuyển động": không tự chạy, chuyển ảnh tức thì.
- Bấm nút chuyển liên tục: không bị kẹt hay lệch giữa ảnh và chữ.
- Ảnh tải lỗi hoặc chậm: khung ảnh giữ kích thước, chữ vẫn đọc được.
- Đổi ngôn ngữ khi đang mở story hoặc đang ở giữa slider: giữ nguyên ảnh đang xem.
- Màn hình 360px và chữ tiếng Việt có dấu chồng: không tràn, không cắt dấu.
- Người đang dùng `/meal` hoặc `/ontapdtdm`: không thấy gì thay đổi.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Trang PHẢI có phần đầu kiểu hồ sơ mạng xã hội: ảnh bìa, ảnh đại diện, tên, tài khoản, nghề, giới thiệu, nút email và hàng nút mạng xã hội.
- **FR-002**: Ảnh bìa PHẢI là một ảnh chụp tĩnh khổ lớn, thay được dễ dàng, giữ được chủ thể ở cả màn hình dọc và ngang.
- **FR-014**: Dưới phần hồ sơ, nội dung PHẢI chia thành từng phần lớn cuộn dọc; mỗi phần có một kiểu tương tác riêng, không phần nào lặp lại hiệu ứng của phần khác. Thứ tự: Công việc, Dự án, Kỹ năng, Cà phê, Workout, Giải trí, Liên hệ.
- **FR-003**: Trang PHẢI có thanh chuyển nhanh giữa các phần và chỉ ra phần đang xem.
- **FR-004**: Trang PHẢI trình bày ba dự án AI trong CV kèm kết quả đo và liên kết mã nguồn, dạng thẻ xếp chồng khi cuộn.
- **FR-005**: Trang PHẢI trình bày kỹ năng, nơi học và kinh nghiệm khớp CV. Riêng VinSOC chỉ ghi vị trí, công ty, thời gian và một câu mô tả chung, không nêu hệ thống, công cụ, số liệu hay chi tiết nội bộ.
- **FR-006**: Trang PHẢI có một phần Workout dùng một vòng ảnh tròn xoay được bằng tay. Gym chiếm phần lớn các mục; fixed gear chỉ có một mục, không có phần, slider hay mục điều hướng riêng.
- **FR-007**: Trang PHẢI có phần cà phê không đường, không sữa và phần giải trí gồm ba game của Riot: LoL (các skin của Viego), TFT (linh thú nữ như Gwen), Valorant (Jett). Mỗi game một tranh lớn, đặt trong slider ba tấm gập; có Riot ID bấm để sao chép. Tranh game PHẢI theo quy định của Riot: không dùng logo, có dòng thông báo ngay dưới tranh.
- **FR-021**: Nền trang PHẢI là trắng pha màu phấn, đổi sắc rất nhẹ theo từng phần; chữ vẫn đạt tương phản 4,5:1.
- **FR-022**: Footer PHẢI có khu ghim mạng xã hội tương tác được, dùng được bằng bàn phím và đọc được khi tắt chuyển động.
- **FR-023**: Kỹ năng PHẢI hiện thành đồ thị 3D kéo xoay được, nối kỹ năng với nhóm và với nơi đã dùng; chọn được cả bằng bàn phím. Dưới đồ thị chỉ hiện hàng nhóm, kỹ năng của một nhóm chỉ mở khi được chọn, để trang không dài ra khi thêm kỹ năng.
- **FR-024**: Công việc PHẢI cho thấy từng nơi nằm ở đâu trên cùng một thước năm.
- **FR-008**: Trang PHẢI có tin nổi bật mở toàn màn hình theo từng chủ đề.
- **FR-009**: Mọi phần tương tác PHẢI điều khiển được bằng chuột, chạm và bàn phím; phần có nhiều mục phải báo mục hiện tại.
- **FR-010**: Ảnh minh hoạ PHẢI có nhãn và danh sách nguồn kèm giấy phép.
- **FR-016**: Ảnh PHẢI cùng một phong cách nghệ thuật (ánh sáng, tông màu, bố cục) và được chủ trang duyệt trước khi dùng. Phần gym và ảnh bìa không dùng ảnh khoe cơ thể.
- **FR-019**: Trang PHẢI có các quote đặt xen giữa các phần, tối đa một câu mỗi phần. Mỗi câu có tác giả và nguồn kiểm chứng được, có bản VI và EN, và được chủ trang duyệt.
- **FR-020**: KHÔNG dùng logo của Riot, ảnh người nổi tiếng hoặc ảnh chưa rõ quyền sử dụng.
- **FR-011**: Toàn bộ nội dung cá nhân PHẢI sửa được ở một nơi.
- **FR-012**: `/meal` và `/ontapdtdm` PHẢI giữ nguyên đường dẫn, nội dung và giao diện.
- **FR-015**: Trang PHẢI có nút chuyển VI/EN đổi toàn bộ chữ (kể cả mô tả ảnh) mà không mất vị trí đang xem, và nhớ lựa chọn cho lần sau; mặc định tiếng Việt.
- **FR-017**: Trang PHẢI có một component nút mạng xã hội dùng chung, thêm mạng mới chỉ bằng cách khai báo tên và link; mạng chưa có link thì không hiện trên trang thật, và hiện ô chờ khi xem trên máy mình (localhost).
- **FR-018**: Ảnh đại diện PHẢI hiện chữ cái tên khi chưa có ảnh, và đổi sang ảnh khi chủ trang thêm vào.
- **FR-013**: Trang KHÔNG được hiện số điện thoại, địa chỉ dưới cấp thành phố, GPA, giải thưởng, chứng chỉ, ảnh trong CV hay file CV.

### Key Entities

- **Hồ sơ**: tên, tài khoản, nghề, giới thiệu, thành phố, email, ảnh đại diện (có thể chưa có).
- **Mạng xã hội**: tên, link, biểu tượng; chưa có link thì ẩn.
- **Dự án**: tên, mô tả, thời gian, kết quả chính, các ý chính, công nghệ, liên kết mã nguồn.
- **Kinh nghiệm**: vị trí, nơi làm, thời gian, việc đã làm, công nghệ.
- **Sở thích**: chủ đề, câu ngắn, danh sách ảnh.
- **Quote**: câu gốc, bản dịch, tác giả, nguồn, phần trang đi kèm.
- **Ảnh**: tệp, mô tả thay thế, tác giả, giấy phép, trang nguồn, có phải minh hoạ không.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Người mới xem nói được tên, nghề và sở thích chính là tập luyện sau 10 giây.
- **SC-002**: Từ đầu trang đến mã nguồn một dự án không quá 3 thao tác.
- **SC-003**: Không cuộn ngang ở các bề rộng 360, 375, 768, 1024 và 1440px.
- **SC-004**: Nội dung chữ phần đầu hiện trong 2 giây trên mạng 4G, không phải chờ ảnh bìa.
- **SC-005**: 100% slider dùng được chỉ bằng bàn phím.
- **SC-006**: 100% ảnh minh hoạ có nhãn và nguồn.
- **SC-008**: Ở chế độ EN không còn câu tiếng Việt nào, trừ tên riêng.
- **SC-007**: Hai trang riêng cho kết quả giống hệt trước khi thay đổi.

## Assumptions

- Bản tiếng Anh do người dựng trang dịch từ bản tiếng Việt, chủ trang duyệt lại.
- Ảnh sở thích và ảnh bìa là ảnh tạm có giấy phép tự do, sẽ được thay bằng ảnh thật.
- Không có đăng nhập, bình luận, lượt thích hay số người theo dõi giả.
