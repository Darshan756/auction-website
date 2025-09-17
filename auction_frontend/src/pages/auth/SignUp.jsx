import {useEffect,useState} from 'react'
import { axiosInstance } from '../../axios'
import { useNavigate } from 'react-router-dom'
const SignUp = () => {
  const navigate = useNavigate()
  const [formData,setFormData] = useState({
    first_name:'',
    last_name:'',
    email:'',
    phone_number:'',
    user_role:'',
    organization_type:'',
    gst_number:'',
    address_line_1:'',
    address_line_2:'',
    address_proof:'',
    identity_proof:'',
    city:'',
    state:'',
    country:'',
    password:'',
    confirm_password:'',
  })

function handleChange(e){
   const {name,type,files,value} = e.target

  setFormData(
    {
      ...formData,
      [name]:type === 'file'?files[0] : value

    }
  )
}

const handleSubmit = async (e) =>{
  e.preventDefault()
   const data = new FormData();
  Object.keys(formData).forEach((key) => {
    data.append(key, formData[key]);
  });
try {
   const response = await axiosInstance.post('/register',data,{
    headers:{
      "Content-Type": "multipart/form-data",
    }
   }) 
   if(response.status === 201){
    console.log('successfully registerd!',response.data.message)
    navigate(`/info/activation-info/?email=${encodeURIComponent(formData.email)}`)
   }
} catch (error) {
  console.log(error)
}
  
}
  return (
    
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-6" onSubmit={handleSubmit}>
        {/* Heading */}
        <h2 className="text-2xl font-bold text-center text-blue-600">Sign Up</h2>

        {/* Name */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">First Name</label>
          <input
            type="text"
            name='first_name'
            placeholder="Enter your first name"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" 
            value={formData.first_name}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Last Name</label>
          <input
            type="text"
            name='last_name'
            placeholder="Enter your last name"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={formData.last_name}
            onChange={handleChange}
          />
        </div>

        {/* Email */}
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
          <label className="block text-gray-700 font-medium mb-1">Phone Number</label>
          <input
            type="text"
            name='phone_number'
            placeholder="Enter your phone number"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={formData.phone_number}
            onChange={handleChange}
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">user role</label>
          <select value={formData.user_role} name="user_role" id="" onChange={handleChange}>
           <option value="">-- Select Role --</option>
           <option value="Buyer">Buyer</option>
           <option value="Seller">Seller</option>
           <option value="Both">Both</option>
         
          </select>
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Organization type</label>
          <select value={formData.organization_type} name="organization_type" id="" onChange={handleChange}>
            <option value="">-- Select Type --</option>
            <option value="Individual">Individual / Freelancer</option>
            <option value="Enterprise">Enterprise / Company</option>
            <option value="Retailer">Retailer / Small Shop</option>

          </select>
        </div>
             <div>
          <label className="block text-gray-700 font-medium mb-1">Gst Number</label>
          <input
            type="text"
            name='gst_number'
            placeholder="Enter your Gst number (optional)"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={formData.gst_number}
            onChange={handleChange}
          />
        </div>
             <div>
          <label className="block text-gray-700 font-medium mb-1">Adress Line 1</label>
          <input
            type="text"
            name='address_line_1'
            placeholder="Enter your adress line 1"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={formData.address_line_1}
            onChange={handleChange}
          />
        </div>
             <div>
          <label className="block text-gray-700 font-medium mb-1">Adress Line 2</label>
          <input
            type="text"
            name='address_line_2'
            placeholder="Enter your adress line 2"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={formData.address_line_2}
            onChange={handleChange}
          />
        </div>
             <div>
          <label className="block text-gray-700 font-medium mb-1">Address Proof</label>
          <input
            type="file"
            name='address_proof'
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            onChange={handleChange}
          />
        </div>
             <div>
          <label className="block text-gray-700 font-medium mb-1">Identity Proof</label>
          <input
            type="file"
            name='identity_proof'
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            onChange={handleChange}
          />
        </div>
             <div>
          <label className="block text-gray-700 font-medium mb-1">City</label>
          <input
            type="text"
            name='city'
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={formData.city}
            onChange={handleChange}
          />
        </div>
             <div>
          <label className="block text-gray-700 font-medium mb-1">State</label>
          <input
            type="text"
            name='state'
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={formData.state}
            onChange={handleChange}
          />
        </div>
             <div>
          <label className="block text-gray-700 font-medium mb-1">Country</label>
          <input
            type="text"
            name='country'
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={formData.country}
            onChange={handleChange}
          />
        </div>
             <div>
          <label className="block text-gray-700 font-medium mb-1">Password</label>
          <input
            type="password"
            name='password'
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={formData.password}
            onChange={handleChange}
            
          />
        </div>
             <div>
          <label className="block text-gray-700 font-medium mb-1">Confirm Password</label>
          <input
            type="password"
            name='confirm_password'
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={formData.confirm_password}
            onChange={handleChange}
          />
        </div>

        {/* Submit */}
        <button
          
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
        >Submit</button>
        </form>
        </div>
  )
}

export default SignUp