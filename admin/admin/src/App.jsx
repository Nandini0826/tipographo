import React, { useEffect, useState } from 'react'
import NavBar from './componennts/NavBar'
import SideBar from './componennts/SideBar'
import Add from './pages/Add'
import List from './pages/List'
import Orders from './pages/Orders'
import { Routes, Route} from 'react-router-dom'
import Login from './componennts/Login'
import { ToastContainer} from 'react-toastify';


export const backendUrl = import.meta.env.VITE_BACKEND_URL
export const currency = "₹"
const App = () => {

  const [token, setToken] = useState(localStorage.getItem('token')?localStorage.getItem('token'):"");
  useEffect(() => {
  if (token) {
    localStorage.setItem('token', token);
  } else {
    localStorage.removeItem('token');
  }
}, [token]);

  return (
    <div>
      <ToastContainer />
      {token === "" ? <Login setToken={setToken} /> : <>
      <NavBar setToken={setToken}></NavBar>
      <div className='flex w-full bg-[#E1F0F5] text-[#061039]'>
        <SideBar />
          <div className='w-[70%] mx-auto ml-[max(5vw,25px)] my-8 text-base'>
            <Routes>
              <Route path='/add' element={<Add token={token} />} />
              <Route path='/list' element={<List token={token} /> } />
              <Route path='/orders' element={<Orders token={token} />} />
            </Routes>
          </div>
        
      </div>
      
      
      </> }
    
      </div>
  )
}

export default App