import React from 'react';
import styles from './ProjectCard.module.css';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { RevealOnScroll } from '../RevealOnScroll';

export const ProjectCard = ({ project }) => {
  const { title, description, tech, image, links } = project;

  return (
    <div className={styles.container}>
      <RevealOnScroll>
      {/* Image Section */}
      <div className={styles.imageContainer}>
         <img src={image} alt={`Screenshot of ${title}`} className={styles.image} />
      </div>

      <div className={styles.cardContent}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        
        {/* Skills "Pills" - Text Only */}
        <ul className={styles.skills}>
          {tech.map((skill, id) => (
            <li key={id} className={styles.skill}>
              {skill}
            </li>
          ))}
        </ul>

        {/* Links Section */}
        <div className={styles.links}>
            {links?.github && (
                <a href={links.github} target="_blank" rel="noopener noreferrer" className={styles.link}>
                    <FaGithub /> Source
                </a>
            )}
            {links?.demo && (
                <a href={links.demo} target="_blank" rel="noopener noreferrer" className={styles.link}>
                    <FaExternalLinkAlt /> Demo
                </a>
            )}
        </div>
      </div>
      </RevealOnScroll>
    </div>
  );
};