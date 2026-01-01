import React, { useState } from 'react';
import styles from './Navbar.module.css';
import { FaBars, FaTimes } from 'react-icons/fa'; // Requires: npm install react-icons

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const handleClick = () => setNav(!nav);

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <a href="#">M<span>.</span></a>
      </div>

      {/* Desktop Menu */}
      <ul className={styles.menu}>
        <li><a href="#about">About</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#projects">Work</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="/resume.pdf" target="_blank" className={styles.resumeBtn}>Resume</a></li>
      </ul>

      {/* Hamburger */}
      <div className={styles.hamburger} onClick={handleClick}>
        {nav ? <FaTimes size={30} /> : <FaBars size={30} />}
      </div>

      {/* Mobile Menu */}
      <ul className={nav ? `${styles.mobileMenu} ${styles.active}` : styles.mobileMenu}>
        <li onClick={handleClick}><a href="#about">About</a></li>
        <li onClick={handleClick}><a href="#experience">Experience</a></li>
        <li onClick={handleClick}><a href="#projects">Work</a></li>
        <li onClick={handleClick}><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;