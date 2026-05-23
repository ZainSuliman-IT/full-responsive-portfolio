'use client'
import React from 'react'
import Image from 'next/image'
import assets from '../assets/assets'
import { motion } from 'motion/react'

const Hero = () => {
  return (
    <section>
        <div className='w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4'>
          <Image src={assets.homeImg} alt='' className='rounded-full w-32'/>
          <h3 className='text-xl md:text-2xl mb-3'>Hello!... I'm Zain Suliman</h3>
          <h1 className='text-3xl sm:text-6xl lg:text-6xl'>Frontend Web Developer</h1>
          <p className='max-w-2xl mx-auto'>Frontend Developer From Syria, With 3 years of experience in web development</p>
          <div className='flex flex-col sm:flex-row items-center gap-4 mt-4'>
            <motion.a
            initial={{y: 30, opacity: 0}}
            whileInView={{y: 0, opacity: 1}}
            transition={{duration: 0.6, delay: 1}}
            className='px-10 py-3 border rounded-full border-mainClr text-mainClr duration-300 hover:bg-mainClr hover:text-textClr1' href="#contact">Contact Me</motion.a>
            <motion.a
            initial={{y: 30, opacity: 0}}
            whileInView={{y: 0, opacity: 1}}
            transition={{duration: 0.6, delay: 1.2}}
            className='px-10 py-3 border rounded-full border-mainClr bg-mainClr duration-300 hover:bg-transparent hover:text-mainClr' href="#">Download CV</motion.a>
          </div>
        </div>
    </section>
  )
}

export default Hero;