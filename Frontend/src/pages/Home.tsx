import React from 'react'
import Slider from '../components/Slider'
import NewsContext from '../context/NewsContext'
import Info from '../components/Info'
import Listproduct from '../context/listproduct'
const Home : React.FC = () => {
  return (
    <div className=' flex flex-col bg-[#061039] my-0 overflow-hidden' >
      <Slider />
      <NewsContext />
      <Info />
      <Listproduct />

    </div>
  )
}

export default Home