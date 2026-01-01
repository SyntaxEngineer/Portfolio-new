import React from 'react';
import { motion } from 'framer-motion';
import profileData from '../../data/profile.json';
import styles from './Contact.module.css';

const Contact = () => {
  return (
    <section id="contact" className={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={styles.content}
      >
        <p className={styles.overline}>What's Next?</p>
        <h2 className={styles.title}>Get In Touch</h2>
        <p className={styles.text}>
          I am currently looking for new opportunities as a .NET Full Stack Developer. 
          Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <a href={`mailto:${profileData.social.email}`} className={styles.emailBtn}>
          Say Hello
        </a>
      </motion.div>
    </section>
  );
};

export default Contact;