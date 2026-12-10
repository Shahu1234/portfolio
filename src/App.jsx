import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Robotics from './components/Robotics.jsx'
import Contact from './components/Contact.jsx'
import useReveal from './components/useReveal.js'

export default function App() {
  useReveal()
  const year = new Date().getFullYear()

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Services />
        <About />
        <Robotics />
        <Contact />
      </main>
      <footer className="site-footer">
        <img src="s-mark.png" alt="" width="72" height="72" className="site-footer__mark" />
        <p>© {year} Shahajadi Akter · Designed in Dhaka</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}
