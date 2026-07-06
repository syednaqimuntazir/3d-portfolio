import React from 'react'
import Tilt from "react-parallax-tilt";
import { motion } from 'framer-motion';

import { styles } from '../styles';
import { services } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc';

const ServiceCard = ({ index, title, icon }) =>  
  {
    return (
      <Tilt className='w-full'>
        <motion.div
          variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
          className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
        >
          <div
            tiltMaxAngleX={45}
            tiltMaxAngleY={45}
            scale={1}
            transitionSpeed={450}
            className='bg-tertiary rounded-[20px] py-5 px-4 sm:px-8 min-h-[180px] sm:min-h-[280px] flex justify-evenly items-center flex-col'
          >
            <img
              src={icon}
              alt={title}
              className='w-10 h-10 sm:w-16 sm:h-16 object-contain'
            />

            <h3 className='text-white text-[14px] sm:text-[20px] font-bold text-center'>{title}</h3>
          </div>
        </motion.div>   
      </Tilt>
    )
  }

const About = () => {
  return (
    <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Introduction</p>
      <h2 className={styles.sectionHeadText}>Overview.</h2> 
    </motion.div>

    <motion.p
      variants={fadeIn("", "", 0.1, 1)}
      className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
    >
      I&apos;m a dedicated <strong>Full Stack Web Developer</strong> specializing in creating modern, responsive, and high-performance websites. I work with <strong>HTML, CSS, JavaScript, PHP, and MySQL</strong> to build complete web solutions, including attractive front-end interfaces, robust back-end systems, and powerful admin panels. I&apos;m also growing my skills in <strong>React</strong> and <strong>Node.js</strong>, allowing me to stay up to date with modern web technologies and deliver scalable, reliable, and user-friendly applications that meet clients&apos; business needs.
    </motion.p>

    <div className='mt-20 grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-4 gap-5 justify-items-center'>
      {services.map((service, index) => (
        <ServiceCard key={service.title} index={index} {...service} />
      ))}     
    </div>
    </>
  )
}

export default SectionWrapper(About, "about")