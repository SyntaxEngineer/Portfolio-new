// import React from 'react';
// import { motion } from 'framer-motion';
// import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
// import data from '../../data/projects.json';


// import styles from './Projects.module.css';

// const Projects = () => {
//   return (
//     <section id="projects" className={styles.container}>
//       <motion.h2 className="section-title" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
//         Some Things I've Built
//       </motion.h2>

//       <div className={styles.grid}>
//         {data.map((project, index) => (
//           <motion.div 
//             key={index}
//             className={styles.card}
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: index * 0.1 }}
//           >
//             {/* v--- ADDED THIS IMAGE TAG ---v */}
//             <div className={styles.imageContainer}>
//                <img src={project.image} alt={project.title} className={styles.projectImage} />
//             </div>

//             <div className={styles.cardContent}>
//                 <div className={styles.cardHeader}>
//                   <h3 className={styles.title}>{project.title}</h3>
//                   <div className={styles.links}>
//                     {project.links.github && (
//                       <a href={project.links.github} target="_blank" rel="noopener noreferrer"><FaGithub /></a>
//                     )}
//                     {project.links.demo && (
//                       <a href={project.links.demo} target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /></a>
//                     )}
//                   </div>
//                 </div>

//                 <div className={styles.description}>
//                   <p>{project.description}</p>
//                 </div>

//                 <ul className={styles.techList}>
//                   {project.tech.map((tech, i) => (
//                     <li key={i}>{tech}</li>
//                   ))}
//                 </ul>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Projects;

import React from 'react';
// 1. Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// 2. Import Swiper modules
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import {RevealOnScroll} from '../RevealOnScroll';
// 3. Import Swiper styles (Required)
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import styles from './Projects.module.css';
import projects from '../../data/projects.json';
import { ProjectCard } from './ProjectCard';

const Projects = () => {
  return (
    <section className={styles.container} id="projects">
      <revealOnScroll>
      <h2 className={styles.title}>Projects</h2>
      </revealOnScroll>
      
      {/* Swiper Component */}
      <Swiper
        className={styles.swiperContainer}
        modules={[Pagination, Navigation, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          // When window width is >= 640px
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          // When window width is >= 768px
          768: {
            slidesPerView: 2,
            spaceBetween: 30,
          },
          // When window width is >= 1024px (Desktop)
          1024: {
            slidesPerView: 2, // Changed to 2 for wider cards, set to 3 if you want smaller cards
            spaceBetween: 40,
          },
        }}
      >
        {projects.map((project, id) => (
          <SwiperSlide key={id} className={styles.slide}>
            <ProjectCard project={project} />
          </SwiperSlide>
        ))}
      </Swiper>
      
    </section>
  );
};

export default Projects;