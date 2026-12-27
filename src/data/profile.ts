// Mọi nội dung cá nhân trên trang chính nằm ở đây. Ảnh nằm ở photos.ts, chữ trên nút ở ui.ts.
import { photos } from './photos'
import { games } from './games'
import type { Highlight, Job, Photo, PhotoSlide, Project, Quote, SkillGroup, Slide, Social } from './types'

export const profile = {
  name: 'Nguyễn Viết Huy',
  initial: 'H',
  handle: '@GitHuii',
  role: 'AI Engineer',
  city: { vi: 'Hà Nội', en: 'Hanoi, Vietnam' },
  bio: {
    vi: 'Kỹ sư AI tập trung vào NLP tiếng Việt, RAG và thị giác máy tính — thích biến bài toán nghiên cứu thành sản phẩm chạy thật. Rời màn hình là cà phê đen, phòng tập và vài ván game.',
    en: 'AI engineer focused on Vietnamese NLP, RAG, and computer vision — turning research into systems that actually ship. Away from the keyboard: black coffee, heavy iron, and a few Riot matches.',
  },
  email: 'nvhuyzxc@gmail.com',
  cover: photos.cover as Photo,
  // Khi có ảnh: { src: '/photos/avatar.webp', alt: {...}, width, height, sample: false }
  avatar: null as Photo | null,
}

// Dán link vào url là nút tự hiện. Để trống thì ẩn.
export const socials: Social[] = [
  { name: 'GitHub', url: 'https://github.com/GitHuii' },
  { name: 'Facebook', url: 'https://www.facebook.com/Huii.FB/' },
  { name: 'Instagram', url: 'https://www.instagram.com/huii.ins/' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@huiihehee' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/huii-in/' },
  { name: 'Discord', url: 'https://discord.com/users/1052229395596714014' },
]

export const projects: Project[] = [
  {
    id: 'policymate',
    name: 'PolicyMate AI',
    summary: {
      vi: 'Tra cứu và soạn thảo văn bản pháp chế.',
      en: 'Search and drafting for legal and policy documents.',
    },
    period: '08/2026 - 09/2026',
    metric: { value: { vi: '96,8%', en: '96.8%' }, label: { vi: 'Recall@3', en: 'Recall@3' } },
    points: [
      {
        vi: 'Chia văn bản theo Điều và Khoản, tìm kiếm lai trên Qdrant rồi xếp hạng lại, có chống prompt injection.',
        en: 'Splits documents by article and clause, runs hybrid search on Qdrant, then reranks, with prompt injection guards.',
      },
      {
        vi: 'Từ chối đúng cả 9/9 câu ngoài phạm vi. RAGAS Faithfulness 0,933 trên 40 ca.',
        en: 'Correctly refused all 9 out-of-scope questions. RAGAS Faithfulness 0.933 over 40 cases.',
      },
      {
        vi: 'Soạn thảo nhiều bước, đánh dấu chỗ thiếu căn cứ và xuất .docx. Đọc tài liệu scan bằng Gemini Vision.',
        en: 'Drafts in several steps, flags claims without a source and exports .docx. Reads scans with Gemini Vision.',
      },
    ],
    stack: ['FastAPI', 'LangGraph', 'Qdrant', 'Jina Reranker', 'Gemini API', 'Supabase', 'Next.js', 'pytest'],
    repo: 'https://github.com/GitHuii/PolicyMate-AI',
  },
  {
    id: 'captcha',
    name: 'CAPTCHA Solver',
    summary: { vi: 'Nhận diện CAPTCHA dạng chữ.', en: 'Reading text CAPTCHAs.' },
    period: '06/2026',
    metric: {
      value: { vi: '97,63%', en: '97.63%' },
      label: { vi: 'đọc đúng cả chuỗi', en: 'full strings read correctly' },
    },
    points: [
      {
        vi: 'Đúng 536 trên 549 ảnh kiểm tra, so với khoảng 85% của CRNN-CTC.',
        en: '536 of 549 test images correct, against roughly 85% for CRNN-CTC.',
      },
      {
        vi: 'Spatial Pooling CNN trên ResNet34/18 với 4 đầu ra, mỗi đầu 36 lớp, học từ 3.656 ảnh.',
        en: 'Spatial Pooling CNN on ResNet34/18 with 4 heads of 36 classes each, trained on 3,656 images.',
      },
      {
        vi: 'Ghép 4 mô hình cùng TTA. Có web suy luận và công cụ gán nhãn.',
        en: 'Ensembles 4 models with TTA. Ships with an inference web app and a labelling tool.',
      },
    ],
    stack: ['PyTorch', 'ResNet34/18', 'OpenCV', 'AdamW', 'TTA', 'Colab GPU'],
    repo: 'https://github.com/GitHuii/Captcha-Solver',
  },
  {
    id: 'vtc',
    name: 'VTC',
    summary: {
      vi: 'Khoá luận: đo độ tương đồng nghĩa của thuật ngữ kỹ thuật tiếng Việt.',
      en: 'Thesis: measuring semantic similarity between Vietnamese technical terms.',
    },
    period: '02/2026 - 05/2026',
    metric: {
      value: { vi: '0,702', en: '0.702' },
      label: { vi: 'tương quan Pearson của PhoBERT', en: 'Pearson correlation, PhoBERT' },
    },
    points: [
      {
        vi: 'Bộ dữ liệu 3.000 cặp từ tiếng Việt, khoảng 2.000 là thuật ngữ kỹ thuật, mỗi mẫu 10 người đánh giá.',
        en: 'A dataset of 3,000 Vietnamese word pairs, about 2,000 of them technical, each rated by 10 people.',
      },
      {
        vi: 'So sánh PhoBERT, mBERT và XLM-RoBERTa. PhoBERT dẫn đầu, Spearman 0,699.',
        en: 'Compared PhoBERT, mBERT and XLM-RoBERTa. PhoBERT came first, with a Spearman of 0.699.',
      },
      {
        vi: 'Phân tích hiện tượng co cụm vector trên XLM-RoBERTa.',
        en: 'Analysed how XLM-RoBERTa vectors collapse into tight clusters.',
      },
    ],
    stack: ['PyTorch', 'Transformers', 'PhoBERT', 'VnCoreNLP', 'CUDA', 'SciPy', 'Tkinter'],
    repo: 'https://github.com/GitHuii/VTC-Vietnamese-Technical-Context',
  },
]

