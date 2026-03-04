import React, { useState } from 'react'
import styles from "./styles/Navbar.module.css"
import { FaBars, FaTimes } from 'react-icons/fa'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>Logo</div>
      
      <div className={styles.menuIcon} onClick={toggleMenu}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={`${styles.navItems} ${isOpen ? styles.active : ""}`}>
        <li className={styles.navItem} onClick={() => setIsOpen(false)}>Home</li>
        <li className={styles.navItem} onClick={() => setIsOpen(false)}>About Us</li>
        <li className={styles.navItem} onClick={() => setIsOpen(false)}>Find your PG</li>
      </ul>
    </nav>
  )
}

export default Navbar