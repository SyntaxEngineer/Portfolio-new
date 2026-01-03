import React from 'react';
import { motion } from 'framer-motion';
import profileData from '../../data/profile.json';
import {RevealOnScroll} from '../RevealOnScroll';
import { TypeAnimation } from 'react-type-animation';

import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        {/* Text Section */}
        <motion.div 
          className={styles.textSection}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <RevealOnScroll>
            <p className={styles.greeting}>Hi, my name is</p>
            <h1 className={styles.name}>{profileData.name}</h1>
            {/* <h2 className={styles.role}>{profileData.role}.</h2> */}
            <h2 className={styles.role}>
              I am a{' '}
              
              <span className={styles.typingText}>
                <TypeAnimation
                  sequence={[
                    "Full Stack Developer", 
                    1500, // Wait 1.5s
                    ".NET Specialist",   
                    1500,
                    "Cloud Engineer (Azure)", 
                    1500,
                    "AI & ML Enthusiast",
                    1500
                  ]}
                  speed={50}
                  repeat={Infinity}
                />
              </span>
            </h2>
            <p className={styles.desc}>{profileData.tagline}</p>
          </RevealOnScroll>
          <div className={styles.btnGroup}>
            <a href={profileData.social.resume} className={styles.ctaBtn} target="_blank" rel="noopener noreferrer">Check Resume</a>
            <a href="#projects" className={styles.secondaryBtn}>View Work</a>
          </div>
        </motion.div>

        {/* Image Section */}
        <motion.div 
          className={styles.imageSection}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className={styles.imgWrapper}>
            {/* Make sure 'profile.png' is inside public/images/ */}
            <img src="/images/profile.png" alt="Mohan Kumar" className={styles.profileImg} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;