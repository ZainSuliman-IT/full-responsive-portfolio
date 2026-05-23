'use client'
import React, { useRef } from 'react'
import Image from 'next/image';
import assets from '../assets/assets';

const navLinks = [
    {title: 'Home', href: '#home'},
    {title: 'About', href: '#about'},
    {title: 'Services', href: '#services'},
    {title: 'Portfolio', href: '#portfolio'},
    {title: 'Contact', href: '#contact'}
];

const Navbar = () => {

    const sideMenuRef = useRef();
    const openMenu = ()=>{
        sideMenuRef.current.style.transform = 'translateX(-16rem)'
    }

    const closeMenu = ()=>{
        sideMenuRef.current.style.transform = 'translateX(16rem)'
    }
  return (
    <>
    <nav className='w-full bg-background fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50'>
        <a className='text-3xl text-mainClr font-bold font-[k2d]' href="#"><span>Z</span>ain.</a>

        <ul className='hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3'>
            {navLinks.map((link) => (
                <li className='hover:text-mainClr duration-300' key={link.title}><a href={link.href}>{link.title}</a></li>
            ))}
        </ul>

        <div className='flex items-center gap-4'>
            <a href="#contact" className='hidden lg:flex items-center gap-3 px-10 py-2 bg-mainClr rounded-4xl border-2 border-mainClr duration-300 hover:bg-transparent hover:text-mainClr'>Contact</a>
            <button className='block md:hidden ml-3' onClick={openMenu}>
                <Image src={assets.menuIcon} alt='' className='w-6' />
            </button>
        </div>


        {/* mobile menu design */}
        <ul ref={sideMenuRef} className='flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-cardBg transition duration-500'>
            
            <div className='absolute right-6 top-6' onClick={closeMenu}>
                <Image src={assets.closeIcon} alt='' className='w-5 cursor-pointer'/>
            </div>
            
            {navLinks.map((link) => (
                <li className='hover:text-mainClr duration-300' key={link.title}><a href={link.href}>{link.title}</a></li>
            ))}
        </ul>


    </nav>
    </>
  )
}

export default Navbar