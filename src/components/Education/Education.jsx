import React from 'react';
import { motion } from 'framer-motion';
import data from '../../data/profile.json';
import {RevealOnScroll} from '../RevealOnScroll';
import styles from './Education.module.css';

const Education = () => {
  return (
    <section id="education" className={styles.container}>
      <revealOnScroll>
      <h2 className="section-title">Education & Certifications</h2>
      
      <div className={styles.content}>
        {/* COLUMN 1: Education */}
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
              {/* Logo Box */}
              <div className={styles.logoWrapper}>
                 <img src={edu.logo} alt={edu.school} className={styles.logo} />
              </div>

              {/* Text Content */}
              <div>
                <h4 className={styles.degree}>{edu.degree}</h4>
                <p className={styles.school}>{edu.school}</p>
                <span className={styles.year}>{edu.year}</span>
                <p className={styles.desc}>{edu.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* COLUMN 2: Certifications */}
        <div className={styles.column}>
          <h3>Certifications</h3>
          <ul className={styles.certList}>
            {data.certifications.map((cert, index) => (
              <motion.li 
                key={index}
                className={styles.certItem}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Small Logo Icon */}
                <div className={styles.smallLogoWrapper}>
                   <img src={cert.logo} alt={cert.issuer} className={styles.logo} />
                </div>
                
                <div>
                   <span className={styles.certName}>{cert.name}</span>
                   <span className={styles.issuer}> - {cert.issuer}</span>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      </revealOnScroll>
    </section>
  );
};

export default Education;