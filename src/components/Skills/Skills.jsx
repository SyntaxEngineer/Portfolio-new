import React from 'react';
import styles from './Skills.module.css';
import { RevealOnScroll } from '../RevealOnScroll';

// Ensure these images exist in your public/skills/ folder
const skills = [
  { name: "C#", icon: "/New folder/c.png" },
  { name: ".NET Core", icon: "/New folder/netcore.png" },
  { name: "React", icon: "/New folder/react.png" },
  { name: "Azure", icon: "/New folder/azure.png" },
  { name: "SQL Server", icon: "/New folder/sql.png" },
  { name: "Python", icon: "/New folder/python.png" },
  { name: "JavaScript", icon: "/New folder/javascript.png" },
//   { name: "TypeScript", icon: "/New folder/typescript.png" },
  { name: "TensorFlow", icon: "/New folder/tensorflow.png" },
//   { name: "Postman", icon: "/New folder/postman.png" },
  { name: "Git", icon: "/New folder/git.png" },
  { name: "Docker", icon: "/New folder/docker.png" }
];

const Skills = () => {
  return (
    <section id="skills" className={styles.container}>
      {/* FIX: Added width="100%" 
         This forces the animation wrapper to fill the container 
         instead of shrinking to fit the content.
      */}
      <RevealOnScroll width="100%">
        <h2 className="section-title">Technical Skills</h2>
        <p className={styles.subtitle}>The technologies I use to build scalable solutions.</p>
        
        <div className={styles.grid}>
          {skills.map((skill, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.iconWrapper}>
                 <img src={skill.icon} alt={skill.name} className={styles.icon} />
              </div>
              <span className={styles.name}>{skill.name}</span>
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
};

export default Skills;