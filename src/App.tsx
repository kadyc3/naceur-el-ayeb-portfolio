import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import AcademicProfile from './components/AcademicProfile'
import Research from './components/Research'
import Publications from './components/Publications'
import Projects from './components/Projects'
import Teaching from './components/Teaching'
import Leadership from './components/Leadership'
import Activities from './components/Activities'
import Gallery from './components/Gallery'
import Awards from './components/Awards'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useLang } from './i18n'

export default function App() {
  const { t } = useLang()

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-navy focus:px-5 focus:py-3 focus:text-sm focus:text-ivory"
      >
        {t.skip}
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <AcademicProfile />
        <Research />
        <Publications />
        <Projects />
        <Teaching />
        <Leadership />
        <Activities />
        <Gallery />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
