import type { Credit, Game, Photo, Text } from './types'

export const riotId = 'huiihehe#Huii'

// Tranh thuộc Riot Games, dùng theo https://www.riotgames.com/en/legal: trang phi thương mại, không dùng logo,
// giữ dòng thông báo dưới slider. Đổi tranh: chép ảnh rộng khoảng 1600px vào public/games/ rồi sửa art(...) của game đó.
const riotCredit: Credit = { author: 'Riot Games', license: 'Legal Jibber Jabber', url: 'https://www.riotgames.com/en/legal' }

/** `focus` là chỗ có khuôn mặt nhân vật. Tấm khép lại chỉ còn một dải hẹp quanh chỗ này. */
const art = (file: string, width: number, height: number, focus: string, title: Text): Photo & { title: Text } => ({
  src: `/games/${file}.webp`,
  title,
  alt: title,
  width,
  height,
  focus,
  sample: true,
  credit: riotCredit,
})

export const games: Game[] = [
  {
    name: 'League of Legends',
    note: { vi: 'Tướng yêu thích:', en: 'Favourite champion:' },
    link: { label: 'Viego', url: 'https://www.leagueoflegends.com/en-us/champions/viego/' },
    art: art('viego-classic', 1600, 800, '78% 26%', { vi: 'Viego, Hắc Diệt Đế Vương', en: 'Viego, The Ruined King' }),
  },
  {
    name: 'Teamfight Tactics',
    note: { vi: 'Linh thú: Gwen Tiệm Trà Ngọt Ngào Hàng Hiệu Tí Nị', en: 'Tactician: Chibi Prestige Café Cuties Gwen' },
    art: art('gwen-cafe', 1600, 900, '49% 46%', { vi: 'Gwen Tiệm Trà Ngọt Ngào Tí Nị', en: 'Chibi Prestige Café Cuties Gwen' }),
  },
  {
    name: 'Valorant',
    note: { vi: 'Đặc vụ: Jett', en: 'Agent: Jett' },
    art: art('jett-agent', 1336, 668, '69% 22%', { vi: 'Jett', en: 'Jett' }),
  },
]
