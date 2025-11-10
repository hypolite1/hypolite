import React from 'react'
import { MdOutlinePhone } from "react-icons/md";
import Image from 'next/image'

const Hero = () => {
  return (
    <div className='flex  flex-col justify-around pt-[100] h-screen  gap- items-center' >
     <div className='flex flex-col gap-10 items-center '>
       <div className='flex flex-col items-center gap-3'> 
        <div className='flex gap-4 items-center px-[56] py-[8]  border-6 border-[#FBFBFB] rounded-3xl'>
          <div className='bg-black h-[12] w-[12] rounded-2xl text-[16]  '></div>
          <p className='text-black '>Available for Work</p>
        </div>
        <h1 className='text-6xl w-[655px] text-center font-black  text-black ' > Forge Your Digital Legacy.</h1>
      <p className='text-[20px] w-[655px] text-center text-[#919191] ' > 
        We are a Rwandan design agency blending local insights with global creativity to build unforgettable brands and intuitive digital solutions.
        </p>
      <div className=' flex justify-center gap-[16] w-[400]'>
        <button className='bg-black  text-white py-[14] w-screen rounded-2xl' > See our work</button>
        <button className=' flex items-center place-content-center py-[14] w-screen rounded-2xl text-black border-2 gap-2 border-[#F1F1F1] ' > 
          <MdOutlinePhone className='' /> Book Call</button>
      </div>
      </div>
      <div className=' flex  justify-center items-center  relative  flex -space-x-10'>
        <div className=' w-[180] h-[180] -rotate-3 rounded-[24] flex justify-center items-center z-10 overflow-hidden'>
          <Image src={'/images/image 14.jpg'} width={180} height={0} alt='logo' className='object-contain'/>
        </div>
        <div className='w-[180] h-[180] -rotate-3 rounded-[24] z-20 flex justify-center items-center overflow-hidden'>
          <Image src={'/images/image 15.jpg'} width={180} height={0} alt='logo' className='object-contain'/>  
        </div>
        <div className=' w-[200] h-[200] rotate-2 rounded-[24] z-30 flex justify-center items-start  overflow-hidden'>
         <Image src={'/images/image 16.jpg'} width={200} height={0} alt='logo' className='object-contain'/>
        </div>
        <div className='w-[180] h-[180] rotate-3 rounded-[24] z-20 flex justify-center items-start overflow-hidden'>
         <Image src={'/images/image 17.jpg'} width={180} height={0} alt='logo' className='object-contain'/>
        </div>
        <div className=' w-[180] h-[180] rotate-3 rounded-[24] z-10 flex justify-center items-center overflow-hidden'>
        <Image src={'/images/image 18.jpg'} width={180} height={0} alt='logo' className='object-contain'/>
        </div>
      </div> 
      
     </div>
     <div className='flex flex-col gap-[24] pb-[32]'>
        <p className=' flex items-center justify-center text-[#A3A3A3] text-[14px] font-medium'>BRANDS WITH HAVE WORKED WITH,ACROSS SAAS AND FINTECH</p>
         <div className='flex gap-[40] justify-center' > 
       <Image src={'/images/logo 11.png'} width={100} height={0} alt='logo' className='object-contain'/>
        <Image src={'/images/logo 12.png'} width={100} height={0} alt='logo' className='object-contain'/>
        <Image src={'/images/logo 13.png'} width={100} height={0} alt='logo' className='object-contain'/>
        <Image src={'/images/logo 14.png'} width={100} height={0} alt='logo' className='object-contain'/>
        <Image src={'/images/logo 16.png'} width={100} height={0} alt='logo' className='object-contain'/>
        <Image src={'/images/logo 17.png'} width={100} height={0} alt='logo' className='object-contain'/>
        

      </div>
        <div className='flex gap-[40]  justify-center' > 
       <Image src={'/images/logo 18.png'} width={100} height={0} alt='logo' className='object-contain'/>
        <Image src={'/images/logo 17.png'} width={100} height={0} alt='logo' className='object-contain'/>
        <Image src={'/images/logo 16.png'} width={100} height={0} alt='logo' className='object-contain'/>
        <Image src={'/images/logo 17.png'} width={100} height={0} alt='logo' className='object-contain'/>
         <Image src={'/images/logo 12.png'} width={100} height={0} alt='logo' className='object-contain'/>

      </div>

      </div>
     
      
    </div>
  )
}

export default Hero 
