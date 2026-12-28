import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Menu from './components/Menu.jsx'
import Story from './components/Story.jsx'
import Reviews from './components/Reviews.jsx'
import Contact from './components/Contact.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'
import Gallery from './components/Gallery.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main id="top" className="flex-1">
        <Hero />
        <Menu />
        <Story />
        <Gallery/>
        <Reviews />
        <Contact />
        <Visit />
      </main>
      <Footer />
    </div>
  )
}
