import { Lightbulb, LightbulbOff } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../data/profile'
import { ui } from '../data/ui'
import { followPointer } from '../lib/hooks'
import { useLang } from '../lib/i18n'
import { EmailButton } from './EmailButton'
import { Highlights } from './Highlights'
import { Picture, SampleNote } from './Picture'
import { SocialDock } from './SocialLinks'

export function ProfileHeader() {
  const { t } = useLang()
  const [lit, setLit] = useState(true)
  return (
    <section className="wrap profile" id="top">
      <div className="cover" data-lit={lit} {...followPointer}>
        <Picture photo={profile.cover} sizes="(min-width: 1200px) 1152px, 100vw" eager />
        <button type="button" className="switch" onClick={() => setLit((value) => !value)}>
          {lit ? <LightbulbOff aria-hidden /> : <Lightbulb aria-hidden />}
          {t(lit ? ui.lightsOff : ui.lightsOn)}
        </button>
      </div>
      <div className="avatar">
        {profile.avatar ? <Picture photo={profile.avatar} sizes="160px" eager /> : <span aria-hidden>{profile.initial}</span>}
      </div>
      <div className="identity">
        <h1>{profile.name}</h1>
        <p className="role">
          {profile.role}, {t(profile.city)}
        </p>
      </div>
      <SampleNote photo={profile.cover} className="cover-note" />
      <p className="bio">{t(profile.bio)}</p>
      <div className="actions">
        <EmailButton />
        <SocialDock />
      </div>
      <Highlights />
    </section>
  )
}
