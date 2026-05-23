import React from 'react'
import Image from 'next/image';
import assets from '../assets/assets';
import { motion } from 'motion/react';
// const aboutDetails = [
//         {icon: '..', title: 'Educations', description: 'Master of Computer Science | SVU'},
//         {icon: '../assets/bracket.png', title: 'Languages', description: 'HTML, CSS, JAVASCRIPT, React, Next.JS, Tailwind CSS, Python'},
//         {icon: '../assets/project.png', title: 'Projects', description: 'Multible Freelancing Project'}
//     ];

const About = () => {
  return (
    <motion.section 
    initial={{opacity: 0}}
    whileInView={{opacity: 1}}
    transition={{duration: 1}}
    id='about' className='w-full px-[12%] py-10 scroll-mt-20'>
        <motion.h2 
        initial={{opacity: 0, y: -20}}
        whileInView={{opacity: 1, y: 0}}
        transition={{duration: 0.5, delay: 0.3}}
        className='text-center text-5xl'>About Me</motion.h2>

        <motion.div 
        initial={{opacity: 0}}
        whileInView={{opacity: 1}}
        transition={{duration: 0.8}}
        className='flex w-full flex-col lg:flex-row items-center gap-20 my-20'>
            <motion.div 
            initial={{opacity: 0, scale:0.9}}
            whileInView={{opacity: 1, scale: 1}}
            transition={{duration: 0.6}}
            className='w-64 sm:w-80 rounded-3xl max-w-none'>
                <Image src={assets.homeImg} alt='' className='w-full rounded-3xl'/>
            </motion.div>

            <motion.div 
            initial={{opacity: 0}}
            whileInView={{opacity: 1}}
            transition={{duration: 0.6, delay: 0.8}}
            className='flex-1'>
                <p className='mb-10 max-w-2xl'>Dynamic Frontend Developer with 3+ years of experience in building high performance, scalable web applications. Specialist in the React ecosystem and Next.js, with a mastery of Tailwind CSS for creating pixel-perfect, responsive interfaces. Proven ability to translate complex design requirements into seamless user experiences while maintaining clean, SEO-optimized, and maintainable codebases.</p>

                <motion.ul 
                initial={{opacity: 0}}
                whileInView={{opacity: 1}}
                transition={{duration: 0.8, delay: 1}}
                className='grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl'>

                    {/* {aboutDetails.map((d)=>(
                        <li className='border-[0.5px] border-mainClr rounded-xl p-6 cursor-pointer bg-cardBg hover:-translate-y-1 duration-500 hover:shadow-[2px_2px_4px_#E46400]' key={d.title}>
                            <Image src={d.icon} alt='' className='w-7 mt-3'/>
                            <h3 className='my-4 font-semibold text-textClr1'>{d.title}</h3>
                            <p className='text-textClr2 text-sm'>{d.description}</p>
                        </li>
                    ))}, */}

                    <li className='border-[0.5px] border-mainClr rounded-xl p-6 cursor-pointer bg-cardBg hover:-translate-y-1 duration-500 hover:shadow-[2px_2px_4px_#E46400]'>
                        <Image src={assets.educationIcon} alt=''className='w-7 mt-3'/>
                        <h3 className='my-4 font-semibold text-textClr1'>Educations</h3>
                        <p className='text-textClr2 text-sm'>Master of Computer Science | SVU</p>
                    </li>

                    <li className='border-[0.5px] border-mainClr rounded-xl p-6 cursor-pointer bg-cardBg hover:-translate-y-1 duration-500 hover:shadow-[2px_2px_4px_#E46400]'>
                        <Image src={assets.bracketIcon} alt=''className='w-7 mt-3'/>
                        <h3 className='my-4 font-semibold text-textClr1'>Languages</h3>
                        <p className='text-textClr2 text-sm'>HTML, CSS, JAVASCRIPT, React, Next.JS, Tailwind CSS, Python</p>
                    </li>

                    <li className='border-[0.5px] border-mainClr rounded-xl p-6 cursor-pointer bg-cardBg hover:-translate-y-1 duration-500 hover:shadow-[2px_2px_4px_#E46400]'>
                        <Image src={assets.projectIcon} alt=''className='w-7 mt-3'/>
                        <h3 className='my-4 font-semibold text-textClr1'>Projects</h3>
                        <p className='text-textClr2 text-sm'>Multible Freelancing Project</p>
                    </li>
                </motion.ul>
            </motion.div>
        </motion.div>
    </motion.section>

  )
}

export default About;