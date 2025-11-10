
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const Navbar = () => {
  return (
    <nav className='fixed   bg-white top-0 w-full py-[16] px-[200]  max-w-1512 flex items-cente justify-between z-50'>
        <Image src={'/images/logo.png'} width={48} height={0} alt='logo' className='object-contain'/>
        <div className='flex items-center gap-8'>
            <div className='flex items-center gap-6'>
                <Link href='/'>Home</Link>
         <Link href='/'>About Us</Link>
         <Link href='/'>Projects</Link>
         <Link href='/'>Pricing</Link></div>
         
       <button className='bg-black px-16 py-4 rounded-2xl'> Contact us</button>
       </div>
       

    
    </nav>
  )
}

export default Navbar
