import React from 'react'
import styles from "./styles/BoxOne.module.css"

const BoxOne = () => {
    return (
        <div className={styles.body}>
            <div className={styles.oneContainer}>
                Feel At Home, Away From Home
            </div>
            <div className={styles.twoContainer}>
                Safe & Comfortable Boys and Girls Hostel
            </div>
            <div className={styles.threeContainer}>
                Affordable rooms with security, hygiene and homely food - designed for students and working professionals.
            </div>
        </div>
    )
}

export default BoxOne