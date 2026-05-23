'use client'
import React from 'react'
import Image from 'next/image'
import assets from '../assets/assets'
import { motion } from 'motion/react'

const Portfolio = () => {
  return (
    <motion.section 
    initial={{opacity:0}}
    whileInView={{opacity:1}}
    transition={{duration:1}}
    id='portfolio' className='w-full px-[12%] py-10 scroll-mt-20'>
      <motion.h2 
      initial={{y:-20, opacity:0}}
      whileInView={{y:0, opacity:1}}
      transition={{delay:0.3, duration:0.5}}
      className='text-center text-5xl mb-10'>My Portfolio</motion.h2>

      <motion.div 
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      transition={{delay:0.9, duration:0.6}}
      className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-10 gap-5'>
        {/* 1 */}
        <div className='border-2 border-mainClr rounded-lg overflow-hidden relative group'>
          <Image src={assets.work} alt=''/>
          <div className='absolute flex bottom-5 w-10/12 left-3/6 -translate-x-1/2 bg-mainClr rounded-lg py-2 px-3 items-center justify-between duration-500 group-hover:bottom-7'>
            <h3 className='text-textClr1 text-xl flex flex-col'>responsive website <span className='text-base'>Frontend Project</span></h3>
            <Image src={assets.sendIcon2} alt='' className='w-5'/>
          </div>
        </div>
        

        {/* 2 */}
        <div className='border-2 border-mainClr rounded-lg overflow-hidden relative group'>
          <Image src={assets.work} alt=''/>
          <div className='absolute flex bottom-5 w-10/12 left-3/6 -translate-x-1/2 bg-mainClr rounded-lg py-2 px-3 items-center justify-between duration-500 group-hover:bottom-7'>
            <h3 className='text-textClr1 text-xl flex flex-col'>responsive website <span className='text-base'>Frontend Project</span></h3>
            <Image src={assets.sendIcon2} alt='' className='w-5'/>
          </div>
        </div>

        {/* 3 */}
        <div className='border-2 border-mainClr rounded-lg overflow-hidden relative group'>
          <Image src={assets.work} alt=''/>
          <div className='absolute flex bottom-5 w-10/12 left-3/6 -translate-x-1/2 bg-mainClr rounded-lg py-2 px-3 items-center justify-between duration-500 group-hover:bottom-7'>
            <h3 className='text-textClr1 text-xl flex flex-col'>responsive website <span className='text-base'>Frontend Project</span></h3>
            <Image src={assets.sendIcon2} alt='' className='w-5'/>
          </div>
        </div>

        {/* 4 */}
        <div className='border-2 border-mainClr rounded-lg overflow-hidden relative group'>
          <Image src={assets.work} alt=''/>
          <div className='absolute flex bottom-5 w-10/12 left-3/6 -translate-x-1/2 bg-mainClr rounded-lg py-2 px-3 items-center justify-between duration-500 group-hover:bottom-7'>
            <h3 className='text-textClr1 text-xl flex flex-col'>responsive website <span className='text-base'>Frontend Project</span></h3>
            <Image src={assets.sendIcon2} alt='' className='w-5'/>
          </div>
        </div>

        {/* 5 */}
        <div className='border-2 border-mainClr rounded-lg overflow-hidden relative group'>
          <Image src={assets.work} alt=''/>
          <div className='absolute flex bottom-5 w-10/12 left-3/6 -translate-x-1/2 bg-mainClr rounded-lg py-2 px-3 items-center justify-between duration-500 group-hover:bottom-7'>
            <h3 className='text-textClr1 text-xl flex flex-col'>responsive website <span className='text-base'>Frontend Project</span></h3>
            <Image src={assets.sendIcon2} alt='' className='w-5'/>
          </div>
        </div>

        {/* 6 */}
        <div className='border-2 border-mainClr rounded-lg overflow-hidden relative group'>
          <Image src={assets.work} alt=''/>
          <div className='absolute flex bottom-5 w-10/12 left-3/6 -translate-x-1/2 bg-mainClr rounded-lg py-2 px-3 items-center justify-between duration-500 group-hover:bottom-7'>
            <h3 className='text-textClr1 text-xl flex flex-col'>responsive website <span className='text-base'>Frontend Project</span></h3>
            <Image src={assets.sendIcon2} alt='' className='w-5'/>
          </div>
        </div>
      </motion.div>
    </motion.section>

    
  )
}

export default Portfolio;