export const jobs: Job[] = [
  {
    role: { vi: 'Kỹ sư tập sự, AI và khoa học dữ liệu', en: 'Junior engineer, AI and data science' },
    company: 'VinSOC',
    period: '09/2026 - 12/2026',
    // Chỉ mô tả chung: không nêu hệ thống, công cụ, số liệu hay chi tiết nội bộ.
    note: {
      vi: 'Nghiên cứu và thử nghiệm các mô hình học máy giúp phát hiện hành vi bất thường trên máy tính.',
      en: 'Researching and testing machine learning models that help detect unusual behaviour on computers.',
    },
  },
  {
    role: { vi: 'Thực tập sinh Backend .NET', en: '.NET backend intern' },
    company: 'TCSOFT',
    period: '01/2026 - 02/2026',
    note: {
      vi: 'Làm API cho thư viện số: đọc, lưu, tải và đánh giá tài liệu, đăng nhập bằng JWT và phân quyền theo vai trò.',
      en: 'Built the API of a digital library: reading, saving, downloading and rating documents, with JWT sign-in and roles.',
    },
    repo: 'https://github.com/HTChieens/DigitalLibrary',
  },
]

export const school = {
  name: { vi: 'Đại học Kinh tế - Kỹ thuật Công nghiệp', en: 'University of Economics - Technology for Industries' },
  short: 'UNETI',
  field: { vi: 'Công nghệ thông tin', en: 'Information technology' },
  period: '2022 - 2026',
}

