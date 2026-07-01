import { useState, useEffect } from 'react'

const ScrollUp = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY >= 350)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <a href="#home" className={`scrollup${visible ? ' show-scroll' : ''}`} id="scroll-up">
      <i className="ri-arrow-up-line"></i>
    </a>
  )
}

export default ScrollUp
