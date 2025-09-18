import React, { useRef } from 'react'
import styles from './Nav.module.css'

function Nav() {
  // Dark Light Mode
  const DarkMode = () => {
    document.body.setAttribute('data-theme', 'Dark')
  }
  const LightMode = () => {
    document.body.setAttribute('data-theme', 'Light')
  }

  const ThemeHandler = () => {
    if (document.body.getAttribute('data-theme') === 'Dark') {
      LightMode()
    } else {
      DarkMode()
    }
  }

  const menuRef = useRef()
  const menuHandler = () => {
    menuRef.current.classList.toggle(styles.navListOpen)
  }

  return (
    <nav className={styles.nav}>
      <div>
        <a href="#" className={styles.logoLink}>Kiran</a>
      </div>

      <ul ref={menuRef} className={styles.navList}>
        <li><a href="#home" className={styles.navLink}><i className="ri-home-3-line"></i> Home</a></li>
        <li><a href="#about" className={styles.navLink}><i className="ri-user-line"></i> About</a></li>
        <li><a href="#projects" className={styles.navLink}><i className="ri-id-card-line"></i> Projects</a></li>
        <li><a href="#service" className={styles.navLink}><i className="ri-instance-line"></i> Service</a></li>
        <li><a href="#testimonial" className={styles.navLink}><i className="ri-group-line"></i> Testimonial</a></li>        <li><a href="#" className={styles.navLink}><i className="ri-phone-line"></i> Contact</a></li>
      </ul>

      <div className={styles.navBtns}>
        <i className="ri-moon-line" onClick={ThemeHandler}></i>
        <i className="ri-menu-4-line" onClick={menuHandler}></i>
      </div>
    </nav>
  )
}

export default Nav