export const skills: SkillGroup[] = [
  {
    name: { vi: 'Machine learning', en: 'Machine learning' },
    items: ['PyTorch', 'scikit-learn', 'Transformers', 'PhoBERT', 'DeBERTa-v3', 'SecureBERT', 'ResNet', 'CUDA', 'OpenVINO'],
  },
  {
    name: { vi: 'NLP, LLM và RAG', en: 'NLP, LLM and RAG' },
    items: ['LangGraph', 'RAG', 'Hybrid Search (RRF)', 'Jina Reranker', 'Gemini Vision OCR', 'Semantic Similarity', 'Guardrails'],
  },
  {
    name: { vi: 'Đánh giá và kiểm thử', en: 'Evaluation and testing' },
    items: ['TPR/FPR', 'Bootstrap CI', 'RAGAS', 'Sigma', 'MITRE ATT&CK', 'pytest'],
  },
  {
    name: { vi: 'Ngôn ngữ và backend', en: 'Languages and backend' },
    items: ['Python', 'C#', 'TypeScript', 'Java', 'C++', 'FastAPI', 'ASP.NET Core 8', 'EF Core', 'Next.js'],
  },
  {
    name: { vi: 'Dữ liệu và công cụ', en: 'Data and tools' },
    items: ['PostgreSQL', 'ClickHouse', 'Qdrant', 'SQL Server', 'MySQL', 'Docker', 'Git', 'VnCoreNLP'],
  },
]

// Kỹ năng nào đã dùng ở đâu, để vẽ đường nối trong đồ thị. Tên phải trùng với danh sách ở trên.
// VinSOC không có ở đây vì chi tiết công việc ở đó không công khai.
export const skillUses: { name: string; to: string; skills: string[] }[] = [
  {
    name: 'PolicyMate AI',
    to: 'du-an-policymate',
    skills: ['LangGraph', 'RAG', 'Hybrid Search (RRF)', 'Jina Reranker', 'Gemini Vision OCR', 'Guardrails', 'RAGAS', 'pytest', 'FastAPI', 'Next.js', 'Qdrant'],
  },
  { name: 'CAPTCHA Solver', to: 'du-an-captcha', skills: ['PyTorch', 'ResNet'] },
  { name: 'VTC', to: 'du-an-vtc', skills: ['PyTorch', 'Transformers', 'PhoBERT', 'CUDA', 'Semantic Similarity', 'VnCoreNLP'] },
  { name: 'TCSOFT', to: 'cong-viec', skills: ['ASP.NET Core 8', 'EF Core', 'SQL Server', 'Docker'] },
]

// Gym là chính, fixed gear là một mục trong cùng slider.
export const workout: PhotoSlide[] = [
  {
    tag: { vi: 'Kiểm soát', en: 'Control' },
    title: { vi: 'Đòn cong', en: 'Curl bar' },
    text: {
      vi: 'Nhịp tập chậm, cảm nhận trọn độ căng trên từng rep. Ít áp lực lên cổ tay hơn, kiểm soát động tác tốt hơn.',
      en: 'Slow tempo, full tension on every rep. Kinder on the wrists, stricter on form.',
    },
    photo: photos.bars,
  },
  {
    tag: { vi: 'Tiến bộ', en: 'Progression' },
    title: { vi: 'Thêm bánh', en: 'Load the bar' },
    text: {
      vi: 'Tiến bộ không đến từ một buổi bùng nổ, mà từ việc đều đặn gắn thêm từng bánh tạ nhỏ qua mỗi tuần.',
      en: 'Progress rarely comes from one heroic session — it comes from adding one small plate, week after week.',
    },
    photo: photos.plates,
  },
  {
    tag: { vi: 'Cân bằng', en: 'Balance' },
    title: { vi: 'Tạ đơn', en: 'Dumbbells' },
    text: {
      vi: 'Không có thanh đòn nào gánh hộ bên yếu. Mỗi tay tự giữ thăng bằng, thiếu ở đâu lộ ra ngay ở đó.',
      en: 'No barbell to hide an imbalance. Each arm carries its own weight, and weak links show up immediately.',
    },
    photo: photos.dumbbells,
  },
  {
    tag: { vi: 'Tĩnh lặng', en: 'Focus' },
    title: { vi: 'Sàn trống', en: 'Quiet floor' },
    text: {
      vi: 'Khoảnh khắc dễ chịu nhất là lúc phòng tập thưa người: không phải chờ máy, chỉ còn nhịp thở và tiếng tạ chạm sàn.',
      en: 'The best hour is an empty gym: no waiting for racks, just steady breathing and iron meeting rubber.',
    },
    photo: photos.floor,
  },
  {
    tag: { vi: 'Nhịp điệu', en: 'Cadence' },
    title: { vi: 'Fixed gear', en: 'Fixed gear' },
    text: {
      vi: 'Một tầng líp, không phanh thả trớn. Bánh sau còn quay là chân còn đạp — cách gọn nhất để xả đầu óc sau giờ làm.',
      en: 'One gear, no coasting. If the rear wheel spins, the pedals move — the cleanest way to clear my head after work.',
    },
    photo: photos.fixedGear,
  },
]

