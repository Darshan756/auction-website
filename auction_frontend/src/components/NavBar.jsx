import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import { axiosInstance } from '../axios'
import { useNavigate } from 'react-router-dom'
const NavBar = () => {
const [isOpen, setIsOpen] = useState(false)
const {isLoggedIn,setAccessToken,setUser} = useAuth()
const navigate = useNavigate()

async function handleLogout(){
  try {
    const res = await axiosInstance.post('/logout')
    if(res.status===200){
      setAccessToken(null)
      setUser(null)
      navigate('/auth/signin')
      console.log('Loggedout successfully!')

    }
    
  } catch (error) {
    console.error(error)
  }
}
      
    return (
  
  <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 text-2xl font-bold text-blue-600">
              MyLogo
            </div>
  
            <div className="hidden md:flex space-x-6">
            <Link to='/' className="block text-gray-700 hover:text-blue-600">Home</Link>
            <Link to='/about' className="block text-gray-700 hover:text-blue-600">About</Link>
            <Link to='/contact' className="block text-gray-700 hover:text-blue-600">Contact</Link>

           {isLoggedIn ? 
           <>
            <Link to='/dashboard' className="block text-gray-700 hover:text-blue-600">dashboard</Link>
            <button onClick={handleLogout} className="block text-gray-700 hover:text-blue-600">logout</button>
           </>

           : <>
            <Link to='/auth/signin' className="block text-gray-700 hover:text-blue-600">Sign in</Link>
            <Link to='/auth/signup' className="block text-gray-700 hover:text-blue-600">Sign up</Link>
           </>}
            </div>
  
            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-700 hover:text-blue-600 focus:outline-none"
              >
                ☰
              </button>
            </div>
          </div>
        </div>
  
        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden px-4 pb-4 space-y-2">
            <Link to='/' className="block text-gray-700 hover:text-blue-600">Home</Link>
            <Link to='/about' className="block text-gray-700 hover:text-blue-600">About</Link>
            <Link to='/contact' className="block text-gray-700 hover:text-blue-600">Contact</Link>
            {isLoggedIn ? 
              <>
            <Link to='/dashboard' className="block text-gray-700 hover:text-blue-600">dashboard</Link>
            <button onClick={handleLogout} className="block text-gray-700 hover:text-blue-600">logout</button>
           </>

           : <>
            <Link to='/auth/signin' className="block text-gray-700 hover:text-blue-600">Sign in</Link>
            <Link to='/auth/signup' className="block text-gray-700 hover:text-blue-600">Sign up</Link>
           </>}
          </div>
        )}
      </nav>
  
  
    )
  }
  


export default NavBar