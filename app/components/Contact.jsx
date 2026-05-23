import React from 'react'
import { motion } from 'motion/react'

const Contact = () => {
  return (
    <motion.section 
    initial={{opacity:0}}
    whileInView={{opacity:1}}
    transition={{duration:1}}
    id='contact' className='w-full px-[12%] py-10 scroll-mt-20'>
      <motion.h2 
      initial={{opacity:0, y:-20}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:1, delay:0.3}}
      className='text-center text-5xl'>Get in Touch</motion.h2>

      <motion.form 
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      transition={{duration:0.5, delay:0.9}}
      className='max-w-2xl mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 mb-8'>
          <motion.input 
          initial={{opacity:0, x:-50}}
          whileInView={{opacity:1, x:0}}
          transition={{duration:0.6, delay:1.1}}
          type="text" placeholder='Enter Your Name' className='flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-cardBg' required/>
          
          <motion.input 
          initial={{opacity:0, x:50}}
          whileInView={{opacity:1, x:0}}
          transition={{duration:0.6, delay:1.2}}
          type="email" placeholder='Enter Your Email' className='flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-cardBg' required/>
        </div>
        <motion.textarea
        initial={{opacity:0, y:100}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.6, delay:1.3}}
        rows='6' placeholder='Enter Your Message' className='w-full p-4 outline-none border-[0.5px] border-gray-400 rounded-md bg-cardBg mb-6' required></motion.textarea>
        <button type='submit' className='py-3 px-8 w-max flex items-center justify-between gap-2 bg-mainClr text-textClr1 rounded-full mx-auto border-2 border-mainClr duration-300 hover:bg-transparent hover:text-mainClr'>Submit Now</button>
      </motion.form>

    </motion.section>
  )
}

export default Contact