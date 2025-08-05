import React from 'react'
import { FaStar } from 'react-icons/fa'

 function Mainline({bg}){
     return (
        <div className={`h-1 w-20 ${bg} ` }></div>
     )
}
export default function Header({title , bg}) {
   
  return (

    
  <>
   <h1 className='text-4xl font-bold uppercase my-2 text-center'>{title}</h1>
             <div className='flex gap-3 justify-center items-center '>
              <Mainline bg={bg}/>
             <FaStar />
              <Mainline bg={bg}/>
             </div>
  </>
  )
}
