import {useState} from 'react'
import { axiosInstance } from '../../axios/index.js'
import useAuth from '../../hooks/useAuth.js'
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const {setAccessToken,setLoading} = useAuth()
  const navigate = useNavigate()
 
  const [formData,setFormData] = useState({
    email:'',
    password:''
  })
function  handleChange(e){
  const {name,value} = e.target
  setFormData({
    ...formData,
    [name]:value
  })
  
}
async function  handleSubmit(e){
  e.preventDefault()

  try {
    const response = await axiosInstance.post('/login',formData)

  
if (response.status === 200) {
   const access_Token = response.data?.access_token 
  if (access_Token) {
  setAccessToken(access_Token);
} else {
  setAccessToken(null);
}}
  } catch (error) {
    console.log(error)
  }
  finally{
   setLoading(false)
  }
}

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-6" onSubmit={handleSubmit}>
        {/* Heading */}
        <h2 className="text-2xl font-bold text-center text-blue-600">Sign In</h2>

        {/* Name */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Email</label>
          <input
            type="email"
            name='email'
            placeholder="Enter your email"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" 
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">password</label>
          <input
            type="password"
            name='password'
            placeholder="Enter your password"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
          <button
          
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
        >Submit</button>
      </form>
      </div>
  )
}

export default SignIn