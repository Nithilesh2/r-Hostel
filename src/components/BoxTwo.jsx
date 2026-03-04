import React from 'react'
import styles from "./styles/BoxTwo.module.css"
import BoxTwoContainers from './BoxTwoContainers'

const BoxTwo = () => {
  return (
    <>
        <div className={styles.body}>
            <div className={styles.top}>
                Our Hostels in Hyderabad
            </div>
            <BoxTwoContainers />
        </div>
    </>
  )
}

export default BoxTwo