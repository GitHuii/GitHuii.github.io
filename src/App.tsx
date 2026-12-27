import { Coffee } from './components/Coffee'
import { Contact } from './components/Contact'
import { Games } from './components/Games'
import { InterestsHeader } from './components/InterestsHeader'
import { ProfileHeader } from './components/ProfileHeader'
import { Projects } from './components/Projects'
import { QuoteBlock } from './components/QuoteBlock'
import { Skills } from './components/Skills'
import { TopBar } from './components/TopBar'
import { Work } from './components/Work'
import { Workout } from './components/Workout'
import { quotes } from './data/profile'

export function App() {
  return (
    <>
      <TopBar />
      <main id="main" tabIndex={-1}>
        <ProfileHeader />
        <Work />
        <Projects />
        <QuoteBlock quote={quotes.projects} />
        <Skills />
        <div id="so-thich" className="interests">
          <InterestsHeader />
          <Coffee />
          <QuoteBlock quote={quotes.workout} />
          <Workout />
          <Games />
        </div>
        <Contact />
      </main>
    </>
  )
}
