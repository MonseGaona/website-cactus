import { useEffect } from 'react'
import ScrollReveal from 'scrollreveal'
import Header from './components/Header'
import Home from './components/Home'
import New from './components/New'
import Shop from './components/Shop'
import Care from './components/Care'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollUp from './components/ScrollUp'

function App() {
  useEffect(() => {
    const sr = ScrollReveal({
      origin: 'top',
      distance: '80px',
      duration: 2500,
      delay: 300,
    })

    sr.reveal('.home__img, .care__img, .contact__content, .footer')
    sr.reveal('.home__data, .care__list, .contact__img', { delay: 500 })
    sr.reveal('.new__card', { delay: 500, interval: 100 })
    sr.reveal('.shop__card', { interval: 500 })
  }, [])

  return (
    <>
      <Header />
      <main className="main">
        <Home />
        <New />
        <Shop />
        <Care />
        <Contact />
      </main>
      <Footer />
      <ScrollUp />
    </>
  )
}

export default App
