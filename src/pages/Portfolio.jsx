import React from 'react'
import Header from '../components/header/Header'
import Imgcomp from '../components/imgcomp/Imgcomp'
import Imgmodal from '../components/imgmodal/Imgmodal'
import img1 from '../assets/portfolio/imgi_2_port2.png'
import img2 from '../assets/portfolio/imgi_1_poert1.png'
import img3 from '../assets/portfolio/imgi_3_port3.png'

const imgArray =[img1 , img2 , img3 ,img1 , img2 , img3]
export default function Portfolio() {
  return (
   <>
   <section className='min-h-screen flex flex-col items-center justify-center pt-[100px] '>
       <div className=' container gap-4 flex flex-col text-secondary '>
         <Header title={'portfolio framework'} bg={'bg-secondary'}/>
       
       <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-5 pb-10'>
       {imgArray.map((x, index)=>{
        return  <Imgcomp key={index} img={x}/>
       })}
     
       </div>
       </div>
   </section>
   </>
  )
}
