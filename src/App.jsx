import './App.css'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import Header from './Components/Header/Header'
import Nav from './Components/Nav/Nav'
import Service from './Components/Service/Service'
import Resume from './Components/Resume/Resume'
import Testimonial from './Components/Testimonial/Testimonial'
import Projects from './Components/Projects/Projects'
import Footer from './Components/Footer/Footer'

function App() {
  return(
    <>
      <Nav/>
      <Header/>
      <About/>
      <Resume/>
      <Projects/>
      <Service/>
      <Testimonial/>
      <Contact/>
      <Footer/>
    </>
  )
}

export default App
