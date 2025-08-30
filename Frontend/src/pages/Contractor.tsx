import React from 'react'
import Title from '../components/Title'
import UserCard from '../context/userCard'

const Contractor = () => {
  return (
    <div className="bg-[#061039] text-[#E1F0F5] mx-auto min-h-screen text-center">
      <Title text1={'Connect with the top industrialists'} />
      <div className='container mx-auto p-6'>
        <UserCard />
      </div>
    </div>
  )
}

export default Contractor