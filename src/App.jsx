import AboutSection from "./components/AboutSection"
import Contacto from "./components/Contacto"
import Footer from "./components/Footer"
import { HeroSection } from "./components/HeroSection"
import { Navbar } from "./components/Navbar"
import Project from "./components/Projects"
import StackSection from "./components/StackSection"

function App() {

  return (
    <main className="min-h-screen font-sans bg-slate-950">
      <Navbar/>
      <HeroSection/>
      <AboutSection/>
      <Project/>
      <StackSection/>
      <Contacto/>
      <Footer/>
    </main>
  )
}

export default App
