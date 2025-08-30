import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
const SideBar = () => {
  return (
      <div className='w-[18%] lg:w-[14%] min-h-screen border-r-2 bg-[#061039] text-[#E1F0F5]'>
          <div className='flex flex-col gap-4 pt-6 pl-[20%] text-[15px]'>
        <NavLink className="flex items-center gap-3  bg-[#061039] px-2 py-2 rounded"to="/add">
          <img className='w-7 h-7' src={assets.add_icon} alt="" />
          <p className='hidden md:block'>Add Items</p>
        </NavLink>
        <NavLink className="flex items-center gap-3 bg-[#061039] px-2 py-2" to="/list">
          <img className='w-7 h-7' src={assets.order_icon} alt="" />
          <p className='hidden md:block'>List Items</p>
        </NavLink>
        <NavLink className="flex items-center gap-3 bg-[#061039]  px-2 py-2" to="/orders">
          <img className='w-7 h-7' src={assets.order_icon} alt="" />
          <p className='hidden md:block'>Orders</p>
              </NavLink>
          </div>
    </div>
  )
}

export default SideBar