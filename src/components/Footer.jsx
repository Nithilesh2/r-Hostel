import React from 'react';
import styles from "./styles/Footer.module.css";
import { FaFacebookF, FaInstagram, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <h3>About Us</h3>
          <p>
            We are the trusted and preferred paying guest accommodation provider
            disrupting the Indian home rental industry by making shared living
            homes better and affordable to everyone in Hyderabad.
          </p>
        </div>

        <div className={styles.section}>
          <h3>Contact</h3>
          <div className={styles.contactItem}>
            <FaEnvelope /> <span>contact@Hostel.in</span>
          </div>
          <div className={styles.contactItem}>
            <FaPhoneAlt /> <span>+91 91508 81113</span>
          </div>
          <div className={styles.contactItem}>
            <FaMapMarkerAlt />
            <span>
              Hostel STAY SERVICES,<br />
              Plot No. 45, Beside Metro Station,<br />
              Miyapur, Hyderabad,<br />
              Telangana - 500049
            </span>
          </div>
        </div>

        <div className={styles.section}>
          <h3>Company Information</h3>
          <ul>
            <li>Hostel Hyderabad</li>
            <li>Contact Us</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
            <li>T&C</li>
            <li>Resident Rules</li>
            <li>List your Property</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h3>Follow Us</h3>
          <div className={styles.socials}>
            <div className={styles.iconCircle}><FaFacebookF /></div>
            <div className={styles.iconCircle}><FaInstagram /></div>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>© 2026 <strong>Hostel.</strong> All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;