import React from 'react'
import styles from "./styles/BoxTwoContainers.module.css"
import data from "../assets/fakeData"

const BoxTwoContainers = () => {
    return (
        <div className={styles.body}>
            {data.map((data) => {
                return (
                    <div className={styles.hero}>
                        <div className={styles.imageContainer}>
                            <img src={data.img} alt="hostel" className={styles.image} />
                        </div>

                        <div className={styles.content}>
                            <div className={styles.topRow}>
                                <div className={styles.left}>
                                    <div className={styles.hostelTitle}>{data.hostelTitle}</div>
                                    <div className={styles.hostelLocation}>{data.hostelLocation}</div>
                                </div>
                                <div className={styles.rightHostelFor}>{data.hostelFor}</div>
                            </div>

                            <div className={styles.bottomRow}>
                                <div className={styles.priceSection}>
                                    <p className={styles.rentLabel}>Rent starts at</p>
                                    <p className={styles.price}> {data.hostelRentPrice}</p>
                                </div>
                                <button className={styles.callButton}>Request Call Back</button>
                            </div>
                        </div>
                    </div>
                )
            })}

        </div>
    )
}

export default BoxTwoContainers