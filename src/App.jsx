import { useState } from 'react'
import './App.css'
import Home from './Components/Home/Home';
import Blog from './Components/Blog/Blog';
import Personal from './Components/Personal/Personal';
import Layout from './Components/Layout/Layout';
import {createBrowserRouter, RouterProvider } from "react-router-dom"
import Info from './Components/Info/Info';
import Articles from './Components/Articles/Articles';
import Lighting from './Components/Lighting/Lighting';
import Portrait from './Components/Portrait/Portrait';
import LandScape from './Components/LandScape/LandScape';
import Techniq from './Components/Techniq/Techniq';
import Equipment from './Components/Equipment/Equipment';
import Notfound from './Components/Notfound/Notfound';



function App() {
  

  let pageAdasa= createBrowserRouter([
  {path :"" ,element :<Layout />,
  children :[
    {index: true ,element :<Home />},
    {path :"blog" ,element :<Blog />,
    children :[
      {index :true ,element :<Articles />},
      {path :"lighting" ,element :<Lighting />},
      {path :"portrait" ,element :<Portrait />},
      {path :"landScape" ,element :<LandScape />},
      {path :"techniq" ,element :<Techniq />},
      {path :"Equipment" ,element :<Equipment />},
      {path :"*" ,element :<Notfound  />},
    ]
  },
    {path :"info" ,element :<Info />},
    {path :"personal/:slug" ,element :<Personal />},
    {path : "*", element : <Notfound />},
  ]
}, 
]) 



  return (
    <>
      <RouterProvider router={pageAdasa}></RouterProvider>
    </>
  )
}

export default App
