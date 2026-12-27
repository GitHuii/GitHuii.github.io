# Data model

Dữ liệu tĩnh ở `src/data/`, kiểu ở `src/data/types.ts`. `Text` là `{ vi, en }`.

- **Photo**: `src`, `small`, `width`, `height`, `alt: Text`, `focus?`, `sample` (true = ảnh minh hoạ), `credit { author, license, url }?`
  - `sample = true` bắt buộc có `credit`.
- **Profile**: `name`, `initial`, `handle`, `role`, `city: Text`, `bio: Text`, `email`, `avatar: Photo | null`
- **Social**: `name`, `url` (để trống thì chỉ hiện ô chờ trên localhost)
- **Project**: `id`, `name`, `summary: Text`, `period`, `metric { value: Text, label: Text }`, `points: Text[]`, `stack[]`, `repo`
- **Job**: `role: Text`, `company`, `period`, `note?: Text`, `repo?`
- **SkillGroup**: `name: Text`, `items[]`
- **SkillUse**: `name`, `to` (id của phần cần cuộn tới), `skills[]` (tên trùng với `items` của SkillGroup)
- **Game**: `name`, `note: Text`, `link?`, `art` (Photo thêm `title: Text`); `riotId` là chuỗi riêng cùng tệp
- **Slide**: `title: Text`, `text: Text`, `photo?: Photo`, `big?: Text`
- **Highlight**: `id`, `label: Text`, `slides: Slide[]`
- **Quote**: `text: Text`, `author`, `source: Text`
