import React from 'react'
import styles from "./styles/BoxThree.module.css"

const BoxThree = () => {
  return (
    <div className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.infoSection}>
          <h2 className={styles.title}>Our Main Branch</h2>
          <p className={styles.address}>
            Plot No. 123, Near Metro Station,<br />
            Miyapur, Hyderabad, Telangana 500049
          </p>
          <div className={styles.contactInfo}>
            <span><strong>Email:</strong> contact@hostel.com</span>
            <span><strong>Phone:</strong> +91 98765 43210</span>
          </div>
        </div>

        <div className={styles.mapSection}>
          <iframe
            title="Hostel Main Branch"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.275141018698!2d78.3444453751662!3d17.49438298341144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9266e7617c4f%3A0x627d351336c57f20!2sMiyapur%20Metro%20Station!5e0!3m2!1sen!2sin!4v1709550000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  )
}

export default BoxThree