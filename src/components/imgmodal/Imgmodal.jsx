import React, { useEffect } from 'react'



export default function Imgmodal({img , setIsopen}) {
    useEffect(() => {
        document.body.style.overflow='hidden'
        return ()=>{
            document.body.style.overflow ='auto'
        }
    }, []);


    function closeModal(){
        setIsopen(false)
    }
  return (
   <>

  
    <div onClick={closeModal} className='  h-full z-[60] w-full bg-blue-500/25 fixed inset-0 flex items-center justify-center'>
    <img onClick={(e)=>{e.stopPropagation()}} className='animate-spin  lg:w-1/3 md:w-1.5' src={img} alt="" />
   </div>
  
   </>
  )
}
