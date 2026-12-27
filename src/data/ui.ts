import type { Text } from './types'

export const sections = [
  { id: 'cong-viec', label: { vi: 'Công việc', en: 'Work' } },
  { id: 'du-an', label: { vi: 'Dự án', en: 'Projects' } },
  { id: 'ky-nang', label: { vi: 'Kỹ năng', en: 'Skills' } },
  { id: 'so-thich', label: { vi: 'Sở thích', en: 'Interests' } },
  { id: 'lien-he', label: { vi: 'Liên hệ', en: 'Contact' } },
] satisfies { id: string; label: Text }[]

export const interestChapters = [
  { id: 'ca-phe', num: '01', label: { vi: 'Cà phê', en: 'Coffee' } },
  { id: 'workout', num: '02', label: { vi: 'Workout', en: 'Workout' } },
  { id: 'giai-tri', num: '03', label: { vi: 'Giải trí', en: 'Games' } },
] satisfies { id: string; num: string; label: Text }[]

export const ui = {
  title: { vi: 'Nguyễn Viết Huy, AI Engineer', en: 'Nguyễn Viết Huy, AI Engineer' },
  skip: { vi: 'Đến nội dung chính', en: 'Skip to content' },
  top: { vi: 'Về đầu trang', en: 'Back to top' },
  nav: { vi: 'Các phần của trang', en: 'Page sections' },
  language: { vi: 'Ngôn ngữ', en: 'Language' },
  email: { vi: 'Viết email', en: 'Email me' },
  copy: { vi: 'Sao chép địa chỉ', en: 'Copy address' },
  copied: { vi: 'Đã sao chép', en: 'Copied' },
  highlights: { vi: 'Tin nổi bật', en: 'Highlights' },
  sample: { vi: 'Ảnh minh hoạ', en: 'Sample photo' },
  by: { vi: 'của', en: 'by' },
  previous: { vi: 'Trước', en: 'Previous' },
  next: { vi: 'Tiếp', en: 'Next' },
  close: { vi: 'Đóng', en: 'Close' },
  pause: { vi: 'Tạm dừng', en: 'Pause' },
  play: { vi: 'Chạy tiếp', en: 'Play' },
  interestsTitle: { vi: 'Sở thích', en: 'Off hours' },
  interestsLead: {
    vi: 'Ngoài giờ viết code: cà phê đen nguyên bản, tập luyện giữ nhịp và vài ván game thư giãn.',
    en: 'Away from the editor: straight black coffee, steady training, and a few matches to unwind.',
  },
  interestsNav: { vi: 'Các mục trong sở thích', en: 'Interest chapters' },
  workoutSlider: {
    vi: 'Vòng ảnh workout. Kéo để xoay hoặc dùng phím mũi tên trái, phải.',
    en: 'Workout photo wheel. Drag to spin, or use the left and right arrow keys.',
  },
  lightsOff: { vi: 'Tắt đèn', en: 'Lights off' },
  lightsOn: { vi: 'Bật đèn', en: 'Lights on' },
  hot: { vi: 'Nóng', en: 'Hot' },
  iced: { vi: 'Đá', en: 'Iced' },
  coffeeHint: { vi: 'Rê chuột hoặc vuốt lên ảnh để xem ly còn lại.', en: 'Move across the photo to peek at the other cup.' },
  gamesTitle: { vi: 'Giải trí', en: 'Games' },
  gameSlider: { vi: 'Slider game. Kéo hoặc dùng phím mũi tên trái, phải.', en: 'Game slider. Drag, or use the left and right arrow keys.' },
  copyRiotId: { vi: 'sao chép Riot ID', en: 'copy Riot ID' },
  noLink: { vi: 'chưa có link', en: 'no link yet' },
  toss: { vi: 'Tung lên', en: 'Toss them up' },
  pitHint: { vi: 'Kéo rồi ném thử, bấm để mở.', en: 'Drag and throw them, or click to open.' },
  source: { vi: 'Xem mã nguồn', en: 'View the code' },
  newTab: { vi: 'mở ở tab mới', en: 'opens in a new tab' },
  usedIn: { vi: 'Đã dùng trong', en: 'Used in' },
  skillCount: { vi: 'kỹ năng', en: 'skills' },
  goTo: { vi: 'Xem phần này', en: 'Go there' },
  graphHint: { vi: 'Kéo để xoay. Bấm một nút hoặc một nhóm để xem nó nối với gì.', en: 'Drag to turn it. Click a dot or a group to see what it connects to.' },
  workTitle: { vi: 'Công việc và học tập', en: 'Work and study' },
  images: { vi: 'ảnh', en: 'images' },
  contactKicker: { vi: 'Liên hệ', en: 'Contact' },
  contactTitle: { vi: 'Nhắn cho mình', en: 'Get in touch' },
  contactText: {
    vi: 'Về AI, công việc, hay đơn giản là chuyện cà phê và tập tành.',
    en: 'About AI, engineering work, or just coffee and training.',
  },
  credits: { vi: 'Nguồn ảnh', en: 'Photo credits' },
  // Câu Riot bắt buộc ghi khi dùng tranh của họ, giữ nguyên tiếng Anh: https://www.riotgames.com/en/legal
  riotNotice:
    'huii.id.vn was created under Riot Games\' "Legal Jibber Jabber" policy using assets owned by Riot Games. Riot Games does not endorse or sponsor this project.',
} satisfies Record<string, Text | string>