export const coffee = {
  title: { vi: 'Cà phê đen', en: 'Black coffee' },
  text: {
    vi: 'Giữ nguyên vị đắng sạch, không đường. Một nghi thức nhỏ mở đầu mỗi ngày trước khi mở trình soạn mã.',
    en: 'Clean bitterness, zero sugar. A quiet ritual before the code editor opens.',
  },
  notes: {
    vi: ['Đen nguyên bản', 'Không đường'],
    en: ['Straight black', 'Zero sugar'],
  },
  modes: {
    hot: {
      title: { vi: 'Đen nóng', en: 'Hot black' },
      text: {
        vi: 'Sáng sớm yên tĩnh, một tách nóng để gom lại sự tập trung cho những bài toán sâu.',
        en: 'Quiet mornings, a steaming cup to lock into deep work.',
      },
    },
    iced: {
      title: { vi: 'Đen đá', en: 'Iced black' },
      text: {
        vi: 'Đầu giờ chiều cần thêm chút tỉnh táo cho phiên debug dài hay buổi tập muộn.',
        en: 'Afternoon reset to stay sharp through long debugging or late training.',
      },
    },
  },
  hot: photos.coffeeBlack as Photo,
  iced: photos.coffeeIced as Photo,
}

// Có thể thay nguyên câu quote cá nhân của mình ngay tại đây.
export const quotes: Record<'projects' | 'workout', Quote> = {
  projects: {
    text: {
      vi: 'Làm cho chạy được mới là bước đầu; làm cho đủ gọn, đủ thật và dùng được mỗi ngày mới là phần khó.',
      en: 'Getting it to work is only step one; making it simple, honest, and dependable every day is the real craft.',
    },
    source: { vi: 'Ghi chú làm nghề', en: 'Engineering note' },
  },
  workout: {
    text: {
      vi: 'Một ly cà phê đen cho đầu óc tỉnh táo, một buổi tập nặng cho tinh thần vững vàng.',
      en: 'Black coffee to keep the mind sharp, heavy training to keep the spirit steady.',
    },
    source: { vi: 'Nhịp sống ngoài giờ', en: 'Daily rhythm' },
  },
}

// Tin nổi bật dưới tên. Dùng lại slide của các phần bên dưới.
export const highlights: Highlight[] = [
  {
    id: 'ai',
    label: { vi: 'Dự án', en: 'Projects' },
    slides: projects.map(
      (project): Slide => ({ title: { vi: project.name, en: project.name }, text: project.metric.label, big: project.metric.value }),
    ),
  },
  {
    id: 'coffee',
    label: { vi: 'Cà phê', en: 'Coffee' },
    slides: [
      { title: coffee.modes.hot.title, text: coffee.modes.hot.text, photo: coffee.hot },
      { title: coffee.modes.iced.title, text: coffee.modes.iced.text, photo: coffee.iced },
    ],
  },
  { id: 'workout', label: { vi: 'Workout', en: 'Workout' }, slides: workout },
  {
    id: 'game',
    label: { vi: 'Game', en: 'Games' },
    slides: [
      {
        title: { vi: 'Game của Riot', en: 'Riot games' },
        text: { vi: 'LoL, TFT và Valorant.', en: 'LoL, TFT and Valorant.' },
        photo: photos.gameKeys,
      },
      ...games.map((game): Slide => ({ title: game.art.title, text: { vi: game.name, en: game.name }, photo: game.art })),
    ],
  },
]

export const credits = Object.values(photos)
