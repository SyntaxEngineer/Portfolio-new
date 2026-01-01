import React from 'react';
import { motion } from 'framer-motion';
import data from '../../data/profile.json';
import styles from './Education.module.css';

const Education = () => {
  return (
    <section id="education" className={styles.container}>
      <h2 className="section-title">Education & Certifications</h2>
      
      <div className={styles.content}>
        {/* Education List */}
        <div className={styles.column}>
          <h3>Degrees</h3>
          {data.education.map((edu, index) => (
            <motion.div 
              key={index} 
              className={styles.item}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <h4 className={styles.degree}>{edu.degree}</h4>
              <p className={styles.school}>{edu.school}</p>
              <span className={styles.year}>{edu.year}</span>
              <p className={styles.desc}>{edu.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Certifications List */}
        <div className={styles.column}>
          <h3>Certifications</h3>
          <ul className={styles.certList}>
            {data.certifications.map((cert, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <span>▹</span> {cert.name} <span className={styles.issuer}>- {cert.issuer}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Education;