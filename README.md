# huii.id.vn

Trang hồ sơ cá nhân của Nguyễn Viết Huy, chạy trên GitHub Pages tại https://www.huii.id.vn.

- `/`: trang chính, React + TypeScript.
- `/meal/`: trang riêng, Vue + Tailwind.
- `/ontapdtdm/`: trang riêng, HTML tĩnh trong `public/ontapdtdm/`.

## Chạy

```bash
npm install
npm run dev
```

Trước khi phát hành: `npm run lint`, `npm run typecheck`, `npm run build`. Đẩy lên nhánh `main` là trang tự phát hành.

## Sửa nội dung

Mọi nội dung của trang chính nằm trong `src/data/`, mỗi câu có bản `vi` và `en`.

| Muốn sửa | Tệp |
|---|---|
| Giới thiệu, dự án, công việc, kỹ năng, quote, tin nổi bật | `profile.ts` |
| Game, Riot ID | `games.ts` |
| Ảnh và nguồn ảnh | `photos.ts` |
| Chữ trên nút, tên các phần | `ui.ts` |

**Thêm mạng xã hội**: dán link vào `url` trong `socials`. Mạng nào để trống thì trang thật không hiện;
khi xem trên máy (`localhost`) nó vẫn hiện dạng ô "chưa có link" để biết chỗ.

**Thay ảnh minh hoạ bằng ảnh của mình**: chép ảnh vào `public/photos/`, sửa `src`, `width`, `height` và `alt` của ảnh đó
trong `photos.ts`, đặt `sample: false`, rồi bỏ `small`, `smallWidth` và `credit`.
Ảnh bìa còn được tải trước trong `index.html`; đổi tên tệp thì sửa cả ở đó.

**Đồ thị kỹ năng**: các nút lấy từ `skills`, đường nối tới dự án lấy từ `skillUses`, cả hai ở `profile.ts`. Tên kỹ năng ở hai
chỗ phải giống hệt nhau.

**Game và Riot ID**: sửa trong `games.ts`, mỗi game một tranh. Đổi tranh thì chép ảnh rộng khoảng 1600px vào `public/games/`
rồi sửa dòng `art(...)`, trong đó `focus` là chỗ có khuôn mặt nhân vật. Tranh thuộc Riot Games, được dùng theo [quy định của họ](https://www.riotgames.com/en/legal): trang phải
miễn phí, không bán hàng, không dùng logo, và giữ dòng thông báo tiếng Anh dưới slider.

**Thêm ảnh đại diện**: điền `avatar` trong `profile`. Khi để `null`, trang hiện chữ cái đầu của tên.

## Quy trình

Dự án dùng [Spec Kit](https://github.com/github/spec-kit). Đặc tả và kế hoạch nằm trong `specs/`.
