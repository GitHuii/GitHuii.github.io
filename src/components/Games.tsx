import type { CSSProperties } from 'react'
import { games, riotId } from '../data/games'
import { ui } from '../data/ui'
import { useLang } from '../lib/i18n'
import { useSlider } from '../lib/useSlider'
import { CopyButton } from './CopyButton'
import { Picture } from './Picture'
import { SliderControls } from './SliderControls'

/** Ba tấm gập như bình phong: tấm đang chọn mở rộng, các tấm còn lại khép lại hai bên. */
export function Games() {
  const { t } = useLang()
  const { index, step, go, bind } = useSlider(games.length)

  return (
    <section className="wrap section games" id="giai-tri" aria-labelledby="h-giai-tri">
      <div className="games-head">
        <div className="games-title">
          <p className="chapter-kicker">03 · Riot Games</p>
          <h3 id="h-giai-tri" className="games-heading">
            {t(ui.gamesTitle)}
          </h3>
        </div>
        <p className="games-riot">
          Riot ID
          <CopyButton text={riotId} label={riotId} spoken={t(ui.copyRiotId)} />
        </p>
      </div>
      <div className="screen" tabIndex={0} role="group" aria-roledescription="carousel" aria-label={t(ui.gameSlider)} {...bind}>
        {games.map(({ name, art }, i) => (
          <div
            key={name}
            className="panel"
            data-side={i === index ? 'on' : i < index ? 'before' : 'after'}
            style={{ '--at': parseFloat(art.focus ?? '50') / 100 } as CSSProperties}
            onClick={() => go(i)}
            aria-hidden
          >
            <Picture photo={art} sizes="(min-width: 900px) 860px, 100vw" decorative />
          </div>
        ))}
      </div>
      <div className="games-foot">
        <div className="stack" aria-live="polite">
          {games.map((game, i) => (
            <div key={game.name} data-on={i === index || undefined} aria-hidden={i !== index} inert={i !== index}>
              <h4>{game.name}</h4>
              <p>
                {t(game.note)}{' '}
                {game.link && (
                  <a href={game.link.url} target="_blank" rel="noreferrer">
                    {game.link.label}
                    <span className="sr"> ({t(ui.newTab)})</span>
                  </a>
                )}
              </p>
            </div>
          ))}
        </div>
        <SliderControls labels={games.map((game) => game.name)} index={index} step={step} go={go} />
      </div>
      <small className="sample" lang="en">
        {ui.riotNotice}
      </small>
    </section>
  )
}
