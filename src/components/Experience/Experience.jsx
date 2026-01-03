import React from 'react';
import data from '../../data/experience.json';
import {RevealOnScroll} from '../RevealOnScroll';

import styles from './Experience.module.css';

const Experience = () => {
  return (
    <section id="experience" className={styles.container}>
      <RevealOnScroll>
      <h2 className="section-title">Where I've Worked</h2>
      
      <div className={styles.timeline}>
        {data.map((job, index) => (
          <div key={index} className={styles.jobCard}>
            <div className={styles.header}>
              <div className={styles.logoContainer}>
                <img src={job.logo} alt={job.company} className={styles.logo} />
              </div>
              
              <div>
                <h3>{job.role} <span className={styles.company}>@ {job.company}</span></h3>
                <span className={styles.duration}>{job.duration}</span>
              </div>
            </div>
            
            <ul className={styles.list}>
              {job.highlights.map((point, idx) => (
                <li 
                  key={idx} 
                  // This allows you to use <b> tags in your JSON file
                  dangerouslySetInnerHTML={{ __html: point }} 
                />
              ))}
            </ul>
          </div>
        ))}
      </div>
      </RevealOnScroll>
    </section>
  );
};

export default Experience;