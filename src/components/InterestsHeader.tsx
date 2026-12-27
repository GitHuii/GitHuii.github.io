import { interestChapters, ui } from '../data/ui'
import { useLang } from '../lib/i18n'

export function InterestsHeader() {
  const { t } = useLang()

  return (
    <header className="wrap interests-head">
      <div className="interests-intro">
        <h2 id="h-so-thich">{t(ui.interestsTitle)}</h2>
        <p>{t(ui.interestsLead)}</p>
      </div>
      <nav className="interests-pills" aria-label={t(ui.interestsNav)}>
        {interestChapters.map((chapter) => (
          <a key={chapter.id} href={`#${chapter.id}`}>
            <span aria-hidden>{chapter.num}</span>
            {t(chapter.label)}
          </a>
        ))}
      </nav>
    </header>
  )
}
