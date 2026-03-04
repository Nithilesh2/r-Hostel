import { useState, useEffect } from "react"
import { FaChevronUp } from "react-icons/fa"
import BoxOne from "../components/BoxOne"
import BoxThree from "../components/BoxThree"
import BoxTwo from "../components/BoxTwo"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import styles from "./styles/App.module.css"

function App() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <div className={styles.hero}>
        <div className={styles.navbarContainer}>
          <Navbar />
        </div>
        <BoxOne />
      </div>
      
      <BoxTwo />
      <BoxThree />
      <Footer />

      {isVisible && (
        <button className={styles.scrollTop} onClick={scrollToTop}>
          <FaChevronUp />
        </button>
      )}
    </>
  )
}

export default App