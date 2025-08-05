import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Mainlayouts from './layouts/Mainlayouts'
import About from './pages/About'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'
import Notfound from './pages/Notfound'
import Home from './pages/Home'
import { ThemeInit } from "../.flowbite-react/init";


export default function App() {
  const routes = createBrowserRouter([
    {
      path: '',
      element: <Mainlayouts />,
      children: [
        { index: true, element: <Home /> },
        { path: 'about', element: <About /> },
        { path: 'portfolio', element: <Portfolio /> },
        { path: 'contact', element: <Contact /> },
        { path: '*', element: <Notfound /> },
      ],
    },
  ])

  return <>
  
      <ThemeInit />
  <RouterProvider router={routes} />
  </>
}
