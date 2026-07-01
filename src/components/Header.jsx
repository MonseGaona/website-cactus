import { useState, useEffect } from 'react'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [blurred, setBlurred] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setBlurred(window.scrollY >= 50)

      const sections = document.querySelectorAll('section[id]')
      const scrollDown = window.scrollY
      sections.forEach((section) => {
        const sectionHeight = section.offsetHeight
        const sectionTop = section.offsetTop - 58
        const sectionId = section.getAttribute('id')
        if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
          setActiveSection(sectionId)
        }
      })
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const navLinks = [
    { href: '#home', label: 'Home', id: 'home' },
    { href: '#new', label: 'News', id: 'new' },
    { href: '#shop', label: 'Shop', id: 'shop' },
    { href: '#care', label: 'Care', id: 'care' },
    { href: '#contact', label: 'Contact', id: 'contact' },
  ]

  return (
    <header className={`header${blurred ? ' blur-header' : ''}`} id="header">
      <nav className="nav container">
        <a href="#home" className="nav__logo">
          <i className="ri-cactus-line"></i> Cactus
        </a>

        <div className={`nav__menu${menuOpen ? ' show-menu' : ''}`} id="nav-menu">
          <ul className="nav__list">
            {navLinks.map(({ href, label, id }) => (
              <li className="nav__item" key={id}>
                <a
                  href={href}
                  className={`nav__link${activeSection === id ? ' active-link' : ''}`}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav__close" id="nav-close" onClick={closeMenu}>
            <i className="ri-close-line"></i>
          </div>
        </div>

        <div className="nav__actions">
          <i className="ri-user-line"></i>
          <i className="ri-shopping-cart-line"></i>
          <div className="nav__toggle" id="nav-toggle" onClick={() => setMenuOpen(true)}>
            <i className="ri-menu-line"></i>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
