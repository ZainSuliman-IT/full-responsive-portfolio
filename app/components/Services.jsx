import React from 'react'
import Image from 'next/image';
import assets from '../assets/assets';
import { motion } from 'motion/react';

const Services = () => {
  return (
    <motion.section 
    initial={{opacity:0}}
    whileInView={{opacity:1}}
    transition={{duration:1}}
    id='services' className='w-full px-[12%] py-10 scroll-mt-20'>
        <motion.h2 
        initial={{y:-20, opacity:0}}
        whileInView={{y:0, opacity:1}}
        transition={{delay:0.5, duration:0.5}}
        className='text-center text-5xl'>Services</motion.h2>

        <motion.div 
        initial={{opacity:0}}
        whileInView={{opacity: 1}}
        transition={{delay: 0.9, duration: 0.6}}
        className='grid grid-cols-1 gap-6 my-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
            <motion.div className='border border-mainClr rounded-lg px-8 py-12 bg-cardBg hover:-translate-y-1 duration-500 hover:shadow-[2px_2px_4px_#E46400]'>
                <Image src={assets.service1} alt=''className='w-10'/>
                <h3 className='text-lg my-4 text-textClr1 font-semibold'>web development</h3>
                <p className='text-sm text-textClr2 leading-5'>Building interactive, high-performance web apps tailored to specific business needs</p>
                <a className='items-center text-sm mt-5' href="#">Learn More</a>
            </motion.div>

            <div className='border border-mainClr rounded-lg px-8 py-12 bg-cardBg hover:-translate-y-1 duration-500 hover:shadow-[2px_2px_4px_#E46400]'>
                <Image src={assets.service2} alt=''className='w-10'/>
                <h3 className='text-lg my-4 text-textClr1 font-semibold'>Performance Optimization</h3>
                <p className='text-sm text-textClr2 leading-5'>Implementing advanced features like Incremental Static Regeneration, code splitting, and image optimization to ensure lightning-fast load times</p>
                <a className='items-center text-sm mt-5' href="#">Learn More</a>
            </div>

            <div className='border border-mainClr rounded-lg px-8 py-12 bg-cardBg hover:-translate-y-1 duration-500 hover:shadow-[2px_2px_4px_#E46400]'>
                <Image src={assets.service3} alt=''className='w-10'/>
                <h3 className='text-lg my-4 text-textClr1 font-semibold'>Progressive Web Apps</h3>
                <p className='text-sm text-textClr2 leading-5'>Developing applications that offer an app-like experience with offline support and instant loading, accessible directly via a browser</p>
                <a className='items-center text-sm mt-5' href="#">Learn More</a>
            </div>

            <div className='border border-mainClr rounded-lg px-8 py-12 bg-cardBg hover:-translate-y-1 duration-500 hover:shadow-[2px_2px_4px_#E46400]'>
                <Image src={assets.service4} alt=''className='w-10'/>
                <h3 className='text-lg my-4 text-textClr1 font-semibold'>SEO Excellence</h3>
                <p className='text-sm text-textClr2 leading-5'>which makes content easily crawlable by search engines.</p>
                <a className='items-center text-sm mt-5' href="#">Learn More</a>
            </div>
        </motion.div>
    </motion.section>
  )
}

export default Services;