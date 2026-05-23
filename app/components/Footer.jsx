import React from 'react'

const Footer = () => {
  return (
    <footer className='mt-20 bg-cardBg pt-3'>
      <div className="text-center">
        <h1 className='text-3xl mx-auto mb-2'>Zain Suliman</h1>
        <h2 className='w-max items-center mx-auto'>zain159590@gmail.com</h2>
      </div>

      <div className='text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6'>
        <p>2026 Zain suliman. All rights reserved</p>
        <ul className='flex items-center gap-10 justify-center mt-4 sm:mt-0'>
          <li><a href="#">GitHub</a></li>
          <li><a href="#">Linkedin</a></li>
          <li><a href="#">Telegram</a></li>
        </ul>
      </div>
        
    </footer>
  )
}

export default Footer