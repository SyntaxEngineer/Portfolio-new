import React from 'react';
import { RevealOnScroll } from '../RevealOnScroll';
import styles from './About.module.css';

const About = () => {
  // Small list of recent tech to make the section feel "active"
  const recentTech = [
    "C# & .NET 8",
    "React.js",
    "Azure Cloud",
    "Python",
    "SQL Server",
    "TensorFlow"
  ];

  return (
    <section id="about" className={styles.container}>
      <RevealOnScroll>
        <h2 className="section-title">About Me</h2>
      </RevealOnScroll>

      <div className={styles.content}>
        {/* Left Side: Text */}
        <div className={styles.textColumn}>
          <RevealOnScroll>
            <p>
              Hello! My name is <span>Mohan Kumar</span>, and I enjoy creating things that live on the internet. 
              My journey started with a fascination for how things work, leading me to pursue 
              <span className={styles.highlight}> Mechatronics Engineering</span> and later diving deep into 
              software development.
            </p>
            
            <p>
              Fast-forward to today, and I’ve had the privilege of working at a 
              <span className={styles.highlight}> leading IT consultancy (Cognizant)</span>. 
              My main focus these days is building accessible, inclusive products and digital experiences 
              for a variety of clients.
            </p>

            <p>
              I am also currently upgrading my skills with an <span className={styles.highlight}>M.Tech in AI & ML</span> 
              from BITS Pilani. My goal is to <span className={styles.highlight}>bridge the gap</span> between 
              robust enterprise software and the emerging capabilities of Artificial Intelligence.
            </p>

            <p className={styles.techIntro}>Here are a few technologies I’ve been working with recently:</p>
            
            <ul className={styles.techList}>
              {recentTech.map((tech, i) => (
                <li key={i}>{tech}</li>
              ))}
            </ul>
          </RevealOnScroll>
        </div>

        {/* Right Side: Image (Optional - if you want to move your profile pic here later) */}
      </div>
    </section>
  );
};

export default About;