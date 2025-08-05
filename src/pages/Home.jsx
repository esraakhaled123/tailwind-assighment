import React from 'react'
import image from '../assets/portfolio/imgi_1_avataaars.svg'
import { FaStar } from 'react-icons/fa'
import Header from '../components/header/Header'




export default function Home() {

  
return (
  <>
  
  <section className='bg-main h-screen text-white uppercase flex justify-center   items-center'>
       <div className='flex flex-col '>
        <div className='w-1/2 mx-auto '>
        <img  src={image} alt="" />
       </div>
         <Header title={'start framework'} bg={'bg-white'}/>
           <p>Graphic Artist - Web Designer - Illustrator</p>
       </div>

  </section>
  
  </>
  )
}
