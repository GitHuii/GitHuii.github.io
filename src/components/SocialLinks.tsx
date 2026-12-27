import { Link2 } from 'lucide-react'
import { siDiscord, siFacebook, siGithub, siInstagram, siTiktok } from 'simple-icons'
import { socials } from '../data/profile'
import type { Social } from '../data/types'
import { ui } from '../data/ui'
import { useLang } from '../lib/i18n'

const linkedinPath =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'

// Mạng không có biểu tượng ở đây vẫn dùng được, sẽ hiện biểu tượng liên kết.
const iconPaths: Record<string, string> = {
  GitHub: siGithub.path,
  Facebook: siFacebook.path,
  Instagram: siInstagram.path,
  TikTok: siTiktok.path,
  LinkedIn: linkedinPath,
  Discord: siDiscord.path,
}

export function SocialIcon({ name }: { name: string }) {
  const path = iconPaths[name]
  if (!path) return <Link2 aria-hidden />
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d={path} />
    </svg>
  )
}

// Khi xem trên máy mình, mạng chưa có link vẫn hiện dạng ô chờ để biết chỗ của nó. Trang thật thì ẩn.
const onMyMachine = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
export const shownSocials: Social[] = socials.filter((social) => social.url || onMyMachine)

/** Hàng biểu tượng ở phần hồ sơ. Rê chuột thì nút phồng lên, hai nút bên cạnh phồng theo. */
export function SocialDock() {
  const { t } = useLang()
  return (
    <ul className="dock">
      {shownSocials.map(({ name, url }) => (
        <li key={name}>
          {url ? (
            <a href={url} target="_blank" rel="me noreferrer" title={name}>
              <SocialIcon name={name} />
              <span className="sr">
                {name} ({t(ui.newTab)})
              </span>
            </a>
          ) : (
            <span title={`${name}: ${t(ui.noLink)}`}>
              <SocialIcon name={name} />
              <span className="sr">
                {name}: {t(ui.noLink)}
              </span>
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}
