import React from 'react'
import Mainnavbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'

export default function Mainlayouts() {
  return (
  < >
  <Mainnavbar/>
 
     <Outlet/>

 
  <Footer/>
  
  </>
  )
}
