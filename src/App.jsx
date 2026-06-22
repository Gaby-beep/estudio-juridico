import Header from './components/Header'
import Hero from './components/Hero'
import Values from './components/Values'
import ValueDetail from './components/ValueDetail'
import PracticeAreas from './components/PracticeAreas'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsappButton from './components/WhatsappButton'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Values />
        <ValueDetail />
        <PracticeAreas />
        <Team />
        <Contact />
      </main>
      <Footer />
      <WhatsappButton />
    </>
  )
}

export default App
