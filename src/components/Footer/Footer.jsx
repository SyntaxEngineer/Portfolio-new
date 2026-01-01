import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import profileData from '../../data/profile.json';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.socials}>
        <a href={profileData.social.github} target="_blank" rel="noopener noreferrer"><FaGithub /></a>
        <a href={profileData.social.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
      </div>
      <p className={styles.copy}>
        Designed & Built by {profileData.name}
      </p>
    </footer>
  );
};

export default Footer;