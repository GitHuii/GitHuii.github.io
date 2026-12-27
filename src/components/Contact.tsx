import { ArrowUp, Mail } from 'lucide-react'
import { credits, profile } from '../data/profile'
import { ui } from '../data/ui'
import { useLang } from '../lib/i18n'
import { CopyButton } from './CopyButton'
import { EmailButton } from './EmailButton'
import { SocialPit } from './SocialPit'

export function Contact() {
  const { t } = useLang()

  return (
    <section className="contact" id="lien-he" aria-labelledby="h-lien-he">
      <div className="wrap contact-head">
        <div className="contact-intro">
          <p className="chapter-kicker">
            {t(ui.contactKicker)} · {t(profile.city)}
          </p>
          <h2 id="h-lien-he">{t(ui.contactTitle)}</h2>
          <p className="contact-lead">{t(ui.contactText)}</p>
        </div>
        <div className="contact-card">
          <a className="contact-address" href={`mailto:${profile.email}`}>
            <Mail aria-hidden />
            <span>{profile.email}</span>
          </a>
          <div className="actions">
            <EmailButton />
            <CopyButton text={profile.email} label={t(ui.copy)} />
          </div>
        </div>
      </div>
      <SocialPit />
      <footer className="wrap site-footer">
        <div className="footer-bar">
          <p className="footer-sign">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span className="footer-dot" aria-hidden>
              ·
            </span>
            <span className="footer-handle">{profile.handle}</span>
          </p>
          <a className="footer-top" href="#top">
            {t(ui.top)}
            <ArrowUp aria-hidden />
          </a>
        </div>
        <details className="footer-credits">
          <summary>{t(ui.credits)}</summary>
          <ul>
            {credits.map((photo) => (
              <li key={photo.src}>
                <span>{t(photo.alt)}</span>
                <small>
                  <a href={photo.credit.url} target="_blank" rel="noreferrer">
                    {photo.credit.author}
                  </a>{' '}
                  · {photo.credit.license}
                </small>
              </li>
            ))}
          </ul>
        </details>
      </footer>
    </section>
  )
}
